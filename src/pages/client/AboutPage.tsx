import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Award, 
  Users, 
  Car, 
  MapPin, 
  Shield, 
  Clock, 
  Star,
  CheckCircle
} from "lucide-react";

const AboutPage = () => {
  const stats = [
    { icon: Users, label: "Happy Customers", value: "5,000+" },
    { icon: Car, label: "Luxury Vehicles", value: "150+" },
    { icon: MapPin, label: "Tour Destinations", value: "25+" },
    { icon: Award, label: "Years Experience", value: "10+" },
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Safety",
      description: "All our vehicles are regularly maintained and insured for your peace of mind."
    },
    {
      icon: Star,
      title: "Premium Quality",
      description: "We offer only the finest luxury vehicles and exclusive tour experiences."
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Our dedicated team is available around the clock to assist you."
    },
    {
      icon: CheckCircle,
      title: "Guaranteed Service",
      description: "We guarantee exceptional service quality on every booking."
    }
  ];

  const team = [
    {
      name: "Ahmed Al-Mansouri",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      description: "10+ years in luxury hospitality"
    },
    {
      name: "Sarah Johnson",
      role: "Operations Director",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      description: "Expert in customer experience"
    },
    {
      name: "Mohammed Hassan",
      role: "Fleet Manager",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      description: "Luxury automotive specialist"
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
              About JMT Dubai
            </Badge>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 hero-text-shadow">
              Redefining Luxury
              <br />
              <span className="text-gold">Travel in Dubai</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              For over a decade, we've been Dubai's premier destination for luxury car rentals 
              and exclusive tour experiences, serving discerning travelers from around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-gold" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2014, JMT Dubai began with a simple vision: to provide unparalleled 
                  luxury transportation and tour experiences in one of the world's most spectacular cities.
                </p>
                <p>
                  What started as a small fleet of premium vehicles has grown into Dubai's most 
                  trusted luxury car rental and tour company, serving thousands of satisfied 
                  customers from around the globe.
                </p>
                <p>
                  Today, we pride ourselves on maintaining the highest standards of service, 
                  offering an exclusive fleet of luxury vehicles and carefully curated tour 
                  experiences that showcase the very best of Dubai.
                </p>
              </div>
              <Button className="mt-8 bg-gold hover:bg-gold-dark text-gold-foreground">
                Learn More About Our Services
              </Button>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop" 
                alt="Dubai skyline"
                className="rounded-2xl shadow-elegant w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-card">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Excellence Award</div>
                    <div className="text-sm text-muted-foreground">Dubai Tourism 2023</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover-lift shadow-card">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-gold" />
                  </div>
                  <h3 className="font-semibold text-lg mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The passionate professionals behind your luxury experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover-lift shadow-card">
                <CardContent className="p-6">
                  <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-gold font-medium mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.description}</p>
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
            Ready to Experience Dubai in Luxury?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have chosen JMT Dubai for their 
            luxury travel needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-gold-foreground">
              Book a Car
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Explore Tours
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;