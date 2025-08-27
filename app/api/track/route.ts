import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { trackingId } = await request.json()

    if (!trackingId) {
      return NextResponse.json({ error: "Tracking ID is required" }, { status: 400 })
    }

    // Call the external API from the server side (no CORS issues)
    const response = await fetch("https://sodg-logistics.onrender.com/findPackage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        trackingId: trackingId.trim(),
      }),
    })

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: "Tracking ID not found" }, { status: 404 })
      }
      return NextResponse.json({ error: "Failed to fetch tracking information" }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
