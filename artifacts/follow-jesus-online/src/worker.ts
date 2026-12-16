import {
  BIBLE_BOOKS,
  BibleServiceError,
  getBiblePassage,
  isSafeBibleReference,
} from "../../api-server/src/lib/bible";

interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const API_HEADERS = {
  "Cache-Control": "no-store",
  "Content-Type": "application/json; charset=utf-8",
  "Cross-Origin-Resource-Policy": "same-site",
  "Permissions-Policy": "geolocation=(), microphone=(), camera=()",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
} as const;

function json(data: unknown, status = 200, extraHeaders?: HeadersInit): Response {
  const headers = new Headers(API_HEADERS);
  new Headers(extraHeaders).forEach((value, key) => headers.set(key, value));
  return Response.json(data, {
    status,
    headers,
  });
}

function methodNotAllowed(): Response {
  return json(
    { error: "Method not allowed." },
    405,
    { Allow: "GET" },
  );
}

async function handleBibleApi(request: Request, url: URL): Promise<Response> {
  if (request.method !== "GET") {
    return methodNotAllowed();
  }

  if (url.pathname === "/api/bible/books") {
    return json(BIBLE_BOOKS, 200, { "Cache-Control": "public, max-age=86400" });
  }

  if (url.pathname === "/api/bible/passage") {
    const reference = url.searchParams.get("passage") ?? "";
    const version = url.searchParams.get("version") ?? "NET";
    if (!isSafeBibleReference(reference) || (version !== "NET" && version !== "KJV")) {
      return json(
        {
          error:
            "Enter a valid Bible reference, such as John 3 or Romans 8:1-11.",
        },
        400,
      );
    }

    try {
      // Scripture responses are public and keyed by reference AND translation.
      // Failures below remain no-store, so a temporary outage is never cached.
      return json(await getBiblePassage(reference, version), 200, {
        "Cache-Control": "public, max-age=300, s-maxage=3600",
      });
    } catch (error) {
      if (error instanceof BibleServiceError) {
        console.warn("Bible passage request could not be completed", {
          status: error.status,
        });
        return json({ error: error.message }, error.status);
      }

      console.error("Unexpected Bible service error", error);
      return json(
        { error: "The Bible service is temporarily unavailable." },
        502,
      );
    }
  }

  return json({ error: "API route not found." }, 404);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/bible/")) {
      return handleBibleApi(request, url);
    }

    if (
      url.pathname === "/rewatch" ||
      url.pathname === "/rewatch/" ||
      url.pathname === "/rewatch-video" ||
      url.pathname === "/rewatch-video/"
    ) {
      return Response.redirect(new URL(`/videos${url.search}`, url), 301);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const response = new Response(assetResponse.body, assetResponse);
    response.headers.set("X-Robots-Tag", "noindex, follow");
    return response;
  },
};