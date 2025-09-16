import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight,
  Users,
  Award,
  Heart,
  MessageCircle
} from "lucide-react";

const TestimonialsPage = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "London, UK",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      date: "January 2024",
      service: "Desert Safari & Lamborghini Rental",
      review: "Absolutely incredible experience! The team at JMT Dubai went above and beyond to make our honeymoon unforgettable. The Lamborghini was pristine and the desert safari was magical. Professional service from start to finish.",
      images: [
        "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=300&h=200&fit=crop",
        "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=300&h=200&fit=crop"
      ]
    },
    {
      id: 2,
      name: "Ahmed Al-Mansouri",
      location: "Dubai, UAE",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      date: "December 2023",
      service: "Rolls Royce Chauffeur Service",
      review: "As a local, I've used many car services, but JMT Dubai stands out. Their Rolls Royce service for my business meetings was impeccable. The chauffeur was professional, punctual, and the vehicle was immaculate. Highly recommended for corporate events.",
      images: [
        "https://images.unsplash.com/photo-1563720223185-11003d516935?w=300&h=200&fit=crop"
      ]
    },
    {
      id: 3,
      name: "Emma Thompson",
      location: "Sydney, Australia",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      date: "November 2023",
      service: "Dubai City Tour & BMW X7",
      review: "Perfect family vacation! The BMW X7 was spacious and comfortable for our family of five. The city tour guide was knowledgeable and entertaining for both adults and kids. JMT Dubai made our first visit to Dubai absolutely memorable.",
      images: [
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=300&h=200&fit=crop",
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300&h=200&fit=crop"
      ]
    },
    {
      id: 4,
      name: "Marco Rossi",
      location: "Milan, Italy",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      date: "October 2023",
      service: "Ferrari 488 GTB Rental",
      review: "As a car enthusiast, I was thrilled to drive the Ferrari in Dubai. The car was in perfect condition and the service was exceptional. The team provided excellent recommendations for scenic routes. An unforgettable experience!",
      images: [
        "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=300&h=200&fit=crop"
      ]
    },
    {
      id: 5,
      name: "Priya Sharma",
      location: "Mumbai, India",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      date: "September 2023",
      service: "Yacht Tour & Mercedes S-Class",
      review: "Celebrated my 30th birthday in Dubai with JMT's services. The yacht tour was luxurious and the Mercedes S-Class made city exploration comfortable. The attention to detail and customer service exceeded all expectations. Thank you for making my birthday special!",
      images: [
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&h=200&fit=crop",
        "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=300&h=200&fit=crop"
      ]
    },
    {
      id: 6,
      name: "David Wilson",
      location: "New York, USA",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      date: "August 2023",
      service: "Range Rover & Abu Dhabi Tour",
      review: "Business trip turned into an amazing experience thanks to JMT Dubai. The Range Rover was perfect for the Abu Dhabi day trip, and the guide's knowledge of local culture and history was impressive. Professional service that I'll definitely use again.",
      images: [
        "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=300&h=200&fit=crop",
        "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=300&h=200&fit=crop"
      ]
    }
  ];

  const stats = [
    { icon: Users, label: "Happy Customers", value: "5,000+" },
    { icon: Star, label: "Average Rating", value: "4.9/5" },
    { icon: Award, label: "Years of Excellence", value: "10+" },
    { icon: Heart, label: "Satisfaction Rate", value: "99%" }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentReview = testimonials[currentTestimonial];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-gold/20 text-gold border-gold/30">
              Customer Stories
            </Badge>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 hero-text-shadow">
              What Our Clients
              <br />
              <span className="text-gold">Say About Us</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Real experiences from travelers who chose JMT Dubai for their luxury journey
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

      {/* Featured Testimonial */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-elegant overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2">
                  {/* Images */}
                  <div className="aspect-square lg:aspect-auto relative">
                    {currentReview.images.length > 0 && (
                      <img 
                        src={currentReview.images[0]} 
                        alt="Customer experience"
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-gold text-gold-foreground">
                        Featured Review
                      </Badge>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <Quote className="h-12 w-12 text-gold mb-6" />
                    
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-5 w-5 ${
                            i < currentReview.rating ? "fill-gold text-gold" : "text-muted-foreground"
                          }`} 
                        />
                      ))}
                    </div>
                    
                    <p className="text-lg leading-relaxed mb-6 text-muted-foreground">
                      "{currentReview.review}"
                    </p>
                    
                    <div className="flex items-center gap-4 mb-6">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={currentReview.avatar} alt={currentReview.name} />
                        <AvatarFallback>{currentReview.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-lg">{currentReview.name}</h4>
                        <p className="text-muted-foreground">{currentReview.location}</p>
                        <p className="text-sm text-gold font-medium">{currentReview.service}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{currentReview.date}</span>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={prevTestimonial}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={nextTestimonial}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold mb-4">All Customer Reviews</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Read what our valued customers have to say about their luxury Dubai experiences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="hover-lift shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${
                          i < testimonial.rating ? "fill-gold text-gold" : "text-muted-foreground"
                        }`} 
                      />
                    ))}
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.review.length > 150 
                      ? testimonial.review.substring(0, 150) + "..." 
                      : testimonial.review}"
                  </p>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <Badge variant="secondary" className="text-xs">
                      {testimonial.service.split(' & ')[0]}
                    </Badge>
                    <span className="text-muted-foreground">{testimonial.date}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Review Highlights */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold mb-4">Why Customers Choose Us</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The most mentioned benefits in our customer reviews
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Exceptional Service",
                description: "Professional, courteous, and attentive staff",
                percentage: "98%"
              },
              {
                title: "Premium Vehicles",
                description: "Well-maintained, clean, and luxury cars",
                percentage: "97%"
              },
              {
                title: "Punctuality",
                description: "Always on time for pickups and tours",
                percentage: "99%"
              },
              {
                title: "Value for Money",
                description: "Competitive pricing for luxury services",
                percentage: "95%"
              }
            ].map((highlight, index) => (
              <Card key={index} className="text-center hover-lift shadow-card">
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-gold mb-2">{highlight.percentage}</div>
                  <h3 className="font-semibold text-lg mb-2">{highlight.title}</h3>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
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
            Ready to Create Your Own Story?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have experienced luxury with JMT Dubai. 
            Your unforgettable journey awaits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-gold-foreground">
              Book Your Experience
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <MessageCircle className="mr-2 h-4 w-4" />
              Share Your Review
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;