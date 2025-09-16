import { useState } from "react";
import { Search, Calendar, MapPin, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

// Import generated images
import dubaiHero from "@/assets/dubai-hero.jpg";
import lamborghiniHuracan from "@/assets/lamborghini-huracan.jpg";
import rollsRoyceGhost from "@/assets/rolls-royce-ghost.jpg";
import bmwX7 from "@/assets/bmw-x7.jpg";
import desertSafari from "@/assets/desert-safari.jpg";
import burjKhalifaTour from "@/assets/burj-khalifa-tour.jpg";

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const featuredCars = [
    {
      id: 1,
      name: "Lamborghini Huracán",
      image: lamborghiniHuracan,
      price: 1500,
      rating: 4.9,
      category: "Luxury"
    },
    {
      id: 2,
      name: "Rolls Royce Ghost",
      image: rollsRoyceGhost,
      price: 2200,
      rating: 5.0,
      category: "Ultra Luxury"
    },
    {
      id: 3,
      name: "BMW X7",
      image: bmwX7,
      price: 800,
      rating: 4.8,
      category: "SUV"
    }
  ];

  const featuredTours = [
    {
      id: 1,
      name: "Dubai Desert Safari",
      image: desertSafari,
      price: 150,
      duration: "6 hours",
      rating: 4.7
    },
    {
      id: 2,
      name: "Burj Khalifa & Dubai Mall",
      image: burjKhalifaTour,
      price: 200,
      duration: "4 hours",
      rating: 4.9
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header 
        className="bg-gradient-hero text-white relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.4)), url(${dubaiHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-gold rounded-lg flex items-center justify-center">
              <span className="text-primary font-bold">JMT</span>
            </div>
            <div>
              <h1 className="font-playfair font-bold text-xl">JMT Dubai</h1>
              <p className="text-xs opacity-90">Car Rentals & Tours</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/cars" className="hover:text-gold transition-colors">Cars</Link>
            <Link to="/tours" className="hover:text-gold transition-colors">Tours</Link>
            <Link to="/services" className="hover:text-gold transition-colors">Services</Link>
            <Link to="/about" className="hover:text-gold transition-colors">About</Link>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Contact
            </Button>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6 hero-text-shadow">
            Experience Dubai
            <br />
            <span className="text-gold">In Luxury</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto">
            Premium car rentals and exclusive tours in the heart of the UAE
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 h-5 w-5" />
                <Input
                  placeholder="Search cars or tours..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
              </div>
              <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-semibold px-8">
                Search <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Cars Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold mb-4">Featured Luxury Cars</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose from our premium collection of luxury vehicles
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <Card key={car.id} className="overflow-hidden hover-lift shadow-card">
                <div className="aspect-video relative">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-gold text-gold-foreground">
                    {car.category}
                  </Badge>
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                    <Star className="h-3 w-3 fill-gold text-gold" />
                    <span className="text-white text-xs">{car.rating}</span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-semibold mb-2">{car.name}</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-gold">AED {car.price}</span>
                      <span className="text-muted-foreground ml-1">/day</span>
                    </div>
                    <Link to={`/cars/${car.id}`}>
                      <Button size="sm" className="bg-primary hover:bg-primary-hover">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/cars">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                View All Cars <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold mb-4">Exclusive Dubai Tours</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover Dubai with our curated tour packages
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredTours.map((tour) => (
              <Card key={tour.id} className="overflow-hidden hover-lift shadow-card">
                <div className="aspect-video relative">
                  <img 
                    src={tour.image} 
                    alt={tour.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-white text-sm">{tour.duration}</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                    <Star className="h-3 w-3 fill-gold text-gold" />
                    <span className="text-white text-xs">{tour.rating}</span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-semibold mb-4">{tour.name}</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-gold">AED {tour.price}</span>
                      <span className="text-muted-foreground ml-1">/person</span>
                    </div>
                    <Button size="sm" className="bg-primary hover:bg-primary-hover">
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/tours">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                View All Tours <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-gold rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold">JMT</span>
              </div>
              <div>
                <h3 className="font-playfair font-bold text-xl">JMT Dubai</h3>
                <p className="text-sm opacity-80">Car Rentals & Tours</p>
              </div>
            </div>
            <p className="opacity-80 mb-4">
              Experience the best of Dubai with our premium services
            </p>
            <p className="text-sm opacity-60">
              © 2024 JMT Dubai Car Rentals & Tours. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;