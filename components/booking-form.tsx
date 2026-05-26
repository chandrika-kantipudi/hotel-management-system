"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarDays, User, Phone, Hash } from "lucide-react";

const roomTypes = [
  { value: "executive-double", label: "Executive Double", price: "₹4,500/night" },
  { value: "standard-double", label: "Standard Double", price: "₹2,800/night" },
  { value: "executive-single", label: "Executive Single", price: "₹3,200/night" },
  { value: "standard-single", label: "Standard Single", price: "₹1,800/night" },
];

function generateBookingId() {
  const prefix = "GH";
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 100).toString().padStart(2, "0");
  return `${prefix}${timestamp}${random}`;
}

interface BookingFormProps {
  onBookingComplete?: (booking: {
    bookingId: string;
    name: string;
    phone: string;
    roomType: string;
    checkIn: string;
    checkOut: string;
  }) => void;
}

export function BookingForm({ onBookingComplete }: BookingFormProps) {
  const [bookingId, setBookingId] = useState("");

useEffect(() => {
  setBookingId(generateBookingId());
}, []);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    roomType: "",
    checkIn: "",
    checkOut: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onBookingComplete) {
      onBookingComplete({ ...formData, bookingId });
    }
    alert(`Booking submitted successfully!\n\nBooking ID: ${bookingId}\n\nCheck the billing section below.`);
  };

  const selectedRoom = roomTypes.find(r => r.value === formData.roomType);

  return (
    <section id="booking" className="py-20 bg-muted">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-3">Book Your Stay</h2>
          <p className="text-muted-foreground leading-relaxed">
            Fill in the details below to reserve your room at Grand Horizon Hotel.
          </p>
        </div>

        <Card className="border border-border shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <CalendarDays className="w-5 h-5 text-primary" />
              Reservation Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Booking ID Display */}
              <div className="bg-muted/50 border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 text-sm">
                  <Hash className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Booking ID:</span>
                  <span className="font-mono font-semibold text-foreground">{bookingId}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Full Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      className="pl-10"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Phone Number
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      className="pl-10"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Room Type */}
              <div className="space-y-2">
                <Label htmlFor="roomType" className="text-sm font-medium">Room Type</Label>
                <Select
                  value={formData.roomType}
                  onValueChange={(value) => setFormData({ ...formData, roomType: value })}
                  required
                >
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select a room type" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomTypes.map((room) => (
                      <SelectItem key={room.value} value={room.value}>
                        <span className="flex items-center justify-between gap-4">
                          <span>{room.label}</span>
                          <span className="text-muted-foreground text-sm">{room.price}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedRoom && (
                  <p className="text-sm text-primary font-medium mt-1">
                    Selected: {selectedRoom.label} - {selectedRoom.price}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Check-in Date */}
                <div className="space-y-2">
                  <Label htmlFor="checkIn" className="text-sm font-medium">Check-in Date</Label>
                  <Input
                    id="checkIn"
                    type="date"
                    className="h-11"
                    value={formData.checkIn}
                    onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                    required
                  />
                </div>

                {/* Check-out Date */}
                <div className="space-y-2">
                  <Label htmlFor="checkOut" className="text-sm font-medium">Check-out Date</Label>
                  <Input
                    id="checkOut"
                    type="date"
                    className="h-11"
                    value={formData.checkOut}
                    onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-base font-medium"
              >
                Confirm Booking
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
