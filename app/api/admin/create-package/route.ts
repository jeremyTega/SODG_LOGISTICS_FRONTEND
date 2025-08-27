import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json()

    if (!name) {
      return NextResponse.json({ error: "Package name is required" }, { status: 400 })
    }

    // Call external API
    const response = await fetch("https://sodg-logistics.onrender.com/createpackage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ error: data.message || "Failed to create package" }, { status: response.status })
    }

    // Return only message and trackingId as requested
    return NextResponse.json({
      message: data.message,
      trackingId: data.package.trackingId,
    })
  } catch (error) {
    console.error("Create package error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
