import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  FileText, 
  Car, 
  CreditCard, 
  Shield, 
  AlertTriangle, 
  Scale,
  Mail,
  Phone
} from "lucide-react";
import { Link } from "react-router-dom";

const TermsPage = () => {
  const lastUpdated = "January 15, 2024";

  const sections = [
    {
      id: "acceptance",
      title: "Acceptance of Terms",
      icon: FileText,
      content: [
        {
          subtitle: "Agreement to Terms",
          details: "By accessing and using JMT Dubai Car Rentals & Tours services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service."
        },
        {
          subtitle: "Modifications",
          details: "We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on our website. Your continued use of our services after any changes constitutes acceptance of the new terms."
        },
        {
          subtitle: "Eligibility",
          details: "You must be at least 21 years old and possess a valid driving license to use our car rental services. For certain luxury vehicles, the minimum age may be 25 years. You must provide accurate and complete information when making bookings."
        }
      ]
    },
    {
      id: "rental-terms",
      title: "Car Rental Terms",
      icon: Car,
      content: [
        {
          subtitle: "Rental Requirements",
          details: "Valid international driving license or UAE driving license, original passport with UAE entry stamp, and credit card in the driver's name are required. Additional drivers must be added to the rental agreement and meet the same requirements."
        },
        {
          subtitle: "Vehicle Use",
          details: "Vehicles must be used in accordance with UAE traffic laws and regulations. Off-road driving, racing, or any illegal activities are strictly prohibited. Smoking is not permitted in any of our vehicles."
        },
        {
          subtitle: "Fuel Policy",
          details: "Vehicles are provided with a full tank of fuel and must be returned with a full tank. Failure to return with a full tank will result in refueling charges at current market rates plus a service fee."
        },
        {
          subtitle: "Mileage",
          details: "Most rentals include unlimited mileage within the UAE. Certain specialty vehicles may have daily mileage restrictions, which will be clearly stated in your rental agreement."
        }
      ]
    },
    {
      id: "payment-terms",
      title: "Payment and Pricing",
      icon: CreditCard,
      content: [
        {
          subtitle: "Payment Methods",
          details: "We accept major credit cards, cash payments, and bank transfers. Payment can be made at the time of booking or upon vehicle delivery. A valid credit card is required for security deposit purposes."
        },
        {
          subtitle: "Security Deposit",
          details: "A security deposit is required for all rentals and will be temporarily blocked on your credit card. The amount varies by vehicle category. The deposit is released within 7-10 business days after the vehicle is returned in good condition."
        },
        {
          subtitle: "Pricing",
          details: "All prices are quoted in UAE Dirhams (AED) and include basic insurance coverage. Additional services, insurance upgrades, and optional equipment are available at extra cost."
        },
        {
          subtitle: "Late Fees",
          details: "Late return of vehicles will incur additional charges. Grace periods may apply, but charges will be calculated on an hourly or daily basis as specified in your rental agreement."
        }
      ]
    },
    {
      id: "insurance-liability",
      title: "Insurance and Liability",
      icon: Shield,
      content: [
        {
          subtitle: "Insurance Coverage",
          details: "All vehicles include comprehensive insurance covering third-party liability, collision damage, and theft protection. Coverage details and limitations are specified in your rental agreement."
        },
        {
          subtitle: "Excess and Deductibles",
          details: "Standard insurance includes an excess amount that you are responsible for in case of damage or theft. Excess reduction options are available for an additional fee."
        },
        {
          subtitle: "Excluded Coverage",
          details: "Insurance does not cover damage due to negligence, violation of traffic laws, off-road driving, or damage to tires, wheels, and undercarriage. Personal belongings are not covered."
        },
        {
          subtitle: "Accident Procedures",
          details: "In case of an accident, immediately contact the police (999) and our emergency hotline. Do not admit fault or move the vehicle unless instructed by authorities. Failure to follow proper procedures may void insurance coverage."
        }
      ]
    },
    {
      id: "cancellation-refund",
      title: "Cancellation and Refund Policy",
      icon: AlertTriangle,
      content: [
        {
          subtitle: "Cancellation Policy",
          details: "Bookings can be cancelled up to 24 hours before the scheduled pickup time for a full refund. Cancellations within 24 hours may incur charges as specified in your booking confirmation."
        },
        {
          subtitle: "Modification Policy",
          details: "Booking modifications are subject to availability and may incur additional charges. Changes to vehicle category, rental period, or pickup location must be confirmed in writing."
        },
        {
          subtitle: "No-Show Policy",
          details: "Failure to collect the vehicle within 2 hours of the scheduled pickup time without prior notice will be considered a no-show and may result in cancellation of the booking with applicable charges."
        },
        {
          subtitle: "Refund Processing",
          details: "Approved refunds will be processed within 7-14 business days to the original payment method. Processing times may vary depending on your bank or credit card company."
        }
      ]
    },
    {
      id: "prohibited-uses",
      title: "Prohibited Uses",
      icon: Scale,
      content: [
        {
          subtitle: "Illegal Activities",
          details: "Vehicles may not be used for any illegal purposes, including but not limited to drug trafficking, smuggling, or any criminal activities. Violation will result in immediate termination of the rental agreement."
        },
        {
          subtitle: "Commercial Use",
          details: "Unless specifically agreed upon, vehicles are for personal use only. Commercial use, including ride-sharing, delivery services, or taxi operations, is prohibited without prior written consent."
        },
        {
          subtitle: "Subletting",
          details: "The renter may not sublet, assign, or transfer the rental agreement to any third party. Only authorized drivers listed in the rental agreement are permitted to operate the vehicle."
        },
        {
          subtitle: "Misuse",
          details: "Vehicles must not be used for racing, testing, teaching driving, pushing or towing other vehicles, or any purpose that could damage the vehicle or void insurance coverage."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-gold/20 text-gold border-gold/30">
              Legal Agreement
            </Badge>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 hero-text-shadow">
              Terms of
              <br />
              <span className="text-gold">Service</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Please read these terms carefully before using our services
            </p>
          </div>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Last updated: <span className="font-medium">{lastUpdated}</span>
                </p>
              </div>
              <Badge variant="outline">Version 3.2</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <FileText className="h-6 w-6 text-gold" />
                  Terms and Conditions
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none">
                <p>
                  Welcome to JMT Dubai Car Rentals & Tours. These Terms of Service ("Terms") govern your 
                  use of our car rental and tour services, website, and mobile applications. By using our 
                  services, you agree to comply with and be bound by these terms.
                </p>
                <p>
                  These terms constitute a legally binding agreement between you and JMT Dubai Car Rentals & Tours. 
                  Please read them carefully and contact us if you have any questions before using our services.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {sections.map((section, index) => (
              <Card key={section.id} className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
                      <section.icon className="h-5 w-5 text-gold" />
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      <h4 className="font-semibold text-lg mb-3">{item.subtitle}</h4>
                      <p className="text-muted-foreground leading-relaxed">{item.details}</p>
                      {itemIndex < section.content.length - 1 && <Separator className="mt-6" />}
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Terms */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Limitation of Liability</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  JMT Dubai Car Rentals & Tours shall not be liable for any indirect, incidental, special, 
                  consequential, or punitive damages, including but not limited to loss of profits, data, 
                  use, goodwill, or other intangible losses resulting from your use of our services.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our total liability to you for any damages arising from or related to these terms or 
                  your use of our services shall not exceed the amount you paid for the specific service 
                  giving rise to the claim.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Governing Law</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of the 
                  United Arab Emirates. Any disputes arising from these terms or your use of our services 
                  shall be subject to the exclusive jurisdiction of the courts of Dubai, UAE.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  If any provision of these Terms is found to be unenforceable or invalid, that provision 
                  shall be limited or eliminated to the minimum extent necessary so that these Terms shall 
                  otherwise remain in full force and effect.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Force Majeure</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  We shall not be liable for any failure or delay in performance under these Terms which 
                  is due to fire, flood, earthquake, elements of nature, acts of God, acts of war, terrorism, 
                  riots, civil disorders, rebellions, or other similar causes beyond our reasonable control.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  In such events, we will make reasonable efforts to minimize the impact and will resume 
                  performance as soon as reasonably possible after the cause of delay has been removed.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-playfair text-4xl font-bold mb-6">
              Questions About These Terms?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              If you have any questions about these Terms of Service or need clarification 
              on any provision, please contact our legal team.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 text-center">
                  <Mail className="h-8 w-8 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Email Legal Team</h3>
                  <p className="opacity-90 mb-4">legal@jmtdubai.com</p>
                  <p className="text-sm opacity-75">Response within 48 hours</p>
                </CardContent>
              </Card>
              
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 text-center">
                  <Phone className="h-8 w-8 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Call Us</h3>
                  <p className="opacity-90 mb-4">+971 50 123 4567</p>
                  <p className="text-sm opacity-75">Business hours: 9 AM - 9 PM</p>
                </CardContent>
              </Card>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-gold hover:bg-gold-dark text-gold-foreground">
                  Contact Legal Team
                </Button>
              </Link>
              <Link to="/privacy">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  View Privacy Policy
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;