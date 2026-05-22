import * as vscode from 'vscode';
import { resolveAttachment } from './attachments';
import type { KanbanAssignee, KanbanAttachment, KanbanDate, KanbanLabel, KanbanLink } from './types';

const bracketDatePattern = /\[(date|due|data):\s*([^\]]+)\]/i;
const isoDatePattern = /(^|\s)@(\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2})?)(?=\s|$)/;
const labelPattern = /(^|\s)#([A-Za-z0-9][A-Za-z0-9_-]*)/g;
const assigneeMentionPattern = /(^|\s)@([A-Za-z][A-Za-z0-9_-]*)/g;
const bracketAssigneePattern = /\[(owner|assignee|responsavel|responsável):\s*([^\]]+)\]/gi;

export function parseCardContent(content: string, boardFileUri: vscode.Uri): {
  text: string;
  dueDate?: KanbanDate;
  labels: KanbanLabel[];
  assignees: KanbanAssignee[];
  links: KanbanLink[];
  attachments: KanbanAttachment[];
} {
  const links: KanbanLink[] = [];
  const attachments: KanbanAttachment[] = [];
  const dueDate = parseDueDate(content);
  const labels = parseLabels(content);
  const assignees = parseAssignees(content);
  const markdownLinks = [...content.matchAll(/\[([^\]]+)\]\(([^\s)]+)\)/g)];

  for (const match of markdownLinks) {
    const label = match[1].trim();
    const target = match[2].trim();
    if (/^https?:\/\//i.test(target)) {
      links.push({
        label,
        url: target
      });
      continue;
    }

    attachments.push(resolveAttachment(target, label, boardFileUri));
  }

  const bareLinks = [...content.matchAll(/(^|\s)(https?:\/\/[^\s]+)/g)];
  for (const match of bareLinks) {
    const url = match[2].trim();
    if (!links.some((link) => link.url === url)) {
      links.push({
        label: 'Open link',
        url
      });
    }
  }

  const textWithoutMetadata = removeMetadataTokens(content, [
    dueDate?.token,
    ...labels.map((label) => label.token),
    ...assignees.map((assignee) => assignee.token)
  ]);
  const textWithoutMarkdownLinks = textWithoutMetadata.replace(/\[([^\]]+)\]\(([^\s)]+)\)/g, '').replace(/\s{2,}/g, ' ').trim();

  return {
    text: textWithoutMarkdownLinks || content.trim(),
    dueDate,
    labels,
    assignees,
    links,
    attachments
  };
}

function parseDueDate(content: string): KanbanDate | undefined {
  const bracketMatch = content.match(bracketDatePattern);
  if (bracketMatch) {
    const value = bracketMatch[2].trim();
    return {
      value,
      label: value,
      token: bracketMatch[0]
    };
  }

  const isoMatch = content.match(isoDatePattern);
  if (!isoMatch) {
    return undefined;
  }

  return {
    value: isoMatch[2],
    label: isoMatch[2],
    token: isoMatch[0]
  };
}

function parseLabels(content: string) {
  const labels: KanbanLabel[] = [];
  for (const match of content.matchAll(labelPattern)) {
    const name = match[2].trim();
    if (!labels.some((label) => label.name.toLowerCase() === name.toLowerCase())) {
      labels.push({
        name,
        token: match[0]
      });
    }
  }

  return labels;
}

function parseAssignees(content: string) {
  const assignees: KanbanAssignee[] = [];

  for (const match of content.matchAll(bracketAssigneePattern)) {
    const names = match[2].split(',').map((name) => normalizeAssigneeName(name)).filter(Boolean);
    for (const name of names) {
      pushAssignee(assignees, name, match[0]);
    }
  }

  for (const match of content.matchAll(assigneeMentionPattern)) {
    pushAssignee(assignees, match[2].trim(), match[0]);
  }

  return assignees;
}

function pushAssignee(assignees: KanbanAssignee[], name: string, token: string) {
  if (!assignees.some((assignee) => assignee.name.toLowerCase() === name.toLowerCase())) {
    assignees.push({ name, token });
  }
}

function normalizeAssigneeName(name: string) {
  return name.trim().replace(/^@/, '');
}

function removeMetadataTokens(content: string, tokens: Array<string | undefined>) {
  let nextContent = content;
  for (const token of tokens) {
    if (token) {
      nextContent = nextContent.replace(token, ' ');
    }
  }

  return nextContent.replace(/\s{2,}/g, ' ').trim();
}
