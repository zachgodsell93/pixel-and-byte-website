import { type NextRequest } from "next/server";

export const dynamic = "force-dynamic";

type CallbackStatus = "success" | "error";

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const renderHtml = ({
  status,
  title,
  message,
  code,
  state,
  error,
}: {
  status: CallbackStatus;
  title: string;
  message: string;
  code?: string;
  state?: string;
  error?: string;
}) => {
  const safeCode = code ? escapeHtml(code) : "";
  const safeState = state ? escapeHtml(state) : "";
  const safeError = error ? escapeHtml(error) : "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <style>
      :root { color-scheme: dark; }
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        background: #050505;
        color: #f7f3ea;
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      main {
        width: min(720px, calc(100vw - 32px));
        border: 1px solid rgba(247, 243, 234, 0.16);
        border-radius: 24px;
        padding: 32px;
        background: radial-gradient(circle at top left, rgba(62, 166, 255, 0.18), transparent 34%), #0d0d0d;
        box-shadow: 0 24px 90px rgba(0, 0, 0, 0.5);
      }
      .eyebrow {
        margin: 0 0 12px;
        color: ${status === "success" ? "#71e8a4" : "#ff8a8a"};
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }
      h1 { margin: 0 0 12px; font-size: clamp(32px, 6vw, 56px); line-height: 0.95; }
      p { color: #cfc7ba; font-size: 16px; line-height: 1.7; }
      code, textarea {
        width: 100%;
        box-sizing: border-box;
        display: block;
        margin-top: 12px;
        border: 1px solid rgba(247, 243, 234, 0.16);
        border-radius: 14px;
        padding: 14px;
        background: rgba(255, 255, 255, 0.06);
        color: #f7f3ea;
        font: 13px/1.5 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        word-break: break-all;
      }
      textarea { min-height: 120px; resize: vertical; }
      .meta { margin-top: 24px; }
      .hint { margin-top: 18px; font-size: 14px; color: #9d9588; }
    </style>
  </head>
  <body>
    <main>
      <p class="eyebrow">Xero OAuth ${status}</p>
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(message)}</p>
      ${safeError ? `<div class="meta"><strong>Error</strong><code>${safeError}</code></div>` : ""}
      ${safeCode ? `<div class="meta"><strong>Authorization code</strong><textarea readonly>${safeCode}</textarea></div>` : ""}
      ${safeState ? `<div class="meta"><strong>State</strong><code>${safeState}</code></div>` : ""}
      <p class="hint">If Claudia asked you to connect Xero, send her the authorization code above so she can finish the secure token exchange server-side.</p>
    </main>
  </body>
</html>`;
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code") ?? undefined;
  const state = searchParams.get("state") ?? undefined;
  const error = searchParams.get("error") ?? undefined;
  const errorDescription = searchParams.get("error_description") ?? undefined;

  if (error) {
    return new Response(
      renderHtml({
        status: "error",
        title: "Xero connection failed",
        message: errorDescription || "Xero returned an error while authorising the connection.",
        error,
        state,
      }),
      {
        status: 400,
        headers: { "content-type": "text/html; charset=utf-8" },
      }
    );
  }

  if (!code) {
    return new Response(
      renderHtml({
        status: "error",
        title: "Missing Xero code",
        message: "Xero did not include an authorization code in the callback URL.",
        state,
      }),
      {
        status: 400,
        headers: { "content-type": "text/html; charset=utf-8" },
      }
    );
  }

  return new Response(
    renderHtml({
      status: "success",
      title: "Xero connected",
      message: "Authorization succeeded. Copy this code and send it to Claudia to finish setup.",
      code,
      state,
    }),
    {
      headers: {
        "cache-control": "no-store",
        "content-type": "text/html; charset=utf-8",
      },
    }
  );
}
