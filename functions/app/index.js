export const onRequestGet = ({ data }) => {
  if (!data.cloudflareAccess?.JWT?.payload?.email) {
    return new Response("A named user session is required.", { status: 403, headers: { "Cache-Control": "no-store" } });
  }
  return new Response("You're signed in. Your workspace is ready for its data integration.", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
};