import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Clock, Users, Star, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ToursPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDuration, setSelectedDuration] = useState("all");

  const tours = [
    {
      id: 1,
      name: "Dubai Desert Safari Adventure",
      image: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=600&h=400&fit=crop",
      price: 150,
      originalPrice: 200,
      rating: 4.8,
      reviews: 324,
      duration: "6 hours",
      groupSize: "2-15 people",
      category: "Adventure",
      highlights: ["Dune Bashing", "Camel Riding", "BBQ Dinner", "Cultural Show"],
      includes: ["Hotel Pickup", "Professional Guide", "All Activities", "Dinner"],
      available: true,
      featured: true
    },
    {
      id: 2,
      name: "Burj Khalifa & Dubai Mall Experience",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop",
      price: 200,
      originalPrice: 250,
      rating: 4.9,
      reviews: 567,
      duration: "4 hours",
      groupSize: "1-20 people",
      category: "Sightseeing",
      highlights: ["Burj Khalifa 124th Floor", "Dubai Mall", "Fountain Show", "Shopping Time"],
      includes: ["Skip-the-line Tickets", "Professional Guide", "Transportation"],
      available: true,
      featured: true
    },
    {
      id: 3,
      name: "Dubai Marina Yacht Cruise",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop",
      price: 300,
      originalPrice: 350,
      rating: 4.7,
      reviews: 189,
      duration: "3 hours",
      groupSize: "2-12 people",
      category: "Luxury",
      highlights: ["Private Yacht", "Marina Views", "Refreshments", "Swimming Stop"],
      includes: ["Yacht Rental", "Captain & Crew", "Refreshments", "Safety Equipment"],
      available: true,
      featured: false
    },
    {
      id: 4,
      name: "Old Dubai Heritage Tour",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      price: 120,
      originalPrice: 150,
      rating: 4.6,
      reviews: 234,
      duration: "5 hours",
      groupSize: "2-25 people",
      category: "Cultural",
      highlights: ["Dubai Creek", "Gold Souk", "Spice Souk", "Al Fahidi District"],
      includes: ["Abra Ride", "Professional Guide", "Market Tours", "Traditional Lunch"],
      available: true,
      featured: false
    },
    {
      id: 5,
      name: "Abu Dhabi City Tour",
      image: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=600&h=400&fit=crop",
      price: 180,
      originalPrice: 220,
      rating: 4.5,
      reviews: 156,
      duration: "8 hours",
      groupSize: "2-30 people",
      category: "Sightseeing",
      highlights: ["Sheikh Zayed Mosque", "Emirates Palace", "Louvre Abu Dhabi", "Corniche"],
      includes: ["Transportation", "Professional Guide", "Entrance Fees", "Lunch"],
      available: true,
      featured: false
    },
    {
      id: 6,
      name: "Dubai Food Tour Experience",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
      price: 95,
      originalPrice: 120,
      rating: 4.8,
      reviews: 278,
      duration: "4 hours",
      groupSize: "2-12 people",
      category: "Culinary",
      highlights: ["Local Restaurants", "Street Food", "Traditional Dishes", "Cultural Insights"],
      includes: ["Food Tastings", "Professional Guide", "Transportation", "Cultural Stories"],
      available: false,
      featured: false
    }
  ];

  const categories = ["all", "Adventure", "Sightseeing", "Luxury", "Cultural", "Culinary"];
  const durations = ["all", "Half Day (2-4 hours)", "Full Day (5-8 hours)", "Multi Day"];

  const filteredTours = tours.filter(tour => {
    const matchesSearch = tour.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || tour.category === selectedCategory;
    
    let matchesDuration = true;
    if (selectedDuration !== "all") {
      const hours = parseInt(tour.duration);
      if (selectedDuration === "Half Day (2-4 hours)") {
        matchesDuration = hours >= 2 && hours <= 4;
      } else if (selectedDuration === "Full Day (5-8 hours)") {
        matchesDuration = hours >= 5 && hours <= 8;
      } else if (selectedDuration === "Multi Day") {
        matchesDuration = hours > 8;
      }
    }
    
    return matchesSearch && matchesCategory && matchesDuration;
  });

  const featuredTours = tours.filter(tour => tour.featured);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-gold/20 text-gold border-gold/30">
              Exclusive Experiences
            </Badge>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 hero-text-shadow">
              Dubai Tour
              <br />
              <span className="text-gold">Packages</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Discover Dubai's wonders with our curated tour experiences
            </p>
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      {featuredTours.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-playfair text-4xl font-bold mb-4">Featured Tours</h2>
              <p className="text-muted-foreground text-lg">Our most popular experiences</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {featuredTours.map((tour) => (
                <Card key={tour.id} className="overflow-hidden hover-lift shadow-elegant">
                  <div className="aspect-video relative">
                    <img 
                      src={tour.image} 
                      alt={tour.name}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-gold text-gold-foreground">
                      Featured
                    </Badge>
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                      <Star className="h-3 w-3 fill-gold text-gold" />
                      <span className="text-white text-xs">{tour.rating}</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-playfair text-xl font-semibold mb-2">{tour.name}</h3>
                    <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{tour.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{tour.groupSize}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-gold">AED {tour.price}</span>
                        <span className="text-muted-foreground ml-1">/person</span>
                      </div>
                      <Link to={`/tours/${tour.id}`}>
                        <Button className="bg-primary hover:bg-primary-hover">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filters Section */}
      <section className="py-8 bg-muted/30 border-b">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search tours..."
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
              
              <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Durations</SelectItem>
                  {durations.slice(1).map(duration => (
                    <SelectItem key={duration} value={duration}>
                      {duration}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="mt-4 text-sm text-muted-foreground">
            Showing {filteredTours.length} of {tours.length} tours
          </div>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <Card key={tour.id} className="overflow-hidden hover-lift shadow-card group">
                <div className="aspect-video relative">
                  <img 
                    src={tour.image} 
                    alt={tour.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    {tour.category}
                  </Badge>
                  {!tour.available && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Badge variant="destructive">Currently Unavailable</Badge>
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                    <Star className="h-3 w-3 fill-gold text-gold" />
                    <span className="text-white text-xs">{tour.rating}</span>
                  </div>
                  {tour.originalPrice > tour.price && (
                    <Badge className="absolute bottom-4 left-4 bg-green-600 text-white">
                      Save AED {tour.originalPrice - tour.price}
                    </Badge>
                  )}
                </div>
                
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-semibold mb-2">{tour.name}</h3>
                  
                  {/* Tour Info */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{tour.groupSize}</span>
                    </div>
                  </div>
                  
                  {/* Highlights */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {tour.highlights.slice(0, 2).map((highlight, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                    {tour.highlights.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{tour.highlights.length - 2} more
                      </Badge>
                    )}
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-gold text-gold" />
                      <span className="font-medium">{tour.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">({tour.reviews} reviews)</span>
                  </div>
                  
                  {/* Price & Action */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-gold">AED {tour.price}</span>
                        {tour.originalPrice > tour.price && (
                          <span className="text-sm text-muted-foreground line-through">
                            AED {tour.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-muted-foreground text-sm">/person</span>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/tours/${tour.id}`}>
                        <Button variant="outline" size="sm">
                          Details
                        </Button>
                      </Link>
                      <Link to={`/booking?tour=${tour.id}`}>
                        <Button 
                          size="sm" 
                          className="bg-primary hover:bg-primary-hover"
                          disabled={!tour.available}
                        >
                          {tour.available ? "Book Now" : "Unavailable"}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredTours.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No tours found matching your criteria.</p>
              <Button 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setSelectedDuration("all");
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
            Create Your Perfect Dubai Experience
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Can't find what you're looking for? Let us create a custom tour package just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-gold hover:bg-gold-dark text-gold-foreground">
                Custom Tour Request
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

export default ToursPage;