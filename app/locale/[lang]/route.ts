import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, isLocale } from "@/lib/messages";

export async function GET(
  request: NextRequest,
  ctx: { params: Promise<{ lang: string }> },
) {
  const { lang } = await ctx.params;

  const referer = request.headers.get("referer");
  let back = "/";
  if (referer) {
    try {
      const url = new URL(referer);
      if (url.origin === new URL(request.url).origin) {
        back = url.pathname + url.search;
      }
    } catch {
      /* fallback to home */
    }
  }

  const res = NextResponse.redirect(new URL(back, request.url));
  if (isLocale(lang)) {
    res.cookies.set(LOCALE_COOKIE, lang, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }
  return res;
}
