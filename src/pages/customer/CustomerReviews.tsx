import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  Star, 
  Calendar, 
  Car,
  Plus,
  Edit,
  Trash2,
  ThumbsUp,
  MessageCircle
} from "lucide-react";

const CustomerReviews = () => {
  const [newReview, setNewReview] = useState({
    carId: "",
    rating: 5,
    comment: ""
  });

  const reviews = [
    {
      id: 1,
      carId: "CAR001",
      carName: "Lamborghini Huracán",
      carImage: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=300&h=200&fit=crop",
      rating: 5,
      comment: "Absolutely incredible experience! The car was in perfect condition and the service was outstanding. Will definitely book again!",
      date: "2024-01-15",
      bookingId: "BK001",
      helpful: 12,
      status: "published"
    },
    {
      id: 2,
      carId: "CAR002",
      carName: "BMW X7",
      carImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=300&h=200&fit=crop",
      rating: 4,
      comment: "Great car for family trips. Very comfortable and spacious. The pickup and dropoff process was smooth.",
      date: "2024-01-10",
      bookingId: "BK002",
      helpful: 8,
      status: "published"
    },
    {
      id: 3,
      carId: "CAR003",
      carName: "Rolls Royce Ghost",
      carImage: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=300&h=200&fit=crop",
      rating: 5,
      comment: "Luxury at its finest! The Rolls Royce exceeded all expectations. Perfect for special occasions.",
      date: "2024-01-05",
      bookingId: "BK003",
      helpful: 15,
      status: "published"
    }
  ];

  const pendingReviews = [
    {
      id: 4,
      carId: "CAR004",
      carName: "Ferrari 488 GTB",
      carImage: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=300&h=200&fit=crop",
      bookingId: "BK004",
      date: "2024-01-20"
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "fill-gold text-gold" : "text-muted-foreground"
        }`}
      />
    ));
  };

  const handleSubmitReview = () => {
    // Handle review submission
    console.log("Submitting review:", newReview);
    setNewReview({ carId: "", rating: 5, comment: "" });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-playfair text-3xl font-bold">My Reviews</h1>
          <p className="text-muted-foreground mt-1">
            Share your experiences and read reviews from other customers
          </p>
        </div>
        <Button className="bg-gold hover:bg-gold-dark text-gold-foreground">
          <Plus className="mr-2 h-4 w-4" />
          Write Review
        </Button>
      </div>

      {/* Review Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card className="shadow-card">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Total Reviews</p>
                <p className="text-lg sm:text-2xl font-bold">{reviews.length}</p>
              </div>
              <MessageCircle className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Average Rating</p>
                <p className="text-lg sm:text-2xl font-bold">4.7</p>
              </div>
              <Star className="h-6 w-6 sm:h-8 sm:w-8 text-gold" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Helpful Votes</p>
                <p className="text-lg sm:text-2xl font-bold">35</p>
              </div>
              <ThumbsUp className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Reviews */}
      {pendingReviews.length > 0 && (
        <Card className="shadow-card border-yellow-200 bg-yellow-50">
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="font-playfair text-yellow-800 text-lg sm:text-xl">Pending Reviews</CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="space-y-3 sm:space-y-4">
              {pendingReviews.map((review) => (
                <div key={review.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 p-4 border border-yellow-300 rounded-lg bg-white">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <img 
                      src={review.carImage} 
                      alt={review.carName}
                      className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-sm sm:text-base truncate">{review.carName}</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Booking ID: {review.bookingId} • {review.date}
                      </p>
                    </div>
                  </div>
                  <Button className="bg-gold hover:bg-gold-dark text-gold-foreground w-full sm:w-auto">
                    <Star className="mr-2 h-4 w-4" />
                    Write Review
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* My Reviews */}
      <Card className="shadow-card">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="font-playfair text-lg sm:text-xl">My Reviews</CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0">
          <div className="space-y-4 sm:space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border rounded-lg p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                  <img 
                    src={review.carImage} 
                    alt={review.carName}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-3">
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold text-base sm:text-lg truncate">{review.carName}</h4>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          Booking ID: {review.bookingId} • {review.date}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          {review.status}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive">
                            <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        {renderStars(review.rating)}
                      </div>
                      <span className="text-xs sm:text-sm font-medium">{review.rating}/5</span>
                    </div>
                    
                    <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">{review.comment}</p>
                    
                    <div className="flex items-center gap-4 text-xs sm:text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{review.helpful} helpful</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Write New Review */}
      <Card className="shadow-card">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="font-playfair text-lg sm:text-xl">Write a New Review</CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0 space-y-4">
          <div>
            <label className="text-xs sm:text-sm font-medium">Select Vehicle</label>
            <select 
              className="w-full mt-1 p-2 sm:p-3 border rounded-md text-sm sm:text-base"
              value={newReview.carId}
              onChange={(e) => setNewReview({...newReview, carId: e.target.value})}
            >
              <option value="">Choose a vehicle to review</option>
              <option value="CAR001">Lamborghini Huracán</option>
              <option value="CAR002">BMW X7</option>
              <option value="CAR003">Rolls Royce Ghost</option>
              <option value="CAR004">Ferrari 488 GTB</option>
            </select>
          </div>
          
          <div>
            <label className="text-xs sm:text-sm font-medium">Rating</label>
            <div className="flex items-center gap-1 mt-1">
              {Array.from({ length: 5 }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setNewReview({...newReview, rating: i + 1})}
                  className="focus:outline-none"
                >
                  <Star
                    className={`h-5 w-5 sm:h-6 sm:w-6 ${
                      i < newReview.rating ? "fill-gold text-gold" : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="text-xs sm:text-sm font-medium">Your Review</label>
            <Textarea
              placeholder="Share your experience with this vehicle..."
              value={newReview.comment}
              onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
              className="mt-1 text-sm sm:text-base"
              rows={3}
            />
          </div>
          
          <Button 
            onClick={handleSubmitReview}
            className="bg-gold hover:bg-gold-dark text-gold-foreground w-full sm:w-auto"
            disabled={!newReview.carId || !newReview.comment}
          >
            <Star className="mr-2 h-4 w-4" />
            Submit Review
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerReviews;
