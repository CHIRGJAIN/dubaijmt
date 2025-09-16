import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Shield, 
  Eye, 
  Lock, 
  UserCheck, 
  Database, 
  Globe,
  Mail,
  Phone
} from "lucide-react";
import { Link } from "react-router-dom";

const PrivacyPage = () => {
  const lastUpdated = "January 15, 2024";

  const sections = [
    {
      id: "information-collection",
      title: "Information We Collect",
      icon: Database,
      content: [
        {
          subtitle: "Personal Information",
          details: "We collect personal information that you provide directly to us, including your name, email address, phone number, passport details, driving license information, and payment details when you make a booking or inquiry."
        },
        {
          subtitle: "Booking Information",
          details: "When you book our services, we collect information about your rental preferences, travel dates, pickup and drop-off locations, and any special requirements or requests."
        },
        {
          subtitle: "Usage Information",
          details: "We automatically collect information about how you use our website and services, including your IP address, browser type, device information, pages visited, and time spent on our site."
        },
        {
          subtitle: "Location Information",
          details: "With your consent, we may collect location information to provide location-based services such as nearby pickup points and navigation assistance."
        }
      ]
    },
    {
      id: "information-use",
      title: "How We Use Your Information",
      icon: UserCheck,
      content: [
        {
          subtitle: "Service Provision",
          details: "We use your information to provide, maintain, and improve our car rental and tour services, process bookings, arrange pickups and deliveries, and communicate with you about your reservations."
        },
        {
          subtitle: "Customer Support",
          details: "Your information helps us respond to your inquiries, provide customer support, resolve disputes, and ensure your satisfaction with our services."
        },
        {
          subtitle: "Safety and Security",
          details: "We use your information to verify your identity, prevent fraud, ensure the safety of our vehicles and customers, and comply with legal requirements."
        },
        {
          subtitle: "Marketing Communications",
          details: "With your consent, we may use your information to send you promotional materials, special offers, and updates about our services. You can opt out at any time."
        }
      ]
    },
    {
      id: "information-sharing",
      title: "Information Sharing",
      icon: Globe,
      content: [
        {
          subtitle: "Service Providers",
          details: "We may share your information with trusted third-party service providers who assist us in operating our business, such as payment processors, insurance companies, and maintenance providers."
        },
        {
          subtitle: "Legal Requirements",
          details: "We may disclose your information when required by law, court order, or government regulation, or when we believe disclosure is necessary to protect our rights or the safety of others."
        },
        {
          subtitle: "Business Transfers",
          details: "In the event of a merger, acquisition, or sale of assets, your information may be transferred to the new entity, subject to the same privacy protections."
        },
        {
          subtitle: "Consent-Based Sharing",
          details: "We will not share your personal information with third parties for their marketing purposes without your explicit consent."
        }
      ]
    },
    {
      id: "data-security",
      title: "Data Security",
      icon: Lock,
      content: [
        {
          subtitle: "Security Measures",
          details: "We implement industry-standard security measures to protect your personal information, including encryption, secure servers, and access controls."
        },
        {
          subtitle: "Payment Security",
          details: "All payment transactions are processed through secure, PCI-compliant payment gateways. We do not store your complete credit card information on our servers."
        },
        {
          subtitle: "Data Retention",
          details: "We retain your personal information only as long as necessary to provide our services and comply with legal obligations. Inactive accounts may be deleted after a reasonable period."
        },
        {
          subtitle: "Breach Notification",
          details: "In the unlikely event of a data breach, we will notify affected users and relevant authorities as required by applicable laws."
        }
      ]
    },
    {
      id: "your-rights",
      title: "Your Privacy Rights",
      icon: Eye,
      content: [
        {
          subtitle: "Access and Correction",
          details: "You have the right to access, update, or correct your personal information. You can do this through your account settings or by contacting us directly."
        },
        {
          subtitle: "Data Portability",
          details: "You have the right to request a copy of your personal information in a structured, machine-readable format."
        },
        {
          subtitle: "Deletion Rights",
          details: "You can request the deletion of your personal information, subject to certain legal and business requirements."
        },
        {
          subtitle: "Marketing Opt-Out",
          details: "You can opt out of marketing communications at any time by clicking the unsubscribe link in our emails or contacting us directly."
        }
      ]
    },
    {
      id: "cookies",
      title: "Cookies and Tracking",
      icon: Shield,
      content: [
        {
          subtitle: "Cookie Usage",
          details: "We use cookies and similar technologies to enhance your browsing experience, remember your preferences, and analyze website traffic."
        },
        {
          subtitle: "Cookie Types",
          details: "We use essential cookies for website functionality, performance cookies to improve our services, and marketing cookies to provide relevant advertisements."
        },
        {
          subtitle: "Cookie Control",
          details: "You can control cookie settings through your browser preferences. However, disabling certain cookies may affect website functionality."
        },
        {
          subtitle: "Third-Party Cookies",
          details: "We may use third-party services like Google Analytics that place cookies on your device. These are governed by their respective privacy policies."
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
              Legal Information
            </Badge>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 hero-text-shadow">
              Privacy
              <br />
              <span className="text-gold">Policy</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Your privacy is important to us. Learn how we collect, use, and protect your information.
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
              <Badge variant="outline">Version 2.1</Badge>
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
                  <Shield className="h-6 w-6 text-gold" />
                  Our Commitment to Your Privacy
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none">
                <p>
                  At JMT Dubai Car Rentals & Tours, we are committed to protecting your privacy and ensuring 
                  the security of your personal information. This Privacy Policy explains how we collect, use, 
                  disclose, and safeguard your information when you use our services, visit our website, or 
                  interact with us in any way.
                </p>
                <p>
                  By using our services, you consent to the collection and use of your information as described 
                  in this policy. We encourage you to read this policy carefully and contact us if you have 
                  any questions or concerns.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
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

      {/* International Transfers */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Globe className="h-6 w-6 text-gold" />
                  International Data Transfers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  As a company operating in the UAE, we may transfer your personal information to countries 
                  outside the UAE for processing and storage. When we do so, we ensure that appropriate 
                  safeguards are in place to protect your information in accordance with applicable data 
                  protection laws.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We work only with service providers who demonstrate adequate levels of data protection 
                  and have contractual obligations to protect your personal information.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Children's Privacy */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Children's Privacy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Our services are not intended for children under the age of 18. We do not knowingly 
                  collect personal information from children under 18. If you are a parent or guardian 
                  and believe that your child has provided us with personal information, please contact 
                  us immediately.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  If we become aware that we have collected personal information from a child under 18 
                  without parental consent, we will take steps to remove that information from our servers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Changes to Policy */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Changes to This Privacy Policy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time to reflect changes in our practices, 
                  technology, legal requirements, or other factors. When we make changes, we will update 
                  the "Last Updated" date at the top of this policy.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  For significant changes, we will provide additional notice through email or prominent 
                  notices on our website. We encourage you to review this policy periodically to stay 
                  informed about how we protect your information.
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
              Questions About Your Privacy?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              If you have any questions, concerns, or requests regarding this Privacy Policy or 
              our data practices, please don't hesitate to contact us.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 text-center">
                  <Mail className="h-8 w-8 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Email Us</h3>
                  <p className="opacity-90 mb-4">privacy@jmtdubai.com</p>
                  <p className="text-sm opacity-75">We respond within 24 hours</p>
                </CardContent>
              </Card>
              
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 text-center">
                  <Phone className="h-8 w-8 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Call Us</h3>
                  <p className="opacity-90 mb-4">+971 50 123 4567</p>
                  <p className="text-sm opacity-75">Available 24/7</p>
                </CardContent>
              </Card>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-gold hover:bg-gold-dark text-gold-foreground">
                  Contact Privacy Team
                </Button>
              </Link>
              <Link to="/terms">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  View Terms of Service
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPage;