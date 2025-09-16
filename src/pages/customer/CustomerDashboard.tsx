import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Calendar, 
  Car, 
  Star, 
  TrendingUp, 
  Clock,
  MapPin,
  CreditCard,
  Bell,
  ArrowRight,
  Plus
} from "lucide-react";
import { Link } from "react-router-dom";

const CustomerDashboard = () => {
  const stats = [
    {
      title: "Total Bookings",
      value: "12",
      change: "+2 this month",
      icon: Calendar,
      trend: "up"
    },
    {
      title: "Cars Rented", 
      value: "8",
      change: "+1 this month",
      icon: Car,
      trend: "up"
    },
    {
      title: "Total Spent",
      value: "AED 15,400",
      change: "+18.2%",
      icon: CreditCard,
      trend: "up"
    },
    {
      title: "Loyalty Points",
      value: "2,450",
      change: "+150 this month",
      icon: Star,
      trend: "up"
    }
  ];

  const upcomingBookings = [
    {
      id: "BK001",
      car: "Lamborghini Huracán",
      date: "2024-01-20",
      time: "10:00 AM",
      duration: "24 hours",
      status: "confirmed",
      amount: "AED 1,500"
    },
    {
      id: "BK002",
      car: "BMW X7",
      date: "2024-01-25",
      time: "2:00 PM",
      duration: "48 hours",
      status: "pending",
      amount: "AED 1,600"
    }
  ];

  const recentActivity = [
    {
      type: "booking",
      message: "New booking confirmed for Lamborghini Huracán",
      time: "2 hours ago",
      icon: Calendar
    },
    {
      type: "payment",
      message: "Payment of AED 1,500 processed successfully",
      time: "1 day ago",
      icon: CreditCard
    },
    {
      type: "review",
      message: "You rated your BMW X7 experience 5 stars",
      time: "3 days ago",
      icon: Star
    }
  ];

  const recommendedCars = [
    {
      id: 1,
      name: "Rolls Royce Ghost",
      image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=300&h=200&fit=crop",
      price: 2200,
      rating: 5.0,
      category: "Ultra Luxury"
    },
    {
      id: 2,
      name: "Ferrari 488 GTB",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=300&h=200&fit=crop",
      price: 1800,
      rating: 4.9,
      category: "Sports Car"
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-playfair text-3xl font-bold">My Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's your booking overview and recommendations.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </Button>
          <Button size="sm" className="bg-gold hover:bg-gold-dark text-gold-foreground">
            <Plus className="mr-2 h-4 w-4" />
            New Booking
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-card hover-lift">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="flex items-center text-xs">
                <Badge 
                  variant={stat.trend === "up" ? "default" : "destructive"}
                  className={stat.trend === "up" ? "bg-green-100 text-green-800" : ""}
                >
                  {stat.change}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Bookings */}
        <Card className="lg:col-span-2 shadow-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="font-playfair">Upcoming Bookings</CardTitle>
              <Link to="/dashboard/bookings">
                <Button variant="ghost" size="sm">
                  View All <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingBookings.map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center">
                      <Car className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{booking.car}</h4>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {booking.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {booking.time}
                        </span>
                        <span>{booking.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant={booking.status === "confirmed" ? "default" : "secondary"}
                      className={booking.status === "confirmed" ? "bg-green-100 text-green-800" : ""}
                    >
                      {booking.status}
                    </Badge>
                    <p className="text-sm font-semibold mt-1">{booking.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-playfair">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                    <activity.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommended Cars */}
      <Card className="shadow-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-playfair">Recommended for You</CardTitle>
            <Link to="/cars">
              <Button variant="ghost" size="sm">
                Browse All Cars <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendedCars.map((car) => (
              <div key={car.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-gold text-gold-foreground">
                      {car.category}
                    </Badge>
                  </div>
                </div>
                <div className="mt-4">
                  <h4 className="font-semibold text-lg">{car.name}</h4>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-gold text-gold" />
                      <span className="text-sm font-medium">{car.rating}</span>
                    </div>
                    <span className="text-lg font-bold text-gold">AED {car.price}/day</span>
                  </div>
                  <Button className="w-full mt-3 bg-gold hover:bg-gold-dark text-gold-foreground">
                    Book Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerDashboard;
