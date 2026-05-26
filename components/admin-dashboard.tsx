import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarCheck, DoorOpen, IndianRupee, TrendingUp, Circle } from "lucide-react";

const stats = [
  {
    title: "Total Bookings",
    value: "156",
    description: "This month",
    icon: CalendarCheck,
    trend: "+12%",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Available Rooms",
    value: "24",
    description: "Out of 50 rooms",
    icon: DoorOpen,
    trend: "48%",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    title: "Revenue",
    value: "₹8,45,600",
    description: "This month",
    icon: IndianRupee,
    trend: "+18%",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Occupancy Rate",
    value: "78%",
    description: "Average this week",
    icon: TrendingUp,
    trend: "+5%",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
];

const recentBookings = [
  { id: "GH202401001", guest: "Rahul Sharma", room: "Executive Double", checkIn: "15 Jan 2024", status: "Confirmed", occupancy: "Checked In" },
  { id: "GH202401002", guest: "Priya Patel", room: "Standard Single", checkIn: "16 Jan 2024", status: "Pending", occupancy: "Awaiting" },
  { id: "GH202401003", guest: "Amit Kumar", room: "Executive Single", checkIn: "16 Jan 2024", status: "Confirmed", occupancy: "Checked In" },
  { id: "GH202401004", guest: "Sneha Gupta", room: "Standard Double", checkIn: "17 Jan 2024", status: "Confirmed", occupancy: "Awaiting" },
  { id: "GH202401005", guest: "Vikram Singh", room: "Executive Double", checkIn: "18 Jan 2024", status: "Pending", occupancy: "Awaiting" },
];

export function AdminDashboard() {
  return (
    <section id="admin" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-foreground mb-3">Admin Dashboard</h2>
          <p className="text-muted-foreground leading-relaxed">
            Overview of hotel performance and recent bookings.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat) => (
            <Card key={stat.title} className="border border-border shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2.5 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-primary font-medium bg-primary/10 px-1.5 py-0.5 rounded">{stat.trend}</span>
                  <span className="text-xs text-muted-foreground">{stat.description}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Bookings Table */}
        <Card className="border border-border shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-border bg-muted/50">
                    <th className="text-left py-3.5 px-4 font-semibold text-foreground">Booking ID</th>
                    <th className="text-left py-3.5 px-4 font-semibold text-foreground">Guest Name</th>
                    <th className="text-left py-3.5 px-4 font-semibold text-foreground">Room Type</th>
                    <th className="text-left py-3.5 px-4 font-semibold text-foreground">Check-in</th>
                    <th className="text-left py-3.5 px-4 font-semibold text-foreground">Status</th>
                    <th className="text-left py-3.5 px-4 font-semibold text-foreground">Occupancy</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking, index) => (
                    <tr 
                      key={booking.id} 
                      className={`border-b border-border last:border-0 hover:bg-muted/30 transition-colors ${
                        index % 2 === 0 ? "bg-background" : "bg-muted/20"
                      }`}
                    >
                      <td className="py-3.5 px-4 font-mono text-sm font-medium text-foreground">{booking.id}</td>
                      <td className="py-3.5 px-4 text-foreground">{booking.guest}</td>
                      <td className="py-3.5 px-4 text-muted-foreground">{booking.room}</td>
                      <td className="py-3.5 px-4 text-muted-foreground">{booking.checkIn}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                            booking.status === "Confirmed"
                              ? "bg-primary/10 text-primary border border-primary/20"
                              : "bg-accent/10 text-accent border border-accent/20"
                          }`}
                        >
                          <Circle className={`w-2 h-2 ${
                            booking.status === "Confirmed" ? "fill-primary" : "fill-accent"
                          }`} />
                          {booking.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-medium ${
                            booking.occupancy === "Checked In"
                              ? "bg-primary/5 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {booking.occupancy}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
