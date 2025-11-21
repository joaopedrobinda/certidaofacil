import { NextResponse } from "next/server";

export async function GET() {
    // In a real scenario, this would fetch the CAPTCHA image from the government site
    // and return it as base64 or a stream, along with a session cookie.

    // For this MVP, we return a placeholder image URL.
    // Using a placeholder image service for demonstration.
    const mockCaptchaUrl = "https://placehold.co/200x80/e2e8f0/1e293b?text=A7X9B";

    return NextResponse.json({
        captchaImage: mockCaptchaUrl,
        sessionId: "mock-session-id-" + Math.random().toString(36).substring(7),
    });
}

export async function POST(request: Request) {
    const body = await request.json();
    const { captchaSolution, cnpj } = body;

    // Simulate validation delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (captchaSolution.toUpperCase() === "A7X9B") {
        return NextResponse.json({
            success: true,
            data: {
                cnpj,
                status: "REGULAR",
                emissionDate: new Date().toISOString(),
                validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // +30 days
                protocol: "8923.2332.2323.2323",
            }
        });
    } else {
        return NextResponse.json({
            success: false,
            error: "CAPTCHA incorreto. Tente novamente.",
        }, { status: 400 });
    }
}
