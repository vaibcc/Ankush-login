import cloudflareAccess from "@cloudflare/pages-plugin-cloudflare-access";

const noStore = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
const stop = (status, message) => new Response(message, { status, headers: noStore });

export const onRequest = (context) => {
  const { env, request } = context;
  const host = env.APP_HOSTNAME;
  const domain = env.ACCESS_TEAM_DOMAIN;
  const aud = env.ACCESS_AUD;
  if (!host || !/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/i.test(domain || "") || !/^[a-f0-9]{64}$/i.test(aud || "")) {
    return stop(503, "Sign-in is not configured.");
  }
  if (new URL(request.url).hostname !== host) return stop(403, "Use the configured sign-in domain.");
  return cloudflareAccess({ domain, aud })(context);
};