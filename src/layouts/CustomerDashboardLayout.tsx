import { Outlet } from "react-router-dom";
import { CustomerSidebar } from "@/components/customer/CustomerSidebar";
import { CustomerHeader } from "@/components/customer/CustomerHeader";

const CustomerDashboardLayout = () => {
  return (
    <div className="min-h-screen flex w-full bg-muted/30">
      <CustomerSidebar />
      
      <div className="flex-1 flex flex-col">
        <CustomerHeader />
        
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default CustomerDashboardLayout;
