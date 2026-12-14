/**
 * Weekly AI Recap Resend Broadcast + UTM-tagged social snippet generator.
 *
 * Safe by default (dry-run): reads the latest `kind: "weekly"` entry from
 * `src/content/news/`, renders editorial HTML + plain-text email with
 * UTM-tagged AgentsCamp links and `{{{RESEND_UNSUBSCRIBE_URL}}}`, and prints
 * ready-to-post X / Reddit / LinkedIn snippets.
 *
 * Usage:
 *   npm run digest                                   # dry-run preview + social snippets
 *   npm run digest -- --slug weekly-recap-2026-w50   # target a specific recap slug
 *   npm run digest -- --out /tmp/digest.html         # write rendered HTML preview to disk
 *   npm run digest -- --test you@example.com         # send a single [TEST] email via Resend
 *   npm run digest -- --draft                        # create a draft Broadcast in Resend
 *   npm run digest -- --send                         # create & send live Broadcast to RESEND_SEGMENT_ID
 *   npm run digest -- --send --schedule "in 1 hour"  # create & schedule Broadcast
 *
 * Idempotency: `--draft` and `--send` check `GET /broadcasts` for an existing
 * broadcast named `AgentsCamp Weekly Digest (<slug>)` and refuse to duplicate
 * unless `--force` is passed.
 */

import fs from "node:fs";
import path from "node:path";
import { getContentByType } from "../src/lib/content";
import { site } from "../src/lib/site";
import type { NewsItem } from "../src/lib/content/types";

interface CliOptions {
  mode: "dry-run" | "test" | "draft" | "send";
  slug?: string;
  testEmail?: string;
  outPath?: string;
  schedule?: string;
  force: boolean;
  socialOnly: boolean;
}

interface ResendBroadcastSummary {
  id: string;
  name?: string;
  status?: string;
  created_at?: string;
}

function loadLocalEnv(): void {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    if (!/^[A-Z0-9_]+$/.test(key) || process.env[key] !== undefined) continue;
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    process.env[key] = val;
  }
}

function parseArgs(argv: string[]): CliOptions {
  const opts: CliOptions = {
    mode: "dry-run",
    force: false,
    socialOnly: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--dry-run") {
      opts.mode = "dry-run";
    } else if (arg === "--draft") {
      opts.mode = "draft";
    } else if (arg === "--send") {
      opts.mode = "send";
    } else if (arg === "--test") {
      opts.mode = "test";
      opts.testEmail = argv[++i];
      if (!opts.testEmail || opts.testEmail.startsWith("--")) {
        throw new Error("--test requires an email address");
      }
    } else if (arg === "--slug") {
      opts.slug = argv[++i];
      if (!opts.slug || opts.slug.startsWith("--")) {
        throw new Error("--slug requires a news slug");
      }
    } else if (arg === "--out") {
      opts.outPath = argv[++i];
      if (!opts.outPath || opts.outPath.startsWith("--")) {
        throw new Error("--out requires a file path");
      }
    } else if (arg === "--schedule") {
      opts.schedule = argv[++i];
      if (!opts.schedule || opts.schedule.startsWith("--")) {
        throw new Error("--schedule requires an ISO timestamp or natural time");
      }
    } else if (arg === "--force") {
      opts.force = true;
    } else if (arg === "--social") {
      opts.socialOnly = true;
    } else if (arg === "--help" || arg === "-h") {
      console.log(
        [
          "Usage: npm run digest -- [options]",
          "",
          "Options:",
          "  --dry-run              Preview metadata, links, and social posts (default)",
          "  --slug <slug>          Target a specific weekly recap or news slug",
          "  --out <path>           Write rendered email HTML to a file",
          "  --social               Print only the UTM-tagged X / Reddit / LinkedIn snippets",
          "  --test <email>         Send a single [TEST] email via Resend /emails",
          "  --draft                Create a draft broadcast in Resend (no send)",
          "  --send                 Create and send live broadcast to RESEND_SEGMENT_ID",
          "  --schedule <time>      Schedule broadcast (with --send, e.g. 'in 1 hour')",
          "  --force                Bypass duplicate broadcast name guard",
        ].join("\n"),
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return opts;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function siteOrigin(): string {
  return site.url.replace(/\/+$/, "");
}

function withUtm(
  href: string,
  params: { source: string; medium: string; campaign: string; content?: string },
): string {
  const origin = siteOrigin();
  const isInternal = href.startsWith("/") || href.startsWith(origin);
  if (!isInternal) return href;

  const abs = href.startsWith("/") ? `${origin}${href}` : href;
  const url = new URL(abs);
  url.searchParams.set("utm_source", params.source);
  url.searchParams.set("utm_medium", params.medium);
  url.searchParams.set("utm_campaign", params.campaign);
  if (params.content) {
    url.searchParams.set("utm_content", params.content);
  }
  return url.toString();
}

/**
 * Converts inline Markdown (**bold**, *italic*, `code`, [label](href)) into
 * email-safe HTML while rewriting AgentsCamp URLs with email UTMs.
 */
function renderInlineHtml(
  md: string,
  campaign: string,
  linkCounter: { internal: number; external: number },
): string {
  const origin = siteOrigin();
  const tokens: string[] = [];
  const stash = (html: string): string => {
    const id = tokens.length;
    tokens.push(html);
    return `\u0000TOK${id}\u0000`;
  };

  // Extract Markdown links first so bold/code inside link labels still work cleanly.
  let out = md.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (_m, rawLabel: string, rawHref: string) => {
      const isInternal = rawHref.startsWith("/") || rawHref.startsWith(origin);
      if (isInternal) linkCounter.internal++;
      else linkCounter.external++;
      const href = withUtm(rawHref, {
        source: "digest",
        medium: "email",
        campaign,
      });
      const labelHtml = renderInlinePlainTokens(rawLabel);
      return stash(
        `<a href="${escapeHtml(href)}" style="color:#c93d2b;text-decoration:underline;text-underline-offset:2px;">${labelHtml}</a>`,
      );
    },
  );

  out = renderInlinePlainTokens(out);
  return out.replace(/\u0000TOK(\d+)\u0000/g, (_m, idx) => tokens[Number(idx)] ?? "");
}

function renderInlinePlainTokens(text: string): string {
  const codeTokens: string[] = [];
  let escaped = text.replace(/`([^`]+)`/g, (_m, code: string) => {
    const id = codeTokens.length;
    codeTokens.push(
      `<code style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;background:#f4f4f5;color:#18181b;padding:1px 5px;border-radius:4px;">${escapeHtml(code)}</code>`,
    );
    return `\u0000CODE${id}\u0000`;
  });

  escaped = escapeHtml(escaped);
  escaped = escaped.replace(
    /\*\*([^*]+)\*\*/g,
    '<strong style="color:#18181b;font-weight:600;">$1</strong>',
  );
  escaped = escaped.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return escaped.replace(
    /\u0000CODE(\d+)\u0000/g,
    (_m, idx) => codeTokens[Number(idx)] ?? "",
  );
}

/**
 * Renders the weekly recap Markdown body (paragraphs, ##/### headings, bullet
 * lists) into clean, inline-styled email HTML.
 */
function renderMarkdownBodyHtml(
  body: string,
  campaign: string,
  linkCounter: { internal: number; external: number },
): string {
  const lines = body.trim().split(/\r?\n/);
  const blocks: string[] = [];
  let listItems: string[] = [];
  let paraLines: string[] = [];

  const flushList = () => {
    if (!listItems.length) return;
    const lis = listItems
      .map(
        (item) =>
          `<li style="margin:0 0 10px 0;padding-left:2px;color:#27272a;font-size:15px;line-height:1.6;">${renderInlineHtml(item, campaign, linkCounter)}</li>`,
      )
      .join("");
    blocks.push(`<ul style="margin:0 0 18px 0;padding-left:20px;">${lis}</ul>`);
    listItems = [];
  };

  const flushPara = () => {
    if (!paraLines.length) return;
    const joined = paraLines.join(" ").trim();
    if (joined) {
      blocks.push(
        `<p style="margin:0 0 16px 0;color:#27272a;font-size:15px;line-height:1.65;">${renderInlineHtml(joined, campaign, linkCounter)}</p>`,
      );
    }
    paraLines = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      flushPara();
      continue;
    }
    const h2 = /^##\s+(.+)$/.exec(trimmed);
    if (h2) {
      flushList();
      flushPara();
      blocks.push(
        `<h2 style="margin:26px 0 12px 0;padding-top:18px;border-top:1px solid #e4e4e7;color:#18181b;font-size:18px;line-height:1.3;font-weight:700;letter-spacing:-0.01em;">${renderInlinePlainTokens(h2[1])}</h2>`,
      );
      continue;
    }
    const h3 = /^###\s+(.+)$/.exec(trimmed);
    if (h3) {
      flushList();
      flushPara();
      blocks.push(
        `<h3 style="margin:18px 0 8px 0;color:#18181b;font-size:16px;line-height:1.35;font-weight:600;">${renderInlinePlainTokens(h3[1])}</h3>`,
      );
      continue;
    }
    const bullet = /^[-*]\s+(.+)$/.exec(trimmed);
    if (bullet) {
      flushPara();
      listItems.push(bullet[1]);
      continue;
    }
    flushList();
    paraLines.push(trimmed);
  }
  flushList();
  flushPara();

  return blocks.join("\n");
}

function renderMarkdownPlainText(body: string, campaign: string): string {
  const origin = siteOrigin();
  return body
    .trim()
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, href: string) => {
      const resolved =
        href.startsWith("/") || href.startsWith(origin)
          ? withUtm(href, { source: "digest", medium: "email", campaign })
          : href;
      return `${label} (${resolved})`;
    })
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^##\s+(.+)$/gm, (_m, heading: string) => `\n${heading.toUpperCase()}\n${"-".repeat(heading.length)}`);
}

function buildEmail(
  item: NewsItem,
  opts: { isTest: boolean },
): {
  broadcastName: string;
  subject: string;
  html: string;
  text: string;
  canonicalUrl: string;
  emailUrl: string;
  linkCounts: { internal: number; external: number };
} {
  const campaign = item.slug;
  const origin = siteOrigin();
  const canonicalUrl = `${origin}${item.href}`;
  const emailUrl = withUtm(item.href, {
    source: "digest",
    medium: "email",
    campaign,
    content: "header_cta",
  });
  const rssUrl = withUtm("/news/feed.xml", {
    source: "digest",
    medium: "email",
    campaign,
    content: "footer_rss",
  });
  const newsHubUrl = withUtm("/news", {
    source: "digest",
    medium: "email",
    campaign,
    content: "footer_hub",
  });

  const unsubscribeHref = opts.isTest
    ? `${origin}/news`
    : "{{{RESEND_UNSUBSCRIBE_URL}}}";

  const linkCounts = { internal: 0, external: 0 };
  const bodyMd = item.body ?? "";
  const bodyHtml = renderMarkdownBodyHtml(bodyMd, campaign, linkCounts);

  const takeawaysHtml = item.keyTakeaways?.length
    ? `<div style="margin:20px 0 24px 0;padding:16px 18px;background:#fafaf9;border:1px solid #e4e4e7;border-radius:10px;">
  <div style="margin:0 0 10px 0;color:#71717a;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">Key Takeaways</div>
  <ul style="margin:0;padding-left:18px;">
    ${item.keyTakeaways
      .map(
        (t) =>
          `<li style="margin:0 0 8px 0;color:#27272a;font-size:14px;line-height:1.55;">${renderInlinePlainTokens(t)}</li>`,
      )
      .join("\n    ")}
  </ul>
</div>`
    : "";

  const summaryBlock = item.summary
    ? `<p style="margin:0 0 18px 0;color:#3f3f46;font-size:16px;line-height:1.6;">${renderInlinePlainTokens(item.summary)}</p>`
    : "";

  const dateLabel = item.date
    ? new Date(`${item.date}T12:00:00Z`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })
    : "";

  const preheader = escapeHtml(item.summary ?? item.description);

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(item.title)}</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${preheader}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f5;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="padding:28px 28px 20px 28px;">
              <div style="margin:0 0 10px 0;color:#c93d2b;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
                ${escapeHtml(site.name)} Weekly AI Recap${dateLabel ? ` · ${escapeHtml(dateLabel)}` : ""}
              </div>
              <h1 style="margin:0 0 14px 0;color:#18181b;font-size:24px;line-height:1.25;font-weight:700;letter-spacing:-0.02em;">
                <a href="${escapeHtml(emailUrl)}" style="color:#18181b;text-decoration:none;">${escapeHtml(item.title)}</a>
              </h1>
              ${summaryBlock}
              <div style="margin:0 0 8px 0;">
                <a href="${escapeHtml(emailUrl)}" style="display:inline-block;background:#c93d2b;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:10px 16px;border-radius:8px;">Read full recap on ${escapeHtml(site.name)} &rarr;</a>
              </div>
              ${takeawaysHtml}
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px 24px 28px;background:#fafaf9;border-top:1px solid #e4e4e7;color:#71717a;font-size:12px;line-height:1.6;">
              <p style="margin:0 0 8px 0;">
                You're receiving this because you subscribed to the ${escapeHtml(site.name)} weekly AI recap.
                Reply directly to <a href="mailto:${escapeHtml(site.contactEmail)}" style="color:#52525b;">${escapeHtml(site.contactEmail)}</a> with feedback or tips.
              </p>
              <p style="margin:0;">
                <a href="${escapeHtml(newsHubUrl)}" style="color:#52525b;text-decoration:underline;">All AI News</a>
                &nbsp;&middot;&nbsp;
                <a href="${escapeHtml(rssUrl)}" style="color:#52525b;text-decoration:underline;">RSS Feed</a>
                &nbsp;&middot;&nbsp;
                <a href="${unsubscribeHref}" style="color:#52525b;text-decoration:underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const takeawaysText = item.keyTakeaways?.length
    ? `\nKEY TAKEAWAYS\n-------------\n${item.keyTakeaways.map((t) => `- ${t}`).join("\n")}\n`
    : "";

  const text = [
    `${site.name.toUpperCase()} WEEKLY AI RECAP${dateLabel ? ` (${dateLabel})` : ""}`,
    item.title,
    `Read online: ${emailUrl}`,
    "",
    item.summary ?? item.description,
    takeawaysText,
    renderMarkdownPlainText(bodyMd, campaign),
    "",
    "---",
    `All AI News: ${newsHubUrl}`,
    `RSS Feed: ${rssUrl}`,
    `Unsubscribe: ${unsubscribeHref}`,
  ].join("\n");

  const broadcastName = `${site.name} Weekly Digest (${item.slug})`;
  const subject = opts.isTest ? `[TEST] ${item.title}` : item.title;

  return {
    broadcastName,
    subject,
    html,
    text,
    canonicalUrl,
    emailUrl,
    linkCounts,
  };
}

function buildSocialSnippets(item: NewsItem): {
  xPost: string;
  xReplyBullets: string;
  redditTitle: string;
  redditBody: string;
  linkedinPost: string;
} {
  const campaign = item.slug;
  const xUrl = withUtm(item.href, { source: "x", medium: "social", campaign });
  const redditUrl = withUtm(item.href, {
    source: "reddit",
    medium: "social",
    campaign,
  });
  const linkedinUrl = withUtm(item.href, {
    source: "linkedin",
    medium: "social",
    campaign,
  });

  const shortHeadline = item.title.replace(/^AI Weekly Recap:\s*/i, "");
  const bullets = (item.keyTakeaways ?? []).slice(0, 5);

  // X counts URLs as 23 chars via t.co; keep main post punchy and <= 280 chars.
  const xLeadRaw = `AI Weekly Recap — ${shortHeadline}\n\n${item.description}\n\nFull sourced recap:\n`;
  const maxLeadChars = 280 - 24;
  const xLead =
    xLeadRaw.length <= maxLeadChars
      ? xLeadRaw
      : `${xLeadRaw.slice(0, maxLeadChars - 4).trimEnd()}...\n`;
  const xPost = `${xLead}${xUrl}`;

  const xReplyBullets = bullets
    .map((b, i) => `${i + 1}/ ${b}`)
    .join("\n\n");

  const redditTitle = item.title;
  const redditBody = [
    item.summary ?? item.description,
    "",
    "**Key developments this week:**",
    ...bullets.map((b) => `- ${b}`),
    "",
    `Full sourced recap with primary links: ${redditUrl}`,
  ].join("\n");

  const linkedinPost = [
    `${item.title}`,
    "",
    item.summary ?? item.description,
    "",
    "What mattered most for builders this week:",
    ...bullets.slice(0, 4).map((b) => `• ${b}`),
    "",
    `Full sourced breakdown: ${linkedinUrl}`,
  ].join("\n");

  return { xPost, xReplyBullets, redditTitle, redditBody, linkedinPost };
}

function selectTargetItem(slug?: string): NewsItem {
  const news = getContentByType<NewsItem>("news");
  if (slug) {
    const match = news.find((n) => n.slug === slug);
    if (!match) {
      throw new Error(`No news item found with slug "${slug}"`);
    }
    return match;
  }

  const weeklies = news
    .filter((n) => n.kind === "weekly")
    .sort(
      (a, b) =>
        (b.date ?? "").localeCompare(a.date ?? "") ||
        b.slug.localeCompare(a.slug),
    );
  if (!weeklies.length) {
    throw new Error('No `kind: "weekly"` recap found in src/content/news/');
  }
  return weeklies[0];
}

async function listResendBroadcasts(
  apiKey: string,
): Promise<ResendBroadcastSummary[]> {
  const res = await fetch("https://api.resend.com/broadcasts", {
    headers: { Authorization: `Bearer ${apiKey}` },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    throw new Error(
      `GET /broadcasts failed (${res.status}): ${await res.text()}`,
    );
  }
  const body = (await res.json()) as { data?: ResendBroadcastSummary[] };
  return body.data ?? [];
}

async function main(): Promise<void> {
  loadLocalEnv();
  const opts = parseArgs(process.argv.slice(2));
  const item = selectTargetItem(opts.slug);

  const from =
    process.env.DIGEST_FROM_EMAIL?.trim() ||
    `${site.name} <digest@agentscamp.com>`;
  const replyTo = site.contactEmail;
  const segmentId =
    process.env.RESEND_SEGMENT_ID?.trim() ||
    process.env.RESEND_AUDIENCE_ID?.trim();

  const email = buildEmail(item, { isTest: opts.mode === "test" });
  const social = buildSocialSnippets(item);

  if (opts.outPath) {
    fs.writeFileSync(opts.outPath, email.html, "utf8");
    console.log(`Wrote HTML preview (${email.html.length} bytes) -> ${opts.outPath}`);
  }

  if (opts.socialOnly) {
    printSocial(social);
    return;
  }

  console.log("=== Weekly Digest Summary ===");
  console.log(`Mode:            ${opts.mode}`);
  console.log(`Slug:            ${item.slug}`);
  console.log(`Date:            ${item.date ?? "(none)"}`);
  console.log(`Broadcast Name:  ${email.broadcastName}`);
  console.log(`Subject:         ${email.subject}`);
  console.log(`From:            ${from}`);
  console.log(`Reply-To:        ${replyTo}`);
  console.log(`Segment ID:      ${segmentId ? "(configured)" : "(MISSING — set RESEND_SEGMENT_ID)"}`);
  console.log(`Canonical URL:   ${email.canonicalUrl}`);
  console.log(
    `Payload size:    ${(Buffer.byteLength(email.html, "utf8") / 1024).toFixed(1)} KiB HTML / ${(Buffer.byteLength(email.text, "utf8") / 1024).toFixed(1)} KiB text`,
  );
  console.log(
    `Body links:      ${email.linkCounts.internal} internal (UTM-tagged), ${email.linkCounts.external} external`,
  );
  console.log(
    `Unsubscribe tag: ${email.html.includes("{{{RESEND_UNSUBSCRIBE_URL}}}") ? "present (Resend broadcast token)" : "test-mode placeholder"}`,
  );

  if (opts.mode === "dry-run") {
    console.log("");
    printSocial(social);
    console.log(
      "\n[dry-run] No network requests sent. Pass --test <email>, --draft, or --send to execute.",
    );
    return;
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not set in environment or .env");
  }

  if (opts.mode === "test") {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [opts.testEmail],
        reply_to: replyTo,
        subject: email.subject,
        html: email.html,
        text: email.text,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      throw new Error(
        `POST /emails failed (${res.status}): ${await res.text()}`,
      );
    }
    const created = (await res.json()) as { id?: string };
    console.log(`\nSent test email to ${opts.testEmail} (id: ${created.id ?? "unknown"}).`);
    return;
  }

  if (!segmentId) {
    throw new Error(
      "RESEND_SEGMENT_ID (or RESEND_AUDIENCE_ID) is required for --draft or --send",
    );
  }

  if (!opts.force) {
    const existing = await listResendBroadcasts(apiKey);
    const dup = existing.find((b) => b.name === email.broadcastName);
    if (dup) {
      throw new Error(
        `Broadcast "${email.broadcastName}" already exists in Resend (id=${dup.id}, status=${dup.status ?? "unknown"}). Pass --force to override.`,
      );
    }
  }

  const payload: Record<string, unknown> = {
    segment_id: segmentId,
    name: email.broadcastName,
    from,
    reply_to: replyTo,
    subject: email.subject,
    html: email.html,
    text: email.text,
  };
  if (opts.mode === "send") {
    payload.send = true;
    if (opts.schedule) {
      payload.scheduled_at = opts.schedule;
    }
  }

  const res = await fetch("https://api.resend.com/broadcasts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    throw new Error(
      `POST /broadcasts failed (${res.status}): ${await res.text()}`,
    );
  }
  const created = (await res.json()) as { id?: string };
  const verb =
    opts.mode === "draft"
      ? "Created Resend draft broadcast"
      : opts.schedule
        ? `Scheduled Resend broadcast (${opts.schedule})`
        : "Created and sent live Resend broadcast";
  console.log(`\n${verb}: id=${created.id ?? "unknown"} (${email.broadcastName})`);
}

function printSocial(social: ReturnType<typeof buildSocialSnippets>): void {
  console.log("=== X (@agentscamp) — Main Post ===");
  console.log(social.xPost);
  console.log("\n=== X — Follow-up Thread Points ===");
  console.log(social.xReplyBullets);
  console.log("\n=== Reddit (r/ClaudeAI / r/LocalLLaMA / r/codex) ===");
  console.log(`Title: ${social.redditTitle}\n`);
  console.log(social.redditBody);
  console.log("\n=== LinkedIn ===");
  console.log(social.linkedinPost);
}

main().catch((err) => {
  console.error(`[digest] ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
