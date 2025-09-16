import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Users, 
  Car, 
  Calendar, 
  DollarSign, 
  MapPin,
  ArrowUpRight,
  Activity
} from "lucide-react";

const AdminDashboard = () => {
  const stats = [
    {
      title: "Total Revenue",
      value: "AED 45,231",
      change: "+20.1%",
      icon: DollarSign,
      trend: "up"
    },
    {
      title: "Active Bookings", 
      value: "234",
      change: "+12.3%",
      icon: Calendar,
      trend: "up"
    },
    {
      title: "Total Users",
      value: "1,429",
      change: "+5.2%",
      icon: Users,
      trend: "up"
    },
    {
      title: "Available Cars",
      value: "47",
      change: "-2.1%",
      icon: Car,
      trend: "down"
    }
  ];

  const recentBookings = [
    {
      id: "BK001",
      customer: "Ahmed Al-Mansouri",
      car: "Lamborghini Huracán",
      date: "2024-01-15",
      amount: "AED 1,500",
      status: "confirmed"
    },
    {
      id: "BK002", 
      customer: "Sarah Johnson",
      car: "BMW X7",
      date: "2024-01-14",
      amount: "AED 800",
      status: "pending"
    },
    {
      id: "BK003",
      customer: "Mohammed Hassan",
      car: "Rolls Royce Ghost",
      date: "2024-01-13",
      amount: "AED 2,200",
      status: "confirmed"
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-playfair text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, John. Here's what's happening with JMT today.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            Export Data
          </Button>
          <Button size="sm" className="bg-gold hover:bg-gold-dark text-gold-foreground">
            <Activity className="mr-2 h-4 w-4" />
            Live View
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
                <span className="text-muted-foreground ml-2">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <Card className="shadow-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="font-playfair">Recent Bookings</CardTitle>
              <Button variant="ghost" size="sm">
                View All <ArrowUpRight className="ml-1 h-3 w-3" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div className="space-y-1">
                    <p className="font-medium text-sm">{booking.customer}</p>
                    <p className="text-xs text-muted-foreground">{booking.car}</p>
                    <p className="text-xs text-muted-foreground">{booking.date}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="font-medium text-sm">{booking.amount}</p>
                    <Badge 
                      variant={booking.status === "confirmed" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {booking.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-playfair">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Users className="h-5 w-5" />
                <span className="text-xs">Add User</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Car className="h-5 w-5" />
                <span className="text-xs">Add Car</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <MapPin className="h-5 w-5" />
                <span className="text-xs">Add Tour</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <TrendingUp className="h-5 w-5" />
                <span className="text-xs">View Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;