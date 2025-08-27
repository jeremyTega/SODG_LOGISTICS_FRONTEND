
import { NextResponse } from "next/server"

export async function GET() {
  try {
    console.log("[v0] Fetching packages from external API...")

    const response = await fetch("https://sodg-logistics.onrender.com/seeAllPackage", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    console.log("[v0] Response status:", response.status)

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch packages from external API" },
        { status: response.status }
      )
    }

    const data = await response.json()
    console.log("[v0] Raw API Response:", JSON.stringify(data, null, 2))

    let packages = []

    if (Array.isArray(data)) {
      packages = data
    } else if (data && typeof data === "object") {
      packages =
        data.allPackage || // ✅ this was missing
        data.packages ||
        data.data ||
        data.results ||
        data.items ||
        []
    }

    if (!Array.isArray(packages)) {
      return NextResponse.json(
        { error: "Invalid response format from external API", debug: data },
        { status: 500 }
      )
    }

    const filteredPackages = packages.map((pkg: any) => ({
      name: pkg.name || "Unknown",
      trackingId: pkg.trackingId || "N/A",
    }))

    console.log("[v0] Filtered packages:", filteredPackages)
    return NextResponse.json(filteredPackages)
  } catch (error: any) {
    console.error("[v0] Error fetching packages:", error)
    return NextResponse.json(
      { error: "Network error: Unable to fetch packages", details: error.message },
      { status: 500 }
    )
  }
}


