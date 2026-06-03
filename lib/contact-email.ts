type ContactEmailPayload = {
  email: string;
  message: string;
  name: string;
  subject: string;
};

type ContactEmailConfig = {
  from: string;
  siteUrl?: string;
  to: string;
};

type ContactEmailRuntimeEnv = Partial<{
  CONTACT_TO_EMAIL: string;
  EMAIL_FROM: string;
  NEXT_PUBLIC_SITE_URL: string;
  RESEND_API_KEY: string;
}>;

type SendContactEmailsOptions = {
  env?: ContactEmailRuntimeEnv;
  fetcher?: typeof fetch;
};

type ResendEmailMessage = {
  from: string;
  html: string;
  reply_to?: string;
  subject: string;
  text: string;
  to: string;
};

export type ContactEmailMessages = {
  admin: ResendEmailMessage;
  visitor: ResendEmailMessage;
};

export type ContactEmailDeliveryResult =
  | {
      ids: string[];
      status: "sent";
    }
  | {
      reason: "missing-email-env";
      status: "skipped";
    }
  | {
      reason: string;
      status: "failed";
    };

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function paragraphize(value: string) {
  return escapeHtml(value)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `<p>${line}</p>`)
    .join("");
}

function baseEmailHtml({
  children,
  eyebrow,
  preview,
  title,
}: {
  children: string;
  eyebrow: string;
  preview: string;
  title: string;
}) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
  </head>
  <body style="margin:0;background:#020617;color:#e5e7eb;font-family:Arial,sans-serif;">
    <span style="display:none;max-height:0;overflow:hidden;opacity:0;">${preview}</span>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#020617;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;border:1px solid rgba(34,211,238,0.28);background:linear-gradient(135deg,rgba(15,23,42,0.96),rgba(2,6,23,0.98));box-shadow:0 0 36px rgba(34,211,238,0.12);">
            <tr>
              <td style="padding:28px 28px 10px;">
                <p style="margin:0 0 12px;color:#22d3ee;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;">${eyebrow}</p>
                <h1 style="margin:0;color:#f8fafc;font-size:28px;line-height:1.2;letter-spacing:0.05em;text-transform:uppercase;">${title}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 28px 30px;color:#cbd5e1;font-size:15px;line-height:1.8;">
                ${children}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildContactEmailMessages(
  payload: ContactEmailPayload,
  config: ContactEmailConfig,
): ContactEmailMessages {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const siteUrl = escapeHtml(config.siteUrl ?? "http://localhost:3000");

  const adminHtml = baseEmailHtml({
    children: `
      <p style="margin:0 0 18px;">A new visitor transmission has entered the ShaturneDev channel.</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px;border:1px solid rgba(148,163,184,0.18);">
        <tr><td style="padding:12px;color:#94a3b8;">Name</td><td style="padding:12px;color:#f8fafc;">${safeName}</td></tr>
        <tr><td style="padding:12px;color:#94a3b8;">Email</td><td style="padding:12px;color:#f8fafc;">${safeEmail}</td></tr>
        <tr><td style="padding:12px;color:#94a3b8;">Subject</td><td style="padding:12px;color:#f8fafc;">${safeSubject}</td></tr>
      </table>
      <div style="padding:18px;border-left:3px solid #22d3ee;background:rgba(15,23,42,0.72);">${paragraphize(payload.message)}</div>
      <p style="margin:22px 0 0;color:#94a3b8;">Reply directly to this email to answer the visitor.</p>
    `,
    eyebrow: "Contact Signal",
    preview: `New contact message from ${safeName}`,
    title: "New Transmission",
  });

  const visitorHtml = baseEmailHtml({
    children: `
      <p style="margin:0 0 18px;">Hi ${safeName}, your message has been received. I will review the signal and get back to you soon.</p>
      <div style="padding:18px;border:1px solid rgba(34,211,238,0.2);background:rgba(15,23,42,0.62);">
        <p style="margin:0 0 8px;color:#94a3b8;">Subject</p>
        <p style="margin:0;color:#f8fafc;">${safeSubject}</p>
      </div>
      <p style="margin:22px 0 0;color:#94a3b8;">This confirmation was sent from ${siteUrl}.</p>
    `,
    eyebrow: "ShaturneDev",
    preview: "Your transmission has been received.",
    title: "Transmission Received",
  });

  return {
    admin: {
      from: config.from,
      html: adminHtml,
      reply_to: payload.email,
      subject: `[ShaturneDev] ${payload.subject}`,
      text: `New contact message from ${payload.name} <${payload.email}>: ${payload.message}`,
      to: config.to,
    },
    visitor: {
      from: config.from,
      html: visitorHtml,
      subject: "Transmission received // ShaturneDev",
      text: `Hi ${payload.name}, your message has been received. I will get back to you soon.`,
      to: payload.email,
    },
  };
}

async function sendResendEmail(
  message: ResendEmailMessage,
  apiKey: string,
  fetcher: typeof fetch,
) {
  const response = await fetcher("https://api.resend.com/emails", {
    body: JSON.stringify(message),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Resend email failed: ${response.status} ${errorText}`);
  }

  return (await response.json()) as { id?: string };
}

export async function sendContactEmails(
  payload: ContactEmailPayload,
  options: SendContactEmailsOptions = {},
): Promise<ContactEmailDeliveryResult> {
  const runtimeEnv = options.env ?? process.env;
  const apiKey = runtimeEnv.RESEND_API_KEY?.trim();
  const from = runtimeEnv.EMAIL_FROM?.trim();
  const to = runtimeEnv.CONTACT_TO_EMAIL?.trim();

  if (!apiKey || !from || !to) {
    return {
      reason: "missing-email-env",
      status: "skipped",
    };
  }

  try {
    const messages = buildContactEmailMessages(payload, {
      from,
      siteUrl: runtimeEnv.NEXT_PUBLIC_SITE_URL,
      to,
    });
    const fetcher = options.fetcher ?? fetch;
    const [adminResult, visitorResult] = await Promise.all([
      sendResendEmail(messages.admin, apiKey, fetcher),
      sendResendEmail(messages.visitor, apiKey, fetcher),
    ]);

    return {
      ids: [adminResult.id, visitorResult.id].filter(
        (id): id is string => Boolean(id),
      ),
      status: "sent",
    };
  } catch (error) {
    return {
      reason: error instanceof Error ? error.message : "Unknown email error.",
      status: "failed",
    };
  }
}
