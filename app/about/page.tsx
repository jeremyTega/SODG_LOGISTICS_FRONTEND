import { Navigation } from "@/components/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  Users,
  Award,
  Target,
  Heart,
  Shield,
  Truck,
  Building,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-primary-foreground py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-4">
            Established 2010
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About SODG World Wide Logistics
          </h1>
          <p className="text-xl opacity-90 leading-relaxed">
            For over a decade, we've been connecting businesses and individuals
            across the globe with reliable, secure, and efficient logistics
            solutions. Our commitment to excellence has made us a trusted
            partner in international shipping.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                To provide world-class logistics services that connect people
                and businesses globally, ensuring every shipment reaches its
                destination safely, on time, and with complete transparency.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe that reliable logistics is the backbone of global
                commerce, and we're committed to making international shipping
                accessible, affordable, and stress-free for everyone.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <Card className="text-center">
                <CardHeader>
                  <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit mx-auto">
                    <Globe className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-2xl">200+</CardTitle>
                  <CardDescription>Countries Served</CardDescription>
                </CardHeader>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit mx-auto">
                    <Truck className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-2xl">1M+</CardTitle>
                  <CardDescription>Shipments Delivered</CardDescription>
                </CardHeader>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit mx-auto">
                    <Users className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-2xl">50K+</CardTitle>
                  <CardDescription>Happy Customers</CardDescription>
                </CardHeader>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit mx-auto">
                    <Award className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-2xl">99.8%</CardTitle>
                  <CardDescription>On-Time Delivery</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Shield className="h-8 w-8" />
                </div>
                <CardTitle>Reliability</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We understand that your shipments are important to you. That's
                  why we've built our entire operation around dependable,
                  consistent service you can count on.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Heart className="h-8 w-8" />
                </div>
                <CardTitle>Customer First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Every decision we make starts with our customers. We listen,
                  adapt, and continuously improve our services based on your
                  needs and feedback.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Target className="h-8 w-8" />
                </div>
                <CardTitle>Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We're never satisfied with "good enough." Our team strives for
                  excellence in every aspect of our service, from packaging to
                  delivery.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Globe className="h-8 w-8" />
                </div>
                <CardTitle>Global Reach</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  With partners and networks spanning the globe, we bring the
                  world closer together through seamless international
                  logistics.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Users className="h-8 w-8" />
                </div>
                <CardTitle>Transparency</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  No hidden fees, no surprises. We believe in clear
                  communication and transparent pricing so you always know what
                  to expect.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-fit">
                  <Building className="h-8 w-8" />
                </div>
                <CardTitle>Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We continuously invest in technology and processes to make
                  shipping faster, safer, and more convenient for our customers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Story</h2>
            <p className="text-xl text-muted-foreground">
              From humble beginnings to global logistics leader
            </p>
          </div>

          <div className="space-y-12">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/3">
                <Badge variant="outline" className="mb-2">
                  2010
                </Badge>
                <h3 className="text-2xl font-semibold mb-2">The Beginning</h3>
              </div>
              <div className="md:w-2/3">
                <p className="text-muted-foreground leading-relaxed">
                  SODG World Wide Logistics was founded with a simple vision: to
                  make international shipping accessible to businesses of all
                  sizes. Starting with just a small team and a handful of
                  routes, we focused on building trust through reliable service.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/3">
                <Badge variant="outline" className="mb-2">
                  2015
                </Badge>
                <h3 className="text-2xl font-semibold mb-2">
                  Global Expansion
                </h3>
              </div>
              <div className="md:w-2/3">
                <p className="text-muted-foreground leading-relaxed">
                  By 2015, we had expanded our network to cover over 100
                  countries. Our investment in technology and partnerships
                  allowed us to offer real-time tracking and faster delivery
                  times across all major shipping routes.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/3">
                <Badge variant="outline" className="mb-2">
                  2020
                </Badge>
                <h3 className="text-2xl font-semibold mb-2">
                  Digital Innovation
                </h3>
              </div>
              <div className="md:w-2/3">
                <p className="text-muted-foreground leading-relaxed">
                  The global pandemic accelerated our digital transformation. We
                  launched our comprehensive online platform, making it easier
                  than ever for customers to book, track, and manage their
                  shipments from anywhere in the world.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/3">
                <Badge variant="outline" className="mb-2">
                  Today
                </Badge>
                <h3 className="text-2xl font-semibold mb-2">
                  Leading the Future
                </h3>
              </div>
              <div className="md:w-2/3">
                <p className="text-muted-foreground leading-relaxed">
                  Today, SODG serves over 200 countries with a team of logistics
                  experts, cutting-edge technology, and an unwavering commitment
                  to customer satisfaction. We're not just moving packages –
                  we're connecting the world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Experience the SODG Difference?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied customers who trust us with their most
            important shipments
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition-colors"
            >
              Get Started Today
            </a>
            <a
              href="/track"
              className="inline-flex items-center justify-center px-6 py-3 border border-primary-foreground text-primary-foreground rounded-lg font-medium hover:bg-primary-foreground hover:text-primary transition-colors"
            >
              Track Your Shipment
            </a>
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
                  {/* <Globe className="h-6 w-6" /> */}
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
