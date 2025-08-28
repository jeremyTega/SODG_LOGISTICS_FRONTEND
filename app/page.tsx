import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Globe, Truck, Plane, Ship, Clock, Shield, Package, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import ServicesCarousel from "@/components/ServiceCarousel"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Background Images */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 hero-bg-1">
            <img
              src="/commercial-airplane-cargo-loading-at-airport.png"
              alt="Air freight logistics"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
          <div className="absolute inset-0 hero-bg-2">
            <img
              src="/cargo-ship-at-port-with-containers.png"
              alt="Ocean freight logistics"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
          <div className="absolute inset-0 hero-bg-3">
            <img
              src="/delivery-truck-on-highway-with-packages.png"
              alt="Ground transport logistics"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <Badge variant="secondary" className="mb-4">
              Trusted Worldwide Since 2010
            </Badge>

            <div className="relative h-32 mb-6">
              <div className="absolute inset-0 hero-text-1">
                <h1 className="text-4xl md:text-6xl font-bold">
                  Global Logistics
                  <span className="block text-secondary">Made Simple</span>
                </h1>
              </div>
              <div className="absolute inset-0 hero-text-2">
                <h1 className="text-4xl md:text-6xl font-bold">
                  Worldwide Shipping
                  <span className="block text-secondary">Made Easy</span>
                </h1>
              </div>
              <div className="absolute inset-0 hero-text-3">
                <h1 className="text-4xl md:text-6xl font-bold">
                  Fast Delivery
                  <span className="block text-secondary">Anywhere</span>
                </h1>
              </div>
            </div>

            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              Ship anywhere in the world with confidence. SODG World Wide Logistics delivers your packages safely,
              quickly, and reliably to over 200 countries.
            </p>
            <div className="flex flex-col mx-auto gap-4 justify-center">
              <Link href="/track">
                <Button size="lg" variant="secondary" className="flex items-center space-x-2 text-lg px-8 py-4 mx-auto">
                  <Truck className="h-6 w-6" />
                  <span>Track Your Shipment</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Global Network</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From air to sea, road to rail - we move your world
            </p>
          </div>
        </div>

        <ServicesCarousel />

        <div className="relative">
          <div className="flex animate-scroll space-x-8">
            <div className="flex space-x-8 min-w-full">
             
              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/commercial-airplane-cargo-loading-at-airport.png"
                  alt="Air freight services"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Air Freight</h3>
                </div>
              </div>


              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/delivery-truck-on-highway-with-packages.png"
                  alt="Ground transportation"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Ground Transport</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/cargo-ship-at-port-with-containers.png"
                  alt="Ocean freight services"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Ocean Freight</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/delivery-person-holding-packages-smiling.png"
                  alt="Package delivery service"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Express Delivery</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/freight-train-carrying-cargo-containers.png"
                  alt="Rail freight services"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Rail Transport</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/delivery-van-in-urban-setting.png"
                  alt="Local delivery services"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Local Delivery</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/motorcycle-courier-delivering-packages-in-city.png"
                  alt="Fast courier services"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Courier Services</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/warehouse-workers-handling-packages-and-boxes.png"
                  alt="Warehouse and logistics"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Warehousing</h3>
                </div>
              </div>
            </div>

            {/* Duplicate for seamless loop */}
            <div className="flex space-x-8 min-w-full">
              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/commercial-airplane-cargo-loading-at-airport.png"
                  alt="Air freight services"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Air Freight</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/delivery-truck-on-highway-with-packages.png"
                  alt="Ground transportation"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Ground Transport</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/cargo-ship-at-port-with-containers.png"
                  alt="Ocean freight services"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Ocean Freight</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/delivery-person-holding-packages-smiling.png"
                  alt="Package delivery service"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Express Delivery</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/freight-train-carrying-cargo-containers.png"
                  alt="Rail freight services"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Rail Transport</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/delivery-van-in-urban-setting.png"
                  alt="Local delivery services"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Local Delivery</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/motorcycle-courier-delivering-packages-in-city.png"
                  alt="Fast courier services"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Courier Services</h3>
                </div>
              </div>

              <div className="relative w-64 h-40 sm:w-72 sm:h-48 md:w-80 md:h-60 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src="/warehouse-workers-handling-packages-and-boxes.png"
                  alt="Warehouse and logistics"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Warehousing</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive logistics solutions tailored to your shipping needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Plane className="h-8 w-8" />
                </div>
                <CardTitle>Air Freight</CardTitle>
                <CardDescription>Fast and secure air transportation for urgent deliveries worldwide</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Express delivery in 1-3 days</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Real-time tracking</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Temperature controlled options</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Ship className="h-8 w-8" />
                </div>
                <CardTitle>Ocean Freight</CardTitle>
                <CardDescription>Cost-effective sea transportation for large volume shipments</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Full container loads (FCL)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Less than container loads (LCL)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Port-to-port delivery</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Truck className="h-8 w-8" />
                </div>
                <CardTitle>Ground Transport</CardTitle>
                <CardDescription>Reliable land transportation across continents and regions</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Door-to-door delivery</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Cross-border expertise</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Flexible scheduling</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose SODG?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Over a decade of excellence in global logistics
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary text-primary-foreground p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">200+ Countries</h3>
              <p className="text-muted-foreground">Worldwide coverage with local expertise</p>
            </div>

            <div className="text-center">
              <div className="bg-primary text-primary-foreground p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-muted-foreground">Round-the-clock customer service</p>
            </div>

            <div className="text-center">
              <div className="bg-primary text-primary-foreground p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure & Insured</h3>
              <p className="text-muted-foreground">Full insurance coverage for peace of mind</p>
            </div>

            <div className="text-center">
              <div className="bg-primary text-primary-foreground p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-time Tracking</h3>
              <p className="text-muted-foreground">Monitor your shipment every step of the way</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">See Our Operations</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              How we handle your packages with care and precision
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
              <img
                src="/logistics-warehouse-operations-with-workers-sortin.png"
                alt="Warehouse operations"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-semibold text-lg">Warehouse Operations</h3>
                <p className="text-white/80 text-sm">We process thousands of packages daily with precision</p>
              </div>
            </div>

            <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
              <img
                src="/global-shipping-network-with-planes-trucks-and-shi.png"
                alt="Global network"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-semibold text-lg">Global Network</h3>
                <p className="text-white/80 text-sm">Our worldwide logistics network spans 200+ countries</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Ship Worldwide?</h2>
          <p className="text-xl mb-8 opacity-90">
            Get started with SODG World Wide Logistics today and experience the difference
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/track">
              <Button size="lg" variant="secondary" className="flex items-center space-x-2">
                <Truck className="h-5 w-5" />
                <span>Track Shipment</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-secondary-foreground text-secondary p-2 rounded-lg">
                  <Globe className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">SODG</h3>
                  <p className="text-sm opacity-80">World Wide Logistics</p>
                </div>
              </div>
              <p className="text-sm opacity-80">Your trusted partner for global shipping solutions since 2010.</p>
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
                  <Link href="/about" className="hover:opacity-100">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:opacity-100">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/track" className="hover:opacity-100">
                    Track Shipment
                  </Link>
                </li>
                <li>Careers</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>📧 info@sodglogistics.com</li>
                <li>📞 +1 (555) 123-4567</li>
                <li>🌐 Available 24/7</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-sm opacity-80">
            <p>&copy; 2024 SODG World Wide Logistics. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

