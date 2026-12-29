// Server-side proxy to the qi (quotation intelligence) HTTP API.
//
// Keeps the backend URL off the client, sidesteps CORS, and lets us swap the
// backend host per environment. Set QI_API_URL to where qi.server is running
// (e.g. http://localhost:8000 for local Ollama, or an internal URL in prod).
//
// Forwards multipart uploads to POST /api/extract and JSON pastes to
// POST /api/extract-text, returning the pipeline's JSON unchanged.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const API = (process.env.QI_API_URL || "http://localhost:8000").replace(/\/$/, "");

export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") || "";

  try {
    let upstream: Response;

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      upstream = await fetch(`${API}/api/extract`, { method: "POST", body: form });
    } else {
      const body = await req.text();
      upstream = await fetch(`${API}/api/extract-text`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body,
      });
    }

    const text = await upstream.text();
    return new Response(text, {
      status: upstream.status,
      headers: { "content-type": upstream.headers.get("content-type") || "application/json" },
    });
  } catch {
    return Response.json(
      {
        error:
          "Could not reach the extraction service. If you are running locally, start it with `uvicorn qi.server:app` and set QI_API_URL.",
      },
      { status: 502 },
    );
  }
}
