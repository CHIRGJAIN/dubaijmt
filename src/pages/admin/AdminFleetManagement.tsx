import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Car, 
  MapPin, 
  Clock,
  User,
  Calendar,
  Filter,
  Search,
  Eye,
  Download,
  Plus,
  AlertTriangle,
  CheckCircle,
  Settings,
  Activity
} from "lucide-react";

const AdminFleetManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fleetData = [
    {
      id: "CAR001",
      name: "Lamborghini Huracán",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=300&h=200&fit=crop",
      location: "Dubai Marina",
      status: "in_use",
      assignedTo: "Ahmed Al-Mansouri",
      daysAssigned: 2,
      addedBy: "John Admin",
      addedDate: "2024-01-01",
      lastUpdate: "2 hours ago",
      totalBookings: 45,
      totalRevenue: "AED 67,500",
      maintenanceDue: "2024-02-15",
      fuelLevel: 85,
      mileage: 12500
    },
    {
      id: "CAR002",
      name: "BMW X7",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=300&h=200&fit=crop",
      location: "Dubai International Airport",
      status: "available",
      assignedTo: null,
      daysAssigned: 0,
      addedBy: "Sarah Manager",
      addedDate: "2024-01-05",
      lastUpdate: "1 day ago",
      totalBookings: 32,
      totalRevenue: "AED 25,600",
      maintenanceDue: "2024-03-01",
      fuelLevel: 100,
      mileage: 8900
    },
    {
      id: "CAR003",
      name: "Rolls Royce Ghost",
      image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=300&h=200&fit=crop",
      location: "Maintenance Center",
      status: "maintenance",
      assignedTo: null,
      daysAssigned: 0,
      addedBy: "John Admin",
      addedDate: "2024-01-01",
      lastUpdate: "3 hours ago",
      totalBookings: 28,
      totalRevenue: "AED 61,600",
      maintenanceDue: "2024-01-20",
      fuelLevel: 0,
      mileage: 15200
    },
    {
      id: "CAR004",
      name: "Ferrari 488 GTB",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=300&h=200&fit=crop",
      location: "Dubai Marina",
      status: "in_use",
      assignedTo: "Sarah Johnson",
      daysAssigned: 1,
      addedBy: "John Admin",
      addedDate: "2024-01-01",
      lastUpdate: "30 minutes ago",
      totalBookings: 38,
      totalRevenue: "AED 68,400",
      maintenanceDue: "2024-02-28",
      fuelLevel: 70,
      mileage: 11200
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in_use":
        return "bg-blue-100 text-blue-800";
      case "available":
        return "bg-green-100 text-green-800";
      case "maintenance":
        return "bg-yellow-100 text-yellow-800";
      case "reserved":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "in_use":
        return <Clock className="h-4 w-4" />;
      case "available":
        return <CheckCircle className="h-4 w-4" />;
      case "maintenance":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Car className="h-4 w-4" />;
    }
  };

  const filteredFleet = fleetData.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         car.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         car.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || car.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const fleetStats = {
    total: fleetData.length,
    available: fleetData.filter(c => c.status === "available").length,
    inUse: fleetData.filter(c => c.status === "in_use").length,
    maintenance: fleetData.filter(c => c.status === "maintenance").length
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-playfair text-3xl font-bold">Fleet Management</h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive fleet overview with real-time tracking and management
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button size="sm" className="bg-gold hover:bg-gold-dark text-gold-foreground">
            <Plus className="mr-2 h-4 w-4" />
            Add Vehicle
          </Button>
        </div>
      </div>

      {/* Fleet Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Fleet</p>
                <p className="text-2xl font-bold">{fleetStats.total}</p>
              </div>
              <Car className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Available</p>
                <p className="text-2xl font-bold text-green-600">{fleetStats.available}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">In Use</p>
                <p className="text-2xl font-bold text-blue-600">{fleetStats.inUse}</p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Maintenance</p>
                <p className="text-2xl font-bold text-yellow-600">{fleetStats.maintenance}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="shadow-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by car name, ID, or location..."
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
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="in_use">In Use</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="reserved">Reserved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Fleet Table */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-playfair">Fleet Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredFleet.map((car) => (
              <div key={car.id} className="border rounded-lg p-6 hover:bg-muted/30 transition-colors">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="lg:w-64">
                    <img 
                      src={car.image} 
                      alt={car.name}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{car.name}</h3>
                        <p className="text-sm text-muted-foreground">ID: {car.id}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(car.status)}
                        <Badge className={getStatusColor(car.status)}>
                          {car.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span><strong>Location:</strong> {car.location}</span>
                        </div>
                        {car.assignedTo && (
                          <div className="flex items-center gap-2 text-sm">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span><strong>Assigned to:</strong> {car.assignedTo}</span>
                          </div>
                        )}
                        {car.daysAssigned > 0 && (
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span><strong>Days assigned:</strong> {car.daysAssigned}</span>
                          </div>
                        )}
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Car className="h-4 w-4 text-muted-foreground" />
                          <span><strong>Total bookings:</strong> {car.totalBookings}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Activity className="h-4 w-4 text-muted-foreground" />
                          <span><strong>Revenue:</strong> {car.totalRevenue}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Settings className="h-4 w-4 text-muted-foreground" />
                          <span><strong>Mileage:</strong> {car.mileage.toLocaleString()} km</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <span><strong>Fuel level:</strong> {car.fuelLevel}%</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span><strong>Added by:</strong> {car.addedBy}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span><strong>Last update:</strong> {car.lastUpdate}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <MapPin className="mr-2 h-4 w-4" />
                        Track Location
                      </Button>
                      <Button variant="outline" size="sm">
                        <Settings className="mr-2 h-4 w-4" />
                        Manage
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminFleetManagement;
