import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Heart, 
  Star, 
  Car,
  Search,
  Filter,
  Eye,
  Calendar,
  MapPin,
  Fuel,
  Users,
  Settings
} from "lucide-react";
import { Link } from "react-router-dom";

const CustomerFavorites = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const favoriteCars = [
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
      available: true,
      addedDate: "2024-01-15"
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
      available: true,
      addedDate: "2024-01-10"
    },
    {
      id: 3,
      name: "Ferrari 488 GTB",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop",
      price: 1800,
      originalPrice: 2000,
      rating: 4.8,
      reviews: 156,
      category: "Sports Car",
      specs: {
        fuel: "Petrol",
        seats: 2,
        transmission: "Automatic"
      },
      features: ["Racing Mode", "Carbon Fiber", "Premium Sound", "Sport Seats"],
      available: false,
      addedDate: "2024-01-05"
    }
  ];

  const filteredCars = favoriteCars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         car.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || car.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ["all", ...new Set(favoriteCars.map(car => car.category))];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-playfair text-3xl font-bold">My Favorites</h1>
          <p className="text-muted-foreground mt-1">
            Your saved luxury vehicles and quick booking options
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Car className="mr-2 h-4 w-4" />
            Browse All Cars
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card className="shadow-card">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Total Favorites</p>
                <p className="text-lg sm:text-2xl font-bold">{favoriteCars.length}</p>
              </div>
              <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Available Now</p>
                <p className="text-lg sm:text-2xl font-bold text-green-600">
                  {favoriteCars.filter(car => car.available).length}
                </p>
              </div>
              <Car className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Categories</p>
                <p className="text-lg sm:text-2xl font-bold">{categories.length - 1}</p>
              </div>
              <Filter className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="shadow-card">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search favorites..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 text-sm sm:text-base"
                />
              </div>
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 border rounded-md text-sm sm:text-base"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === "all" ? "All Categories" : category}
                </option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Favorites Grid */}
      {filteredCars.length === 0 ? (
        <Card className="shadow-card">
          <CardContent className="p-8 sm:p-12 text-center">
            <Heart className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-base sm:text-lg font-semibold mb-2">No Favorites Found</h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-4">
              {searchQuery || categoryFilter !== "all" 
                ? "Try adjusting your search or filter criteria."
                : "Start adding cars to your favorites to see them here."
              }
            </p>
            <Button className="bg-gold hover:bg-gold-dark text-gold-foreground">
              <Car className="mr-2 h-4 w-4" />
              Browse Cars
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredCars.map((car) => (
            <Card key={car.id} className="shadow-card hover-lift group">
              <div className="relative">
                <img 
                  src={car.image} 
                  alt={car.name}
                  className="w-full h-40 sm:h-48 object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex flex-col sm:flex-row gap-1 sm:gap-2">
                  <Badge className="bg-gold text-gold-foreground text-xs">
                    {car.category}
                  </Badge>
                  {!car.available && (
                    <Badge variant="destructive" className="text-xs">
                      Unavailable
                    </Badge>
                  )}
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-white/80 hover:bg-white h-8 w-8 p-0"
                >
                  <Heart className="h-3 w-3 sm:h-4 sm:w-4 fill-red-500 text-red-500" />
                </Button>
              </div>
              
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <h3 className="font-semibold text-base sm:text-lg mb-1 truncate">{car.name}</h3>
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-gold text-gold" />
                      <span className="text-xs sm:text-sm font-medium">{car.rating}</span>
                      <span className="text-xs sm:text-sm text-muted-foreground">({car.reviews} reviews)</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <span className="text-lg sm:text-xl font-bold text-gold">AED {car.price}</span>
                      {car.originalPrice > car.price && (
                        <span className="text-xs sm:text-sm text-muted-foreground line-through">
                          AED {car.originalPrice}
                        </span>
                      )}
                    </div>
                    <span className="text-xs sm:text-sm text-muted-foreground">/day</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-1 sm:gap-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Fuel className="h-3 w-3" />
                      <span className="truncate">{car.specs.fuel}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      <span>{car.specs.seats}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Settings className="h-3 w-3" />
                      <span className="truncate">{car.specs.transmission}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 text-xs sm:text-sm"
                      asChild
                    >
                      <Link to={`/cars/${car.id}`}>
                        <Eye className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                        View Details
                      </Link>
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-gold hover:bg-gold-dark text-gold-foreground text-xs sm:text-sm"
                      disabled={!car.available}
                    >
                      <Calendar className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                      Book Now
                    </Button>
                  </div>
                  
                  <div className="text-xs text-muted-foreground">
                    Added on {car.addedDate}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerFavorites;
