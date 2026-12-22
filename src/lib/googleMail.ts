export class MailAuthExpiredError extends Error {
  constructor(
    message = 'Google Gmail permission expired or missing. Please reconnect with Google to grant email sending access.',
  ) {
    super(message);
    this.name = 'MailAuthExpiredError';
  }
}

export interface SendGmailInput {
  to: string[];
  bcc?: string[];
  subject: string;
  body: string;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function encodeUtf8HeaderValue(value: string): string {
  const clean = value.replace(/[\r\n]+/g, ' ').trim();
  // Pure ASCII safe fast-path
  if (/^[\x20-\x7E]*$/.test(clean)) {
    return clean;
  }
  const utf8 = new TextEncoder().encode(clean);
  let binary = '';
  for (let i = 0; i < utf8.length; i += 1) {
    binary += String.fromCharCode(utf8[i]);
  }
  return `=?UTF-8?B?${btoa(binary)}?=`;
}

function sanitizeEmailList(emails: string[] | undefined): string[] {
  if (!emails) return [];
  const seen = new Set<string>();
  const valid: string[] = [];
  for (const raw of emails) {
    const clean = raw.replace(/[\r\n<>"]/g, '').trim();
    if (!clean || !clean.includes('@')) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    valid.push(clean);
  }
  return valid;
}

export async function sendGmailMessage(
  accessToken: string,
  input: SendGmailInput,
): Promise<{ id: string; threadId?: string }> {
  const toList = sanitizeEmailList(input.to);
  const bccList = sanitizeEmailList(input.bcc);
  const subject = input.subject.trim();
  const body = input.body.trim();

  if (toList.length === 0 && bccList.length === 0) {
    throw new Error('At least one valid recipient email address is required.');
  }
  if (!subject) {
    throw new Error('Email subject is required.');
  }
  if (!body) {
    throw new Error('Email message body is required.');
  }

  const lines: string[] = [];
  if (toList.length > 0) {
    lines.push(`To: ${toList.join(', ')}`);
  }
  if (bccList.length > 0) {
    lines.push(`Bcc: ${bccList.join(', ')}`);
  }
  lines.push(`Subject: ${encodeUtf8HeaderValue(subject)}`);
  lines.push('MIME-Version: 1.0');
  lines.push('Content-Type: text/plain; charset="UTF-8"');
  lines.push('Content-Transfer-Encoding: 8bit');
  lines.push('');
  lines.push(body.replace(/\r?\n/g, '\r\n'));

  const rawMime = lines.join('\r\n');
  const rawBytes = new TextEncoder().encode(rawMime);
  const raw = bytesToBase64Url(rawBytes);

  const res = await fetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw }),
    },
  );

  if (res.status === 401 || res.status === 403) {
    const errText = await res.text().catch(() => '');
    if (
      res.status === 401 ||
      errText.toLowerCase().includes('insufficient') ||
      errText.toLowerCase().includes('scope')
    ) {
      throw new MailAuthExpiredError();
    }
    throw new Error(`Gmail send denied (${res.status}). ${errText.slice(0, 140)}`);
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(
      `Failed to send email via Gmail (${res.status}). ${errText.slice(0, 160)}`,
    );
  }

  const data = (await res.json()) as { id?: string; threadId?: string };
  return {
    id: data.id ?? 'sent',
    threadId: data.threadId,
  };
}

export function buildMailtoUrl(input: {
  to?: string[];
  bcc?: string[];
  subject: string;
  body: string;
}): string {
  const toList = sanitizeEmailList(input.to);
  const bccList = sanitizeEmailList(input.bcc);
  const params = new URLSearchParams();
  if (bccList.length > 0) params.set('bcc', bccList.join(','));
  if (input.subject.trim()) params.set('subject', input.subject.trim());
  if (input.body.trim()) params.set('body', input.body.trim());
  const toPart = toList.map((e) => encodeURIComponent(e)).join(',');
  return `mailto:${toPart}?${params.toString()}`;
}
