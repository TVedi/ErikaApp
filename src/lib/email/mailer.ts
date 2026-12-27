import { emails, brand } from "@/content/copy";
import { confirmationHtml } from "@/lib/email/confirmation-html";
import type { Block, Message } from "@/lib/email/message";

/**
 * The caller waits for these emails, and the serverless function has a time
 * limit. A hung request must not outlive it.
 */
const SEND_TIMEOUT_MS = 8000;

/** A file sent with a message, its content in base64. */
export type Attachment = { filename: string; content: string };

type EmailPayload = {
  to: string;
  subject: string;
  text: string;
  /** Messages to the public also get an HTML version with Erika's picture. */
  html?: string;
  replyTo: string;
  /** The athlete, on a message to the parent. */
  cc?: string;
  /** A copy the recipient does not see. */
  bcc?: string;
  attachments?: readonly Attachment[];
};

export type Mailer = {
  /** Erika's inbox: gets every notice, and every reply. */
  notifyEmail: string;
  /** From Erika's own address, to an athlete, a parent or an organizer. */
  sendToPublic: (
    payload: Omit<EmailPayload, "text" | "html" | "replyTo"> & { message: Message }
  ) => Promise<boolean>;
  /** From the website, to Erika. */
  sendToErika: (payload: Omit<EmailPayload, "to">) => Promise<boolean>;
};

function blockText(block: Block): string {
  if (typeof block === "string") return block;
  if ("list" in block) return block.list.map((item) => `• ${item}`).join("\n");
  return `${block.button.label}: ${block.button.href}`;
}

export function messageText({ greeting, paragraphs }: Message): string {
  const { name, title, location } = emails.signature;
  return [
    greeting,
    "",
    paragraphs.map(blockText).join("\n\n"),
    "",
    name,
    title,
    location,
  ].join("\n");
}

/** Same words, with Erika's signature band (name, titles, portrait) at the bottom. */
export function messageHtml({ greeting, paragraphs }: Message): string {
  return confirmationHtml({
    greeting,
    paragraphs,
    signOff: emails.signature.name,
    titleLines: [brand.tagline, brand.taglineLine2, emails.signature.location],
  });
}

function mailHost(): string | null {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!siteUrl) return null;
  try {
    return new URL(siteUrl).host.replace(/^www\./, "") || null;
  } catch {
    return null;
  }
}

/** Everything a message needs, or null (with a note in the log) when it is not set up. */
export function getMailer(label: string): Mailer | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const notifyEmail = process.env.NOTIFY_EMAIL?.trim();
  if (!apiKey || !notifyEmail) {
    console.warn(`${label} emails skipped: RESEND_API_KEY or NOTIFY_EMAIL is not set`);
    return null;
  }
  const host = mailHost();
  if (!host) {
    console.warn(`${label} emails skipped: NEXT_PUBLIC_SITE_URL is missing or invalid`);
    return null;
  }

  /** The single Resend request every message goes through. True when accepted. */
  async function send(from: string, payload: EmailPayload): Promise<boolean> {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [payload.to],
        cc: payload.cc ? [payload.cc] : undefined,
        bcc: payload.bcc ? [payload.bcc] : undefined,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
        reply_to: payload.replyTo,
        attachments: payload.attachments,
        // Transactional mail only: no List-Unsubscribe header, which marks
        // newsletters and pushes a message into Gmail's Promotions tab.
        headers: {
          "Auto-Submitted": "auto-generated",
        },
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    if (!res.ok) {
      console.error("resend send failed", {
        status: res.status,
        body: await res.text(),
      });
    }
    return res.ok;
  }

  return {
    notifyEmail,
    sendToPublic: ({ message, ...payload }) =>
      send(`${emails.signature.name} <erika@${host}>`, {
        ...payload,
        text: messageText(message),
        html: messageHtml(message),
        replyTo: notifyEmail,
      }),
    sendToErika: (payload) =>
      send(`Medveczky Performance <hello@${host}>`, { ...payload, to: notifyEmail }),
  };
}

export async function attempt(label: string, task: () => Promise<unknown>): Promise<void> {
  try {
    await task();
  } catch (err) {
    console.error(`${label} failed`, {
      message: err instanceof Error ? err.message : String(err),
    });
  }
}
