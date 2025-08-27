import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { id, comment, location, date } = await request.json()

    if (!id || !comment || !location || !date) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Call external API
    const response = await fetch("https://sodg-logistics.onrender.com/addPackegDetails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        comment,
        location,
        date,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || "Failed to update package details" },
        { status: response.status },
      )
    }

    return NextResponse.json({
      message: "Package details updated successfully",
      data,
    })
  } catch (error) {
    console.error("Update package error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
