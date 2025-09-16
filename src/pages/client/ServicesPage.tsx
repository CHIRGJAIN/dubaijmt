import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Car, 
  MapPin, 
  Shield, 
  Clock, 
  Users, 
  Star,
  Plane,
  Camera,
  Headphones,
  Award,
  CheckCircle
} from "lucide-react";
import { Link } from "react-router-dom";

const ServicesPage = () => {
  const services = [
    {
      icon: Car,
      title: "Luxury Car Rental",
      description: "Premium fleet of luxury vehicles for your Dubai experience",
      features: [
        "Latest model luxury cars",
        "Comprehensive insurance",
        "24/7 roadside assistance",
        "Free delivery & pickup",
        "Professional maintenance"
      ],
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop",
      link: "/cars"
    },
    {
      icon: MapPin,
      title: "Guided Tours",
      description: "Expertly curated tours showcasing the best of Dubai",
      features: [
        "Professional tour guides",
        "Small group experiences",
        "Cultural insights",
        "Photo opportunities",
        "Flexible itineraries"
      ],
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop",
      link: "/tours"
    },
    {
      icon: Plane,
      title: "Airport Transfer",
      description: "Seamless airport pickup and drop-off services",
      features: [
        "Meet & greet service",
        "Flight monitoring",
        "Luxury vehicles",
        "Professional chauffeurs",
        "Competitive pricing"
      ],
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=400&fit=crop",
      link: "/contact"
    },
    {
      icon: Users,
      title: "Chauffeur Service",
      description: "Professional drivers for your comfort and convenience",
      features: [
        "Experienced chauffeurs",
        "Local knowledge",
        "Multilingual drivers",
        "Flexible scheduling",
        "Premium service"
      ],
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop",
      link: "/contact"
    },
    {
      icon: Camera,
      title: "Photography Tours",
      description: "Capture Dubai's beauty with professional photography guidance",
      features: [
        "Professional photographer guide",
        "Best photo locations",
        "Equipment recommendations",
        "Editing tips",
        "Digital photo package"
      ],
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      link: "/tours"
    },
    {
      icon: Star,
      title: "VIP Experiences",
      description: "Exclusive luxury experiences for discerning travelers",
      features: [
        "Private access",
        "Personalized service",
        "Luxury amenities",
        "Exclusive venues",
        "Concierge support"
      ],
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop",
      link: "/contact"
    }
  ];

  const whyChooseUs = [
    {
      icon: Shield,
      title: "Trusted & Secure",
      description: "Licensed and insured with comprehensive coverage for your peace of mind"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support and emergency assistance"
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized for excellence in luxury travel and customer service"
    },
    {
      icon: CheckCircle,
      title: "Quality Guaranteed",
      description: "Premium quality vehicles and services with satisfaction guarantee"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Choose Your Service",
      description: "Browse our premium car collection or select from our curated tour packages"
    },
    {
      step: "02",
      title: "Book Online",
      description: "Easy online booking with instant confirmation and flexible payment options"
    },
    {
      step: "03",
      title: "Enjoy Your Experience",
      description: "Relax and enjoy your luxury Dubai experience with our professional service"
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
              Premium Services
            </Badge>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 hero-text-shadow">
              Luxury Travel
              <br />
              <span className="text-gold">Services</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Experience Dubai in ultimate comfort with our comprehensive range of premium services
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive luxury travel solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover-lift shadow-card group">
                <div className="aspect-video relative">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <service.icon className="h-12 w-12 text-white" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-3 w-3 text-green-600 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link to={service.link}>
                    <Button className="w-full bg-primary hover:bg-primary-hover">
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold mb-4">Why Choose JMT Dubai</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The reasons why thousands of travelers trust us with their Dubai experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="text-center hover-lift shadow-card">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-gold" />
                  </div>
                  <h3 className="font-semibold text-lg mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Simple steps to book your perfect Dubai experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {process.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="w-20 h-20 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-primary">{step.step}</span>
                </div>
                <h3 className="font-semibold text-xl mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full">
                    <div className="w-full h-px bg-gradient-to-r from-gold to-transparent"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold mb-4">Service Areas</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We provide services across Dubai and the UAE
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Dubai Marina",
              "Downtown Dubai",
              "Dubai Mall",
              "Palm Jumeirah",
              "Dubai International Airport",
              "Al Maktoum Airport",
              "Business Bay",
              "Jumeirah Beach",
              "Dubai Creek",
              "Dubai Hills",
              "Arabian Ranches",
              "Dubai Sports City"
            ].map((area, index) => (
              <Card key={index} className="text-center hover-lift shadow-card">
                <CardContent className="p-4">
                  <MapPin className="h-6 w-6 text-gold mx-auto mb-2" />
                  <p className="font-medium">{area}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-playfair text-4xl font-bold mb-6">
            Ready to Experience Luxury?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Book your premium Dubai experience today and discover why we're the preferred choice for luxury travel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/cars">
              <Button size="lg" className="bg-gold hover:bg-gold-dark text-gold-foreground">
                Browse Cars
              </Button>
            </Link>
            <Link to="/tours">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                Explore Tours
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;