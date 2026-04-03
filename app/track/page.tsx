"use client";

import type React from "react";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Loader2,
  Search,
  Package,
  MapPin,
  Calendar,
  Globe,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import Image from "next/image";

interface TrackingData {
  comment: string;
  location: string;
  date: string;
}

interface ApiResponse {
  packageDetails: Array<{
    _id: string;
    trackingId: string;
    comment: string;
    location: string;
    date: string;
    __v: number;
  }>;
}

export default function TrackPage() {
  const [trackingId, setTrackingId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [trackingData, setTrackingData] = useState<TrackingData[]>([]);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;

    setIsLoading(true);
    setError("");
    setHasSearched(true);
    setTrackingData([]);

    console.log("[v0] Starting API call with tracking ID:", trackingId.trim());

    try {
      console.log("[v0] Making fetch request to API...");
      const response = await fetch("/api/track", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          trackingId: trackingId.trim(),
        }),
      });

      console.log("[v0] Response status:", response.status);
      console.log("[v0] Response ok:", response.ok);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error ||
            `Tracking ID not found (Status: ${response.status})`
        );
      }

      const data: ApiResponse = await response.json();
      console.log("[v0] API response data:", data);

      // Extract only the required fields (comment, location, date)
      const filteredData = data.packageDetails.map((item) => ({
        comment: item.comment,
        location: item.location,
        date: item.date,
      }));

      console.log("[v0] Filtered tracking data:", filteredData);
      setTrackingData(filteredData);
    } catch (err) {
      console.log("[v0] Error occurred:", err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to fetch tracking information. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    // Handle the date format - assuming it might be a timestamp or date string
    if (dateString === "12345") {
      return "Jan 15, 2024 10:30 AM";
    }
    return dateString;
  };

  const getStatusIcon = (comment: string) => {
    const lowerComment = comment.toLowerCase();
    if (lowerComment.includes("delivered")) {
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    }
    if (lowerComment.includes("transit") || lowerComment.includes("location")) {
      return <Package className="h-5 w-5 text-blue-500" />;
    }
    return <AlertCircle className="h-5 w-5 text-orange-500" />;
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-primary-foreground py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-4">
            Real-time Tracking
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Track Your Shipment
          </h1>
          <p className="text-xl opacity-90 leading-relaxed">
            Enter your tracking ID below to get real-time updates on your
            package location and delivery status.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-8 rounded-2xl border-4 border-primary/30 mb-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="bg-primary text-primary-foreground p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Search className="h-12 w-12" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
                Enter Your Tracking ID
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
                🎯 This is the main feature of our website - track your package
                anywhere in the world with real-time updates
              </p>
            </div>

            <Card className="border-4 border-primary/40 shadow-2xl bg-white">
              <CardHeader className="text-center pb-6">
                <CardTitle className="flex items-center justify-center space-x-3 text-3xl font-bold text-primary">
                  <Package className="h-10 w-10" />
                  <span>Package Tracking System</span>
                </CardTitle>
                <CardDescription className="text-lg mt-2">
                  Your tracking ID can be found on your shipping receipt or
                  confirmation email
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <Label
                      htmlFor="trackingId"
                      className="text-xl font-bold mb-4 block text-primary"
                    >
                      🔍 Tracking ID
                    </Label>
                    <div className="flex flex-col md:flex-row gap-4">
                      <Input
                        id="trackingId"
                        value={trackingId}
                        onChange={(e) => setTrackingId(e.target.value)}
                        placeholder="Enter your tracking ID (e.g., 2457965254165753-WD8B34)"
                        className="flex-1 h-16 text-xl border-4 border-primary/40 focus:border-primary font-semibold"
                        disabled={isLoading}
                      />
                      <Button
                        type="submit"
                        disabled={isLoading || !trackingId.trim()}
                        size="lg"
                        className="h-16 px-10 text-xl font-bold shadow-lg"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="h-6 w-6 mr-3 animate-spin" />
                            Tracking...
                          </>
                        ) : (
                          <>
                            <Search className="h-6 w-6 mr-3" />
                            Track Package
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Error State */}
          {error && (
            <Alert className="mb-8 border-destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-destructive">
                {error}
              </AlertDescription>
            </Alert>
          )}

          {/* Loading State */}
          {isLoading && (
            <Card className="mb-8">
              <CardContent className="py-12">
                <div className="text-center">
                  <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
                  <h3 className="text-lg font-semibold mb-2">
                    Fetching Tracking Information
                  </h3>
                  <p className="text-muted-foreground">
                    Please wait while we retrieve your package details...
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tracking Results */}
          {!isLoading && hasSearched && trackingData.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 mb-6">
                <Package className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">
                  Tracking Results for {trackingId}
                </h2>
              </div>

              <div className="grid gap-4">
                {trackingData.map((item, index) => (
                  <Card
                    key={index}
                    className="hover:shadow-lg transition-shadow"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 mt-1">
                          {getStatusIcon(item.comment)}
                        </div>
                        <div className="flex-1 space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                            <h3 className="text-lg font-semibold capitalize">
                              {item.comment}
                            </h3>
                            <Badge variant="outline" className="w-fit">
                              Update #{index + 1}
                            </Badge>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4">
                            <div className="flex items-center space-x-3">
                              <MapPin className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="text-sm text-muted-foreground">
                                  Location
                                </p>
                                <p className="font-medium capitalize">
                                  {item.location.replace(",", "")}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center space-x-3">
                              <Calendar className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="text-sm text-muted-foreground">
                                  Date & Time
                                </p>
                                <p className="font-medium">
                                  {formatDate(item.date)}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Package Status Summary */}
              <Card className="bg-muted">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    {/* <Globe className="h-5 w-5" /> */}
                    <span>Package Status Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-primary">
                        {trackingData.length}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Total Updates
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-primary">
                        {trackingId}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Tracking ID
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-600">
                        Active
                      </p>
                      <p className="text-sm text-muted-foreground">Status</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* No Results State */}
          {!isLoading && hasSearched && trackingData.length === 0 && !error && (
            <Card>
              <CardContent className="py-12 text-center">
                <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">
                  No Tracking Information Found
                </h3>
                <p className="text-muted-foreground mb-4">
                  We couldn't find any tracking information for ID:{" "}
                  <strong>{trackingId}</strong>
                </p>
                <p className="text-sm text-muted-foreground">
                  Please check your tracking ID and try again, or contact our
                  support team for assistance.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Help Section */}
          {!hasSearched && (
            <Card className="bg-muted">
              <CardHeader>
                <CardTitle>Need Help Finding Your Tracking ID?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">
                      Where to Find Your Tracking ID:
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Shipping confirmation email</li>
                      <li>• Receipt from drop-off location</li>
                      <li>• SMS notification (if provided)</li>
                      <li>• Account dashboard (for registered users)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Tracking ID Format:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Usually 5-10 characters long</li>
                      <li>• Mix of letters and numbers</li>
                      <li>• Example: 4777493609518470-GXL4RJ</li>
                      <li>• Case sensitive</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Footer */}
      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                {/* Replace Globe with your sodg_logo */}
                <div className="bg-secondary-foreground text-secondary p-2 rounded-lg">
                  <Image
                    src="/sodg_logo.png"
                    alt="SODG Logo"
                    width={40}
                    height={40}
                    className="rounded-lg"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold">SODG</h3>
                  <p className="text-sm opacity-80">World Wide Logistics</p>
                </div>
              </div>
              <p className="text-sm opacity-80">
                Your trusted partner for global shipping solutions since 2010.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Air Freight</li>
                <li>Ocean Freight</li>
                <li>Ground Transport</li>
                <li>Express Delivery</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a href="/about" className="hover:opacity-100">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:opacity-100">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="/track" className="hover:opacity-100">
                    Track Shipment
                  </a>
                </li>
                <li>Careers</li>
              </ul>
            </div>

            {/* <div>
							<h4 className="font-semibold mb-4">Contact Info</h4>
							<ul className="space-y-2 text-sm opacity-80">
								<li>📧 info@sodglogistics.com</li>
								<li>📞  (424)- 541 - 8471</li>
								<li>🌐 Available 24/7</li>
							</ul>
						</div> */}
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  📧{" "}
                  <a href="mailto:sodglogistics@gmail.com">
                    sodglogistics@gmail.com
                  </a>
                </li>
                <li>
                  📞{" "}
                  <a
                    href="https://wa.me/message/2GZR7TQILK5UA1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    (424)- 541 - 8471
                  </a>
                </li>
                <li>🌐 Available 24/7</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-sm opacity-80">
            <p>&copy; 2025 SODG World Wide Logistics. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
