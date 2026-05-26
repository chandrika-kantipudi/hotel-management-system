import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Rooms } from "@/components/rooms";
import { BookingForm } from "@/components/booking-form";
import { FoodOrdering } from "@/components/food-ordering";
import { Billing } from "@/components/billing";
import { AdminDashboard } from "@/components/admin-dashboard";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Rooms />
      <BookingForm />
      <FoodOrdering />
      <Billing />
      <AdminDashboard />
      <Footer />
    </main>
  );
}
