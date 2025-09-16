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
  Search
} from "lucide-react";

const CustomerBookings = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const bookings = [
    {
      id: "BK001",
      car: "Lamborghini Huracán",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=300&h=200&fit=crop",
      startDate: "2024-01-20",
      endDate: "2024-01-21",
      duration: "24 hours",
      pickupLocation: "Dubai Marina",
      dropoffLocation: "Dubai Marina",
      amount: 1500,
      status: "confirmed",
      createdAt: "2024-01-15",
      rating: 5
    },
    {
      id: "BK002",
      car: "BMW X7",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=300&h=200&fit=crop",
      startDate: "2024-01-25",
      endDate: "2024-01-27",
      duration: "48 hours",
      pickupLocation: "Dubai International Airport",
      dropoffLocation: "Dubai Marina",
      amount: 1600,
      status: "pending",
      createdAt: "2024-01-18"
    },
    {
      id: "BK003",
      car: "Rolls Royce Ghost",
      image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=300&h=200&fit=crop",
      startDate: "2024-01-10",
      endDate: "2024-01-11",
      duration: "24 hours",
      pickupLocation: "Dubai Marina",
      dropoffLocation: "Dubai Marina",
      amount: 2200,
      status: "completed",
      createdAt: "2024-01-05",
      rating: 5
    },
    {
      id: "BK004",
      car: "Ferrari 488 GTB",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=300&h=200&fit=crop",
      startDate: "2024-01-05",
      endDate: "2024-01-06",
      duration: "24 hours",
      pickupLocation: "Dubai Marina",
      dropoffLocation: "Dubai Marina",
      amount: 1800,
      status: "cancelled",
      createdAt: "2024-01-01"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.car.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const upcomingBookings = filteredBookings.filter(b => b.status === "confirmed" || b.status === "pending");
  const pastBookings = filteredBookings.filter(b => b.status === "completed" || b.status === "cancelled");

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-playfair text-3xl font-bold">My Bookings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your car rental bookings and view booking history
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button size="sm" className="bg-gold hover:bg-gold-dark text-gold-foreground">
            New Booking
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="shadow-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search bookings by car or booking ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bookings Tabs */}
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upcoming">
            Upcoming ({upcomingBookings.length})
          </TabsTrigger>
          <TabsTrigger value="history">
            History ({pastBookings.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-6">
          {upcomingBookings.length === 0 ? (
            <Card className="shadow-card">
              <CardContent className="p-12 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Upcoming Bookings</h3>
                <p className="text-muted-foreground mb-4">
                  You don't have any upcoming bookings. Start exploring our luxury cars!
                </p>
                <Button className="bg-gold hover:bg-gold-dark text-gold-foreground">
                  Browse Cars
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {upcomingBookings.map((booking) => (
                <Card key={booking.id} className="shadow-card hover-lift">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      <div className="lg:w-64">
                        <img 
                          src={booking.image} 
                          alt={booking.car}
                          className="w-full h-40 object-cover rounded-lg"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold mb-1">{booking.car}</h3>
                            <p className="text-sm text-muted-foreground">Booking ID: {booking.id}</p>
                          </div>
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span><strong>Start:</strong> {booking.startDate}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span><strong>End:</strong> {booking.endDate}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span><strong>Duration:</strong> {booking.duration}</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span><strong>Pickup:</strong> {booking.pickupLocation}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span><strong>Dropoff:</strong> {booking.dropoffLocation}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <CreditCard className="h-4 w-4 text-muted-foreground" />
                              <span><strong>Amount:</strong> AED {booking.amount}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-3">
                          <Button variant="outline" size="sm">
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </Button>
                          {booking.status === "pending" && (
                            <Button variant="outline" size="sm" className="text-destructive">
                              Cancel Booking
                            </Button>
                          )}
                          {booking.status === "confirmed" && (
                            <Button size="sm" className="bg-gold hover:bg-gold-dark text-gold-foreground">
                              Modify Booking
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          {pastBookings.length === 0 ? (
            <Card className="shadow-card">
              <CardContent className="p-12 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Booking History</h3>
                <p className="text-muted-foreground">
                  Your completed bookings will appear here.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {pastBookings.map((booking) => (
                <Card key={booking.id} className="shadow-card">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      <div className="lg:w-64">
                        <img 
                          src={booking.image} 
                          alt={booking.car}
                          className="w-full h-40 object-cover rounded-lg"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold mb-1">{booking.car}</h3>
                            <p className="text-sm text-muted-foreground">Booking ID: {booking.id}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(booking.status)}>
                              {booking.status}
                            </Badge>
                            {booking.rating && (
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-gold text-gold" />
                                <span className="text-sm font-medium">{booking.rating}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span><strong>Start:</strong> {booking.startDate}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span><strong>End:</strong> {booking.endDate}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span><strong>Duration:</strong> {booking.duration}</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span><strong>Pickup:</strong> {booking.pickupLocation}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span><strong>Dropoff:</strong> {booking.dropoffLocation}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <CreditCard className="h-4 w-4 text-muted-foreground" />
                              <span><strong>Amount:</strong> AED {booking.amount}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-3">
                          <Button variant="outline" size="sm">
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </Button>
                          {booking.status === "completed" && !booking.rating && (
                            <Button size="sm" className="bg-gold hover:bg-gold-dark text-gold-foreground">
                              <Star className="mr-2 h-4 w-4" />
                              Rate Experience
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            Book Again
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CustomerBookings;
