import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { LoginForm } from "@/components/auth/LoginForm";

// Layouts
import { ClientLayout } from "@/components/client/ClientLayout";
import AdminLayout from "@/layouts/AdminLayout";
import CustomerDashboardLayout from "@/layouts/CustomerDashboardLayout";

// Client Pages
import HomePage from "@/pages/client/HomePage";
import CarsPage from "@/pages/client/CarsPage";
import CarDetailPage from "@/pages/client/CarDetailPage";
import ToursPage from "@/pages/client/ToursPage";
import TourDetailPage from "@/pages/client/TourDetailPage";
import ServicesPage from "@/pages/client/ServicesPage";
import GalleryPage from "@/pages/client/GalleryPage";
import AboutPage from "@/pages/client/AboutPage";
import ContactPage from "@/pages/client/ContactPage";
import BlogPage from "@/pages/client/BlogPage";
import BlogPostPage from "@/pages/client/BlogPostPage";
import BookingPage from "@/pages/client/BookingPage";
import TestimonialsPage from "@/pages/client/TestimonialsPage";
import FAQPage from "@/pages/client/FAQPage";
import PrivacyPage from "@/pages/client/PrivacyPage";
import TermsPage from "@/pages/client/TermsPage";

// Customer Dashboard Pages
import CustomerDashboard from "@/pages/customer/CustomerDashboard";
import CustomerBookings from "@/pages/customer/CustomerBookings";
import CustomerProfile from "@/pages/customer/CustomerProfile";
import CustomerPayments from "@/pages/customer/CustomerPayments";
import CustomerReviews from "@/pages/customer/CustomerReviews";
import CustomerFavorites from "@/pages/customer/CustomerFavorites";
import CustomerHistory from "@/pages/customer/CustomerHistory";

// Admin Pages
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminCars from "@/pages/admin/AdminCars";
import AdminTours from "@/pages/admin/AdminTours";
import AdminBookings from "@/pages/admin/AdminBookings";
import AdminUsers from "@/pages/admin/AdminUsers";
import AdminBlog from "@/pages/admin/AdminBlog";
import AdminGallery from "@/pages/admin/AdminGallery";
import AdminTestimonials from "@/pages/admin/AdminTestimonials";
import AdminSettings from "@/pages/admin/AdminSettings";
import AdminFleetManagement from "@/pages/admin/AdminFleetManagement";

// Other Pages
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import { PreviewMode } from "@/components/PreviewMode";

function App() {
  return (
    <AuthProvider>
      <ThemeProvider defaultTheme="light" storageKey="jmt-dubai-theme">
        <Router>
          <div className="min-h-screen bg-background">
            <Routes>
              {/* Index route - redirects to home */}
              <Route path="/index" element={<Index />} />
              
              {/* Authentication Routes */}
              <Route path="/login" element={<LoginForm />} />
              <Route path="/preview" element={<PreviewMode />} />
              
              {/* Client Routes */}
              <Route path="/" element={<ClientLayout />}>
                <Route index element={<HomePage />} />
                <Route path="cars" element={<CarsPage />} />
                <Route path="cars/:id" element={<CarDetailPage />} />
                <Route path="tours" element={<ToursPage />} />
                <Route path="tours/:id" element={<TourDetailPage />} />
                <Route path="services" element={<ServicesPage />} />
                <Route path="gallery" element={<GalleryPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="blog" element={<BlogPage />} />
                <Route path="blog/:slug" element={<BlogPostPage />} />
                <Route path="booking" element={<BookingPage />} />
                <Route path="testimonials" element={<TestimonialsPage />} />
                <Route path="faq" element={<FAQPage />} />
                <Route path="privacy" element={<PrivacyPage />} />
                <Route path="terms" element={<TermsPage />} />
              </Route>

              {/* Customer Dashboard Routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute requiredRole="customer">
                  <CustomerDashboardLayout />
                </ProtectedRoute>
              }>
                <Route index element={<CustomerDashboard />} />
                <Route path="bookings" element={<CustomerBookings />} />
                <Route path="profile" element={<CustomerProfile />} />
                <Route path="payments" element={<CustomerPayments />} />
                <Route path="reviews" element={<CustomerReviews />} />
                <Route path="favorites" element={<CustomerFavorites />} />
                <Route path="history" element={<CustomerHistory />} />
                <Route path="notifications" element={<div className="p-8 text-center">Notifications page coming soon</div>} />
                <Route path="support" element={<div className="p-8 text-center">Support page coming soon</div>} />
                <Route path="help" element={<div className="p-8 text-center">Help page coming soon</div>} />
                <Route path="settings" element={<div className="p-8 text-center">Settings page coming soon</div>} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminLayout />
                </ProtectedRoute>
              }>
                <Route index element={<AdminDashboard />} />
                <Route path="fleet" element={<AdminFleetManagement />} />
                <Route path="cars" element={<AdminCars />} />
                <Route path="tours" element={<AdminTours />} />
                <Route path="bookings" element={<AdminBookings />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="analytics" element={<div className="p-8 text-center">Analytics page coming soon</div>} />
                <Route path="payments" element={<div className="p-8 text-center">Payments page coming soon</div>} />
                <Route path="reports" element={<div className="p-8 text-center">Reports page coming soon</div>} />
                <Route path="blog" element={<AdminBlog />} />
                <Route path="gallery" element={<AdminGallery />} />
                <Route path="testimonials" element={<AdminTestimonials />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="security" element={<div className="p-8 text-center">Security page coming soon</div>} />
                <Route path="notifications" element={<div className="p-8 text-center">Notifications page coming soon</div>} />
                <Route path="database" element={<div className="p-8 text-center">Database page coming soon</div>} />
              </Route>

              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Toaster />
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;