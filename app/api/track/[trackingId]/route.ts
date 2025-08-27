import { type NextRequest, NextResponse } from "next/server"

// Mock data for demonstration - replace with actual API call
const mockTrackingData = {
  LA127N: {
    packageDetails: [
      {
        _id: "68acc1d81249ae96eb136968",
        trackingId: "LA127N",
        comment: "Package picked up",
        location: "New York, USA",
        date: "12345",
        __v: 0,
      },
      {
        _id: "68acc1dc1249ae96eb13696b",
        trackingId: "LA127N",
        comment: "In transit to sorting facility",
        location: "Philadelphia, USA",
        date: "12346",
        __v: 0,
      },
      {
        _id: "68acc1dd1249ae96eb13696c",
        trackingId: "LA127N",
        comment: "Arrived at international hub",
        location: "London, UK",
        date: "12347",
        __v: 0,
      },
      {
        _id: "68acc1de1249ae96eb13696d",
        trackingId: "LA127N",
        comment: "Out for delivery",
        location: "Manchester, UK",
        date: "12348",
        __v: 0,
      },
    ],
  },
  XY789Z: {
    packageDetails: [
      {
        _id: "68acc1df1249ae96eb13696e",
        trackingId: "XY789Z",
        comment: "Package received at warehouse",
        location: "Los Angeles, USA",
        date: "12350",
        __v: 0,
      },
      {
        _id: "68acc1e01249ae96eb13696f",
        trackingId: "XY789Z",
        comment: "Processing for shipment",
        location: "Los Angeles, USA",
        date: "12351",
        __v: 0,
      },
    ],
  },
}

export async function GET(request: NextRequest, { params }: { params: { trackingId: string } }) {
  const trackingId = params.trackingId

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // Check if tracking ID exists in mock data
  if (trackingId in mockTrackingData) {
    return NextResponse.json(mockTrackingData[trackingId as keyof typeof mockTrackingData])
  }

  // Return 404 if tracking ID not found
  return NextResponse.json({ error: "Tracking ID not found" }, { status: 404 })
}
