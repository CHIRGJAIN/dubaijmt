import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar, 
  Car, 
  Clock,
  MapPin,
  CreditCard,
  Star,
  Eye,
  Download,
  Filter,
  Search,
  Repeat,
  TrendingUp
} from "lucide-react";

const CustomerHistory = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const bookingHistory = [
    {
      id: "BK001",
      car: "Lamborghini Huracán",
      carImage: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=300&h=200&fit=crop",
      startDate: "2024-01-20",
      endDate: "2024-01-21",
      duration: "24 hours",
      pickupLocation: "Dubai Marina",
      dropoffLocation: "Dubai Marina",
      amount: 1500,
      status: "completed",
      createdAt: "2024-01-15",
      rating: 5,
      review: "Absolutely incredible experience! The car was in perfect condition."
    },
    {
      id: "BK002",
      car: "BMW X7",
      carImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=300&h=200&fit=crop",
      startDate: "2024-01-10",
      endDate: "2024-01-12",
      duration: "48 hours",
      pickupLocation: "Dubai International Airport",
      dropoffLocation: "Dubai Marina",
      amount: 1600,
      status: "completed",
      createdAt: "2024-01-05",
      rating: 4,
      review: "Great car for family trips. Very comfortable and spacious."
    },
    {
      id: "BK003",
      car: "Rolls Royce Ghost",
      carImage: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=300&h=200&fit=crop",
      startDate: "2024-01-05",
      endDate: "2024-01-06",
      duration: "24 hours",
      pickupLocation: "Dubai Marina",
      dropoffLocation: "Dubai Marina",
      amount: 2200,
      status: "completed",
      createdAt: "2024-01-01",
      rating: 5,
      review: "Luxury at its finest! The Rolls Royce exceeded all expectations."
    },
    {
      id: "BK004",
      car: "Ferrari 488 GTB",
      carImage: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=300&h=200&fit=crop",
      startDate: "2023-12-28",
      endDate: "2023-12-29",
      duration: "24 hours",
      pickupLocation: "Dubai Marina",
      dropoffLocation: "Dubai Marina",
      amount: 1800,
      status: "cancelled",
      createdAt: "2023-12-25",
      rating: null,
      review: null
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "refunded":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredBookings = bookingHistory.filter(booking => {
    const matchesSearch = booking.car.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const completedBookings = filteredBookings.filter(b => b.status === "completed");
  const cancelledBookings = filteredBookings.filter(b => b.status === "cancelled");

  const totalSpent = completedBookings.reduce((sum, booking) => sum + booking.amount, 0);
  const averageRating = completedBookings
    .filter(b => b.rating)
    .reduce((sum, b) => sum + (b.rating || 0), 0) / completedBookings.filter(b => b.rating).length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-playfair text-3xl font-bold">Booking History</h1>
          <p className="text-muted-foreground mt-1">
            Complete history of your car rental bookings and experiences
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export History
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6">
        <Card className="shadow-card">
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Total Bookings</p>
                <p className="text-lg sm:text-2xl font-bold">{bookingHistory.length}</p>
              </div>
              <Calendar className="h-5 w-5 sm:h-8 sm:w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-lg sm:text-2xl font-bold text-green-600">{completedBookings.length}</p>
              </div>
              <Car className="h-5 w-5 sm:h-8 sm:w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Total Spent</p>
                <p className="text-lg sm:text-2xl font-bold text-gold">AED {totalSpent.toLocaleString()}</p>
              </div>
              <CreditCard className="h-5 w-5 sm:h-8 sm:w-8 text-gold" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Avg Rating</p>
                <p className="text-lg sm:text-2xl font-bold">{averageRating.toFixed(1)}</p>
              </div>
              <Star className="h-5 w-5 sm:h-8 sm:w-8 text-gold" />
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
                  placeholder="Search bookings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 text-sm sm:text-base"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="refunded">Refunded</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* History Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3 text-xs sm:text-sm">
          <TabsTrigger value="all" className="text-xs sm:text-sm">
            All ({filteredBookings.length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="text-xs sm:text-sm">
            Completed ({completedBookings.length})
          </TabsTrigger>
          <TabsTrigger value="cancelled" className="text-xs sm:text-sm">
            Cancelled ({cancelledBookings.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 sm:space-y-6">
          <div className="space-y-4 sm:space-y-6">
            {filteredBookings.map((booking) => (
              <Card key={booking.id} className="shadow-card">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <div className="sm:w-48 lg:w-64">
                      <img 
                        src={booking.carImage} 
                        alt={booking.car}
                        className="w-full h-32 sm:h-40 object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg sm:text-xl font-semibold mb-1 truncate">{booking.car}</h3>
                          <p className="text-xs sm:text-sm text-muted-foreground">Booking ID: {booking.id}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status}
                          </Badge>
                          {booking.rating && (
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-gold text-gold" />
                              <span className="text-xs sm:text-sm font-medium">{booking.rating}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Start:</strong> {booking.startDate}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>End:</strong> {booking.endDate}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Duration:</strong> {booking.duration}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Pickup:</strong> {booking.pickupLocation}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Dropoff:</strong> {booking.dropoffLocation}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <CreditCard className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Amount:</strong> AED {booking.amount}</span>
                          </div>
                        </div>
                      </div>
                      
                      {booking.review && (
                        <div className="mb-4 p-3 bg-muted/30 rounded-lg">
                          <p className="text-xs sm:text-sm text-muted-foreground italic">"{booking.review}"</p>
                        </div>
                      )}
                      
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                        <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
                          <Eye className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                          View Details
                        </Button>
                        {booking.status === "completed" && (
                          <Button size="sm" className="bg-gold hover:bg-gold-dark text-gold-foreground flex-1 sm:flex-none">
                            <Repeat className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                            Book Again
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4 sm:space-y-6">
          <div className="space-y-4 sm:space-y-6">
            {completedBookings.map((booking) => (
              <Card key={booking.id} className="shadow-card">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <div className="sm:w-48 lg:w-64">
                      <img 
                        src={booking.carImage} 
                        alt={booking.car}
                        className="w-full h-32 sm:h-40 object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg sm:text-xl font-semibold mb-1 truncate">{booking.car}</h3>
                          <p className="text-xs sm:text-sm text-muted-foreground">Booking ID: {booking.id}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-100 text-green-800">
                            Completed
                          </Badge>
                          {booking.rating && (
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-gold text-gold" />
                              <span className="text-xs sm:text-sm font-medium">{booking.rating}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Start:</strong> {booking.startDate}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>End:</strong> {booking.endDate}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Duration:</strong> {booking.duration}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Pickup:</strong> {booking.pickupLocation}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Dropoff:</strong> {booking.dropoffLocation}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <CreditCard className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Amount:</strong> AED {booking.amount}</span>
                          </div>
                        </div>
                      </div>
                      
                      {booking.review && (
                        <div className="mb-4 p-3 bg-muted/30 rounded-lg">
                          <p className="text-xs sm:text-sm text-muted-foreground italic">"{booking.review}"</p>
                        </div>
                      )}
                      
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                        <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
                          <Eye className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                          View Details
                        </Button>
                        <Button size="sm" className="bg-gold hover:bg-gold-dark text-gold-foreground flex-1 sm:flex-none">
                          <Repeat className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                          Book Again
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cancelled" className="space-y-4 sm:space-y-6">
          <div className="space-y-4 sm:space-y-6">
            {cancelledBookings.map((booking) => (
              <Card key={booking.id} className="shadow-card">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <div className="sm:w-48 lg:w-64">
                      <img 
                        src={booking.carImage} 
                        alt={booking.car}
                        className="w-full h-32 sm:h-40 object-cover rounded-lg opacity-75"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg sm:text-xl font-semibold mb-1 truncate">{booking.car}</h3>
                          <p className="text-xs sm:text-sm text-muted-foreground">Booking ID: {booking.id}</p>
                        </div>
                        <Badge className="bg-red-100 text-red-800">
                          Cancelled
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Start:</strong> {booking.startDate}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>End:</strong> {booking.endDate}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Duration:</strong> {booking.duration}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Pickup:</strong> {booking.pickupLocation}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Dropoff:</strong> {booking.dropoffLocation}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <CreditCard className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                            <span><strong>Amount:</strong> AED {booking.amount}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                        <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
                          <Eye className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                          View Details
                        </Button>
                        <Button size="sm" className="bg-gold hover:bg-gold-dark text-gold-foreground flex-1 sm:flex-none">
                          <Repeat className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                          Book Again
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CustomerHistory;
