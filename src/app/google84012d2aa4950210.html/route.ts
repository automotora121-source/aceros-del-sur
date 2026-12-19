export const dynamic = "force-static";

export function GET() {
  return new Response("google-site-verification: google84012d2aa4950210.html\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
