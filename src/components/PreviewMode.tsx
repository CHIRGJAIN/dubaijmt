import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Eye, 
  Shield, 
  Car, 
  User, 
  Key,
  Copy,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/components/ui/use-toast';

export const PreviewMode = () => {
  const { login, isAuthenticated, user, token } = useAuth();
  const [copiedToken, setCopiedToken] = useState(false);

  const demoCredentials = {
    admin: { email: 'admin@jmtdubai.com', password: 'password123' },
    customer: { email: 'customer@example.com', password: 'password123' }
  };

  const handleQuickLogin = async (role: 'admin' | 'customer') => {
    const creds = demoCredentials[role];
    const success = await login(creds.email, creds.password, role);
    
    if (success) {
      toast({
        title: "Login Successful!",
        description: `You are now logged in as ${role}. Redirecting to dashboard...`,
      });
    } else {
      toast({
        title: "Login Failed",
        description: "Please check your credentials and try again.",
        variant: "destructive"
      });
    }
  };

  const copyToken = () => {
    if (token) {
      navigator.clipboard.writeText(token);
      setCopiedToken(true);
      toast({
        title: "Token Copied!",
        description: "Authentication token copied to clipboard.",
      });
      setTimeout(() => setCopiedToken(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl shadow-elegant">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center">
              <span className="text-primary font-bold text-lg">JMT</span>
            </div>
            <div>
              <h1 className="font-playfair font-bold text-xl">JMT Dubai</h1>
              <p className="text-xs text-muted-foreground">Car Rentals & Tours</p>
            </div>
          </div>
          <CardTitle className="font-playfair text-3xl">Dashboard Preview Mode</CardTitle>
          <CardDescription className="text-lg">
            Test the comprehensive admin and customer dashboards with secure authentication
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="admin">Admin Dashboard</TabsTrigger>
              <TabsTrigger value="customer">Customer Dashboard</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="mt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-blue-600" />
                      Admin Dashboard
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Comprehensive fleet management with real-time tracking, analytics, and operational controls.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Fleet Management & Real-time Tracking</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Advanced Analytics & Reports</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>User Management & Security</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Booking Management & Notifications</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Button 
                        onClick={() => handleQuickLogin('admin')}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        <Shield className="mr-2 h-4 w-4" />
                        Quick Login as Admin
                      </Button>
                      <Button 
                        variant="outline"
                        className="w-full"
                        onClick={() => window.location.href = '/admin'}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        Direct Admin Access
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5 text-gold" />
                      Customer Dashboard
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Personal booking management with recommendations and profile controls.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Booking History & Management</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Personalized Recommendations</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Profile & Payment Management</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Support & Notifications</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Button 
                        onClick={() => handleQuickLogin('customer')}
                        className="w-full bg-gold hover:bg-gold-dark text-gold-foreground"
                      >
                        <User className="mr-2 h-4 w-4" />
                        Quick Login as Customer
                      </Button>
                      <Button 
                        variant="outline"
                        className="w-full"
                        onClick={() => window.location.href = '/dashboard'}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        Direct Customer Access
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {isAuthenticated && (
                <Card className="border-green-200 bg-green-50">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                      <div>
                        <h3 className="font-semibold text-green-800">Successfully Authenticated!</h3>
                        <p className="text-sm text-green-600">
                          Logged in as <strong>{user?.name}</strong> ({user?.role})
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <Badge className="bg-green-100 text-green-800">
                        <Key className="mr-1 h-3 w-3" />
                        Token Active
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={copyToken}
                        className="text-green-700 border-green-300"
                      >
                        {copiedToken ? (
                          <>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="mr-2 h-4 w-4" />
                            Copy Token
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="admin" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    Admin Dashboard Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold">Fleet Management</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Real-time car location tracking</li>
                        <li>• Assignment history and duration tracking</li>
                        <li>• Maintenance scheduling and alerts</li>
                        <li>• Fuel level and mileage monitoring</li>
                        <li>• Revenue and booking analytics per vehicle</li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold">Analytics & Reports</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Fleet usage statistics</li>
                        <li>• Revenue tracking and trends</li>
                        <li>• Customer behavior analytics</li>
                        <li>• Exportable reports and data</li>
                        <li>• Performance metrics dashboard</li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold">User Management</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Customer and admin user management</li>
                        <li>• Role-based access control</li>
                        <li>• Activity logs and audit trails</li>
                        <li>• Security settings and permissions</li>
                        <li>• Token-based authentication</li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold">Operations</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Booking management and approval</li>
                        <li>• Payment processing and tracking</li>
                        <li>• Notification center</li>
                        <li>• Support ticket management</li>
                        <li>• System settings and configuration</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t space-y-3">
                    <Button 
                      onClick={() => handleQuickLogin('admin')}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      size="lg"
                    >
                      <Shield className="mr-2 h-5 w-5" />
                      Quick Login as Admin
                    </Button>
                    <Button 
                      variant="outline"
                      className="w-full"
                      onClick={() => window.location.href = '/admin'}
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      Direct Admin Dashboard Access
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="customer" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-gold" />
                    Customer Dashboard Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold">Booking Management</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Current and upcoming bookings</li>
                        <li>• Booking history and details</li>
                        <li>• Easy booking modification and cancellation</li>
                        <li>• Real-time booking status updates</li>
                        <li>• Quick rebooking options</li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold">Personalization</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Personalized car recommendations</li>
                        <li>• Favorite vehicles and preferences</li>
                        <li>• Loyalty points and rewards tracking</li>
                        <li>• Customized offers and promotions</li>
                        <li>• Usage analytics and insights</li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold">Account Management</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Profile management and settings</li>
                        <li>• Payment history and methods</li>
                        <li>• Review and rating system</li>
                        <li>• Document management</li>
                        <li>• Security and privacy settings</li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold">Support & Communication</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Direct support and chat</li>
                        <li>• Notification preferences</li>
                        <li>• Help center and FAQ</li>
                        <li>• Feedback and suggestions</li>
                        <li>• Emergency contact options</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t space-y-3">
                    <Button 
                      onClick={() => handleQuickLogin('customer')}
                      className="w-full bg-gold hover:bg-gold-dark text-gold-foreground"
                      size="lg"
                    >
                      <User className="mr-2 h-5 w-5" />
                      Quick Login as Customer
                    </Button>
                    <Button 
                      variant="outline"
                      className="w-full"
                      onClick={() => window.location.href = '/dashboard'}
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      Direct Customer Dashboard Access
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
