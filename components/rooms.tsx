import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bed, Users, Wifi, Coffee, Bath, CheckCircle } from "lucide-react";

const rooms = [
  {
    id: 1,
    name: "Executive Double",
    type: "Double Occupancy",
    price: 4500,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    beds: "1 King Bed",
    guests: 2,
    amenities: ["Free WiFi", "Breakfast", "Private Bath"],
    description: "Spacious room with modern amenities and city view.",
    available: 5,
  },
  {
    id: 2,
    name: "Standard Double",
    type: "Double Occupancy",
    price: 2800,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80",
    beds: "1 Queen Bed",
    guests: 2,
    amenities: ["Free WiFi", "Private Bath"],
    description: "Comfortable room perfect for couples or solo travelers.",
    available: 8,
  },
  {
    id: 3,
    name: "Executive Single",
    type: "Single Occupancy",
    price: 3200,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80",
    beds: "1 King Bed",
    guests: 1,
    amenities: ["Free WiFi", "Breakfast", "Private Bath"],
    description: "Premium single room with work desk and amenities.",
    available: 3,
  },
  {
    id: 4,
    name: "Standard Single",
    type: "Single Occupancy",
    price: 1800,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80",
    beds: "1 Single Bed",
    guests: 1,
    amenities: ["Free WiFi", "Private Bath"],
    description: "Budget-friendly room with all essential amenities.",
    available: 12,
  },
];

export function Rooms() {
  return (
    <section id="rooms" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-foreground mb-3">Our Rooms</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Choose from our selection of comfortable and well-appointed rooms designed 
            to make your stay memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {rooms.map((room) => (
            <Card key={room.id} className="overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-[4/3] relative">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded ${
                    room.available > 5 
                      ? "bg-primary/90 text-primary-foreground" 
                      : room.available > 0 
                        ? "bg-accent/90 text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}>
                    {room.available > 0 ? `${room.available} Available` : "Fully Booked"}
                  </span>
                </div>
              </div>
              <CardHeader className="pb-3 pt-5">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-semibold text-foreground">{room.name}</h3>
                </div>
                <span className="text-xs text-muted-foreground">{room.type}</span>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{room.description}</p>
              </CardHeader>
              <CardContent className="pb-3">
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1.5">
                    <Bed className="w-4 h-4" />
                    <span>{room.beds}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4" />
                    <span>{room.guests} Guest{room.guests > 1 ? "s" : ""}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {room.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="inline-flex items-center gap-1 text-xs bg-muted px-2.5 py-1 rounded-full"
                    >
                      {amenity === "Free WiFi" && <Wifi className="w-3 h-3" />}
                      {amenity === "Breakfast" && <Coffee className="w-3 h-3" />}
                      {amenity === "Private Bath" && <Bath className="w-3 h-3" />}
                      {amenity}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex items-center justify-between pt-4 pb-5 border-t border-border">
                <div>
                  <span className="text-xl font-bold text-primary">₹{room.price.toLocaleString()}</span>
                  <span className="text-sm text-muted-foreground"> / night</span>
                </div>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                  <a href="#booking">Book Now</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
