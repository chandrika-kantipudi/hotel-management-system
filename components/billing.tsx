"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Receipt, CreditCard, Smartphone, Banknote, CheckCircle, Hash } from "lucide-react";

const sampleBill = {
  bookingId: "GH202401001",
  guestName: "Rahul Sharma",
  roomCharges: {
    room: "Executive Double",
    nights: 3,
    ratePerNight: 4500,
  },
  foodOrders: [
    { name: "Continental Breakfast", qty: 2, price: 450 },
    { name: "Butter Chicken", qty: 1, price: 420 },
    { name: "Masala Chai", qty: 4, price: 60 },
  ],
  cgst: 0.06,
  sgst: 0.06,
};

export function Billing() {
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [isPaid, setIsPaid] = useState(false);

  const roomTotal = sampleBill.roomCharges.nights * sampleBill.roomCharges.ratePerNight;
  const foodTotal = sampleBill.foodOrders.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );
  const subtotal = roomTotal + foodTotal;
  const cgstAmount = subtotal * sampleBill.cgst;
  const sgstAmount = subtotal * sampleBill.sgst;
  const grandTotal = subtotal + cgstAmount + sgstAmount;

  const paymentMethods = [
    { id: "upi", label: "UPI", icon: Smartphone, description: "GPay, PhonePe, Paytm" },
    { id: "card", label: "Card", icon: CreditCard, description: "Credit / Debit Card" },
    { id: "cash", label: "Cash", icon: Banknote, description: "Pay at Reception" },
  ];

  const handlePayment = () => {
    if (selectedPayment) {
      setIsPaid(true);
    }
  };

  return (
    <section id="billing" className="py-20 bg-muted">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-3">Billing Summary</h2>
          <p className="text-muted-foreground leading-relaxed">
            Review your charges and complete your payment.
          </p>
        </div>

        <Card className="border border-border shadow-sm mb-6">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Receipt className="w-5 h-5 text-primary" />
              Invoice Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Booking Info */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Hash className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Booking ID:</span>
                  <span className="font-mono font-semibold text-foreground">{sampleBill.bookingId}</span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Guest:</span>
                  <span className="font-medium text-foreground ml-2">{sampleBill.guestName}</span>
                </div>
              </div>
            </div>

            {/* Room Charges */}
            <div>
              <h4 className="font-medium text-foreground mb-3 text-sm uppercase tracking-wide">Room Charges</h4>
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-foreground">{sampleBill.roomCharges.room}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {sampleBill.roomCharges.nights} nights × ₹{sampleBill.roomCharges.ratePerNight.toLocaleString()} per night
                    </p>
                  </div>
                  <span className="font-semibold text-foreground">₹{roomTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Food Orders */}
            <div>
              <h4 className="font-medium text-foreground mb-3 text-sm uppercase tracking-wide">Food Orders</h4>
              <div className="bg-background border border-border rounded-lg p-4 space-y-3">
                {sampleBill.foodOrders.map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">
                      {item.name} <span className="text-foreground">× {item.qty}</span>
                    </span>
                    <span className="text-foreground">₹{(item.qty * item.price).toLocaleString()}</span>
                  </div>
                ))}
                <div className="border-t border-border pt-3 flex justify-between font-medium">
                  <span className="text-muted-foreground">Food Subtotal</span>
                  <span className="text-foreground">₹{foodTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Tax Breakdown */}
            <div className="border-t border-border pt-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">CGST (6%)</span>
                <span className="text-foreground">₹{cgstAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">SGST (6%)</span>
                <span className="text-foreground">₹{sgstAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-3 border-t border-border">
                <span className="text-foreground">Grand Total</span>
                <span className="text-primary">₹{grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card className="border border-border shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Select Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            {isPaid ? (
              <div className="text-center py-10">
                <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">Payment Successful!</h3>
                <p className="text-muted-foreground">
                  Thank you for staying with us. Have a pleasant journey!
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-left hover:border-primary/50 ${
                        selectedPayment === method.id
                          ? "border-primary bg-primary/5"
                          : "border-border bg-background"
                      }`}
                    >
                      <method.icon className={`w-6 h-6 mb-2 ${
                        selectedPayment === method.id ? "text-primary" : "text-muted-foreground"
                      }`} />
                      <p className="font-medium text-foreground">{method.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{method.description}</p>
                    </button>
                  ))}
                </div>
                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-base font-medium"
                  disabled={!selectedPayment}
                  onClick={handlePayment}
                >
                  Pay ₹{grandTotal.toLocaleString()}
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
