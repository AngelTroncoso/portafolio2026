import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

// Jovial premade multilingual voice (Liam) + Angel generated voice fallback
const JOVIAL_PREMADE_VOICE_ID = "TX3LPaxmHKxFdv7VOQHJ";
const ANGEL_VOICE_ID = "9EBvwlTP0bG8Z7shfG10";
const MAX_TEXT_LENGTH = 900;

async function synthesizeWithVoice(
  apiKey: string,
  voiceId: string,
  text: string
): Promise<Response> {
  return fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`,
    {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.48,
          similarity_boost: 0.78,
          style: 0.25,
          use_speaker_boost: true,
        },
      }),
    }
  );
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
  const configuredVoice = process.env.ELEVENLABS_VOICE_ID?.trim();

  if (!apiKey) {
    return NextResponse.json(
      {
        configured: false,
        fallback: true,
        error: "ELEVENLABS_API_KEY no configurada en el servidor.",
      },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as { text?: string };
    const text = (body.text ?? "").trim();

    if (!text) {
      return NextResponse.json(
        { error: "El texto a sintetizar es obligatorio." },
        { status: 400 }
      );
    }

    const safeText = text.slice(0, MAX_TEXT_LENGTH);

    // Try configured voice first, then jovial premade voice (Liam), then Angel voice
    const candidates = Array.from(
      new Set(
        [configuredVoice, JOVIAL_PREMADE_VOICE_ID, ANGEL_VOICE_ID].filter(
          (v): v is string => Boolean(v)
        )
      )
    );

    let lastStatus = 502;
    let lastDetail = "";

    for (const voiceId of candidates) {
      const elevenRes = await synthesizeWithVoice(apiKey, voiceId, safeText);
      if (elevenRes.ok) {
        const audioBuffer = await elevenRes.arrayBuffer();
        return new NextResponse(audioBuffer, {
          status: 200,
          headers: {
            "Content-Type": "audio/mpeg",
            "Cache-Control": "no-store",
            "X-ElevenLabs-Voice": voiceId,
          },
        });
      }

      lastStatus = elevenRes.status;
      lastDetail = (await elevenRes.text().catch(() => "")).slice(0, 200);

      // Only retry with another voice if the error is voice/plan related (400/402/404)
      if (![400, 402, 404].includes(elevenRes.status)) {
        break;
      }
    }

    return NextResponse.json(
      {
        configured: true,
        fallback: true,
        error: `ElevenLabs respondió ${lastStatus}`,
        detail: lastDetail,
      },
      { status: 502 }
    );
  } catch {
    return NextResponse.json(
      { fallback: true, error: "Error procesando síntesis de voz." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const configured = Boolean(process.env.ELEVENLABS_API_KEY?.trim());
  const customVoice = Boolean(process.env.ELEVENLABS_VOICE_ID?.trim());
  return NextResponse.json({
    configured,
    customVoice,
  });
}
