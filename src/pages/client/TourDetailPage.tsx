import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  Clock, 
  Users, 
  Star, 
  MapPin, 
  Calendar,
  Check,
  X,
  Camera,
  Shield,
  Award,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

const TourDetailPage = () => {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Mock tour data - in real app, fetch based on ID
  const tour = {
    id: 1,
    name: "Dubai Desert Safari Adventure",
    images: [
      "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop"
    ],
    price: 150,
    originalPrice: 200,
    rating: 4.8,
    reviewCount: 324,
    duration: "6 hours",
    groupSize: "2-15 people",
    category: "Adventure",
    location: "Dubai Desert Conservation Reserve",
    languages: ["English", "Arabic", "Hindi", "Urdu"],
    highlights: [
      "Thrilling dune bashing in 4x4 vehicles",
      "Traditional camel riding experience",
      "Authentic BBQ dinner under the stars",
      "Live cultural performances",
      "Henna painting and falconry display",
      "Sandboarding adventure"
    ],
    includes: [
      "Hotel pickup and drop-off",
      "Professional safari guide",
      "4x4 dune bashing",
      "Camel riding",
      "BBQ dinner with vegetarian options",
      "Cultural entertainment show",
      "Refreshments and water",
      "Safety equipment"
    ],
    excludes: [
      "Personal expenses",
      "Alcoholic beverages",
      "Quad biking (available as add-on)",
      "Professional photography",
      "Travel insurance"
    ],
    itinerary: [
      {
        time: "15:00",
        activity: "Hotel Pickup",
        description: "Comfortable pickup from your Dubai hotel in air-conditioned 4x4 vehicle"
      },
      {
        time: "16:00",
        activity: "Desert Arrival",
        description: "Arrive at the desert conservation reserve and safety briefing"
      },
      {
        time: "16:30",
        activity: "Dune Bashing",
        description: "Thrilling 45-minute dune bashing adventure with photo stops"
      },
      {
        time: "17:30",
        activity: "Camel Riding",
        description: "Traditional camel riding experience and desert photography"
      },
      {
        time: "18:30",
        activity: "Desert Camp",
        description: "Arrive at Bedouin-style camp, henna painting, and falconry display"
      },
      {
        time: "19:30",
        activity: "BBQ Dinner",
        description: "Authentic BBQ dinner with live entertainment and cultural shows"
      },
      {
        time: "21:00",
        activity: "Return Journey",
        description: "Comfortable return to your Dubai hotel"
      }
    ],
    reviews: [
      {
        id: 1,
        name: "Sarah Johnson",
        rating: 5,
        date: "2024-01-15",
        comment: "Absolutely incredible experience! The dune bashing was thrilling and the dinner was delicious. Our guide Ahmed was fantastic and very knowledgeable.",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
      },
      {
        id: 2,
        name: "Mohammed Al-Rashid",
        rating: 5,
        date: "2024-01-12",
        comment: "Perfect family experience! Kids loved the camel riding and the cultural show was authentic. Highly recommend for anyone visiting Dubai.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
      },
      {
        id: 3,
        name: "Emma Thompson",
        rating: 4,
        date: "2024-01-10",
        comment: "Great tour overall. The sunset views were breathtaking and the food was excellent. Only minor issue was the pickup was slightly delayed.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
      }
    ],
    available: true,
    featured: true,
    cancellationPolicy: "Free cancellation up to 24 hours before the tour starts",
    meetingPoint: "Hotel pickup included within Dubai city limits",
    additionalInfo: [
      "Comfortable clothing and closed shoes recommended",
      "Sunglasses and sunscreen advised",
      "Camera recommended for stunning desert photography",
      "Vegetarian and special dietary options available",
      "Not recommended for pregnant women or back problems",
      "Children under 3 years travel free"
    ]
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % tour.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + tour.images.length) % tour.images.length);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link to="/tours" className="hover:text-primary">Tours</Link>
            <span>/</span>
            <span className="text-foreground">{tour.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden">
                <img 
                  src={tour.images[currentImageIndex]} 
                  alt={tour.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Navigation Arrows */}
              <Button
                variant="outline"
                size="icon"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm"
                onClick={prevImage}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm"
                onClick={nextImage}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              
              {/* Image Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {tour.images.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentImageIndex ? "bg-white" : "bg-white/50"
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="bg-gold text-gold-foreground">
                  {tour.category}
                </Badge>
                {tour.featured && (
                  <Badge className="bg-primary text-primary-foreground">
                    Featured
                  </Badge>
                )}
              </div>
            </div>

            {/* Tour Header */}
            <div>
              <h1 className="font-playfair text-4xl font-bold mb-4">{tour.name}</h1>
              
              <div className="flex flex-wrap items-center gap-6 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-gold text-gold" />
                  <span className="font-semibold">{tour.rating}</span>
                  <span className="text-muted-foreground">({tour.reviewCount} reviews)</span>
                </div>
                
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{tour.duration}</span>
                </div>
                
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{tour.groupSize}</span>
                </div>
                
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{tour.location}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-gold">AED {tour.price}</span>
                  {tour.originalPrice > tour.price && (
                    <span className="text-lg text-muted-foreground line-through">
                      AED {tour.originalPrice}
                    </span>
                  )}
                  <span className="text-muted-foreground">/person</span>
                </div>
                {tour.originalPrice > tour.price && (
                  <Badge className="bg-green-600 text-white">
                    Save AED {tour.originalPrice - tour.price}
                  </Badge>
                )}
              </div>
            </div>

            {/* Tour Details Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
                <TabsTrigger value="includes">Includes</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-gold" />
                      Tour Highlights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-3">
                      {tour.highlights.map((highlight, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                          <span className="text-sm">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Additional Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {tour.additionalInfo.map((info, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{info}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="itinerary" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Detailed Itinerary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {tour.itinerary.map((item, index) => (
                        <div key={index} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
                              <span className="text-sm font-semibold text-gold">{item.time}</span>
                            </div>
                            {index < tour.itinerary.length - 1 && (
                              <div className="w-px h-12 bg-border mt-2" />
                            )}
                          </div>
                          <div className="flex-1 pb-6">
                            <h4 className="font-semibold mb-1">{item.activity}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="includes" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-green-600">
                        <Check className="h-5 w-5" />
                        What's Included
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {tour.includes.map((item, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                            <span className="text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-red-600">
                        <X className="h-5 w-5" />
                        What's Not Included
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {tour.excludes.map((item, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <X className="h-4 w-4 text-red-600 mt-1 flex-shrink-0" />
                            <span className="text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="reviews" className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">Customer Reviews</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 fill-gold text-gold" />
                        <span className="font-semibold">{tour.rating}</span>
                      </div>
                      <span className="text-muted-foreground">Based on {tour.reviews.length} reviews</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {tour.reviews.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <img 
                            src={review.avatar} 
                            alt={review.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold">{review.name}</h4>
                              <span className="text-sm text-muted-foreground">{review.date}</span>
                            </div>
                            <div className="flex items-center gap-1 mb-3">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-4 w-4 ${
                                    i < review.rating ? "fill-gold text-gold" : "text-muted-foreground"
                                  }`} 
                                />
                              ))}
                            </div>
                            <p className="text-muted-foreground">{review.comment}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Card className="shadow-elegant">
                <CardHeader>
                  <CardTitle className="text-center">Book This Tour</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <span className="text-3xl font-bold text-gold">AED {tour.price}</span>
                      {tour.originalPrice > tour.price && (
                        <span className="text-lg text-muted-foreground line-through">
                          AED {tour.originalPrice}
                        </span>
                      )}
                    </div>
                    <span className="text-muted-foreground">per person</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium">{tour.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Group Size:</span>
                      <span className="font-medium">{tour.groupSize}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Languages:</span>
                      <span className="font-medium">{tour.languages.join(", ")}</span>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Shield className="h-4 w-4 text-green-600" />
                      <span>Free cancellation</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-green-600" />
                      <span>Instant confirmation</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Camera className="h-4 w-4 text-green-600" />
                      <span>Photo opportunities</span>
                    </div>
                  </div>
                  
                  <Link to={`/booking?tour=${tour.id}`} className="block">
                    <Button 
                      className="w-full bg-gold hover:bg-gold-dark text-gold-foreground"
                      size="lg"
                      disabled={!tour.available}
                    >
                      {tour.available ? "Book Now" : "Currently Unavailable"}
                    </Button>
                  </Link>
                  
                  <p className="text-xs text-muted-foreground text-center">
                    {tour.cancellationPolicy}
                  </p>
                </CardContent>
              </Card>
              
              {/* Contact Card */}
              <Card className="mt-6 shadow-card">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold mb-2">Need Help?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our travel experts are here to assist you
                  </p>
                  <Link to="/contact">
                    <Button variant="outline" className="w-full">
                      Contact Us
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetailPage;