import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, Star, Fuel, Users, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const CarsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const cars = [
    {
      id: 1,
      name: "Lamborghini Huracán",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop",
      price: 1500,
      originalPrice: 1800,
      rating: 4.9,
      reviews: 127,
      category: "Luxury",
      specs: {
        fuel: "Petrol",
        seats: 2,
        transmission: "Automatic"
      },
      features: ["GPS Navigation", "Bluetooth", "Premium Sound", "Leather Seats"],
      available: true
    },
    {
      id: 2,
      name: "Rolls Royce Ghost",
      image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&h=400&fit=crop",
      price: 2200,
      originalPrice: 2500,
      rating: 5.0,
      reviews: 89,
      category: "Ultra Luxury",
      specs: {
        fuel: "Petrol",
        seats: 4,
        transmission: "Automatic"
      },
      features: ["Chauffeur Available", "Premium Interior", "Massage Seats", "Champagne Service"],
      available: true
    },
    {
      id: 3,
      name: "BMW X7",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop",
      price: 800,
      originalPrice: 950,
      rating: 4.8,
      reviews: 203,
      category: "SUV",
      specs: {
        fuel: "Petrol",
        seats: 7,
        transmission: "Automatic"
      },
      features: ["Family Friendly", "Large Boot", "All-Wheel Drive", "Premium Safety"],
      available: true
    },
    {
      id: 4,
      name: "Ferrari 488 GTB",
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&h=400&fit=crop",
      price: 1800,
      originalPrice: 2100,
      rating: 4.9,
      reviews: 156,
      category: "Luxury",
      specs: {
        fuel: "Petrol",
        seats: 2,
        transmission: "Automatic"
      },
      features: ["Track Mode", "Carbon Fiber", "Racing Seats", "Premium Sound"],
      available: false
    },
    {
      id: 5,
      name: "Mercedes S-Class",
      image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop",
      price: 1200,
      originalPrice: 1400,
      rating: 4.7,
      reviews: 178,
      category: "Luxury",
      specs: {
        fuel: "Petrol",
        seats: 4,
        transmission: "Automatic"
      },
      features: ["Executive Comfort", "Massage Seats", "Premium Audio", "Night Vision"],
      available: true
    },
    {
      id: 6,
      name: "Range Rover Vogue",
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop",
      price: 900,
      originalPrice: 1100,
      rating: 4.6,
      reviews: 134,
      category: "SUV",
      specs: {
        fuel: "Petrol",
        seats: 5,
        transmission: "Automatic"
      },
      features: ["Off-Road Capable", "Luxury Interior", "Panoramic Roof", "Terrain Response"],
      available: true
    }
  ];

  const categories = ["all", "Luxury", "Ultra Luxury", "SUV", "Sports"];
  const priceRanges = [
    { value: "all", label: "All Prices" },
    { value: "0-1000", label: "AED 0 - 1,000" },
    { value: "1000-1500", label: "AED 1,000 - 1,500" },
    { value: "1500-2000", label: "AED 1,500 - 2,000" },
    { value: "2000+", label: "AED 2,000+" }
  ];

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || car.category === selectedCategory;
    
    let matchesPrice = true;
    if (priceRange !== "all") {
      const [min, max] = priceRange.split("-").map(p => p.replace("+", ""));
      if (max) {
        matchesPrice = car.price >= parseInt(min) && car.price <= parseInt(max);
      } else {
        matchesPrice = car.price >= parseInt(min);
      }
    }
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-gold/20 text-gold border-gold/30">
              Premium Fleet
            </Badge>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 hero-text-shadow">
              Luxury Car
              <br />
              <span className="text-gold">Collection</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Choose from Dubai's most exclusive fleet of luxury vehicles
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search cars..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  {priceRanges.map(range => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="mt-4 text-sm text-muted-foreground">
            Showing {filteredCars.length} of {cars.length} vehicles
          </div>
        </div>
      </section>

      {/* Cars Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCars.map((car) => (
              <Card key={car.id} className="overflow-hidden hover-lift shadow-card group">
                <div className="aspect-video relative">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 left-4 bg-gold text-gold-foreground">
                    {car.category}
                  </Badge>
                  {!car.available && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Badge variant="destructive">Currently Unavailable</Badge>
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                    <Star className="h-3 w-3 fill-gold text-gold" />
                    <span className="text-white text-xs">{car.rating}</span>
                  </div>
                  {car.originalPrice > car.price && (
                    <Badge className="absolute bottom-4 left-4 bg-green-600 text-white">
                      Save AED {car.originalPrice - car.price}
                    </Badge>
                  )}
                </div>
                
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-semibold mb-2">{car.name}</h3>
                  
                  {/* Specs */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Fuel className="h-4 w-4" />
                      <span>{car.specs.fuel}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{car.specs.seats} seats</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Settings className="h-4 w-4" />
                      <span>{car.specs.transmission}</span>
                    </div>
                  </div>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {car.features.slice(0, 2).map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {car.features.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{car.features.length - 2} more
                      </Badge>
                    )}
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-gold text-gold" />
                      <span className="font-medium">{car.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">({car.reviews} reviews)</span>
                  </div>
                  
                  {/* Price & Action */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-gold">AED {car.price}</span>
                        {car.originalPrice > car.price && (
                          <span className="text-sm text-muted-foreground line-through">
                            AED {car.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-muted-foreground text-sm">/day</span>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/cars/${car.id}`}>
                        <Button variant="outline" size="sm">
                          Details
                        </Button>
                      </Link>
                      <Link to={`/booking?car=${car.id}`}>
                        <Button 
                          size="sm" 
                          className="bg-primary hover:bg-primary-hover"
                          disabled={!car.available}
                        >
                          {car.available ? "Book Now" : "Unavailable"}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredCars.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No cars found matching your criteria.</p>
              <Button 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setPriceRange("all");
                }}
                className="mt-4"
                variant="outline"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-playfair text-4xl font-bold mb-6">
            Need Help Choosing?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Our luxury car experts are here to help you find the perfect vehicle for your Dubai experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-gold hover:bg-gold-dark text-gold-foreground">
                Contact Expert
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Call +971 50 123 4567
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CarsPage;