"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Minus, UtensilsCrossed } from "lucide-react";

const menuItems = [
  {
    id: 1,
    name: "Continental Breakfast",
    price: 450,
    category: "Breakfast",
    description: "Eggs, toast, bacon, fresh juice",
  },
  {
    id: 2,
    name: "Indian Thali",
    price: 350,
    category: "Lunch",
    description: "Dal, rice, roti, sabzi, raita",
  },
  {
    id: 3,
    name: "Butter Chicken",
    price: 420,
    category: "Dinner",
    description: "Creamy tomato-based curry with chicken",
  },
  {
    id: 4,
    name: "Paneer Tikka",
    price: 280,
    category: "Starters",
    description: "Grilled cottage cheese with spices",
  },
  {
    id: 5,
    name: "Fresh Fruit Salad",
    price: 180,
    category: "Desserts",
    description: "Seasonal fruits with honey",
  },
  {
    id: 6,
    name: "Masala Chai",
    price: 60,
    category: "Beverages",
    description: "Traditional Indian spiced tea",
  },
];

interface FoodOrderingProps {
  onOrderUpdate?: (items: { [key: number]: number }) => void;
}

export function FoodOrdering({ onOrderUpdate }: FoodOrderingProps) {
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  const updateQuantity = (id: number, delta: number) => {
    setQuantities((prev) => {
      const newQty = Math.max(0, (prev[id] || 0) + delta);
      const updated = { ...prev, [id]: newQty };
      if (onOrderUpdate) {
        onOrderUpdate(updated);
      }
      return updated;
    });
  };

  const totalItems = Object.values(quantities).reduce((sum, qty) => sum + qty, 0);
  const totalAmount = menuItems.reduce(
    (sum, item) => sum + (quantities[item.id] || 0) * item.price,
    0
  );

  return (
    <section id="food" className="py-16 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Food Ordering</h2>
          <p className="text-muted-foreground">
            Order delicious meals directly to your room from our in-house restaurant.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {menuItems.map((item) => (
            <Card key={item.id} className="border border-border">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground">
                      {item.category}
                    </span>
                    <CardTitle className="text-base mt-2">{item.name}</CardTitle>
                  </div>
                  <span className="text-lg font-bold text-primary">₹{item.price}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, -1)}
                      disabled={!quantities[item.id]}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center font-medium">
                      {quantities[item.id] || 0}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {quantities[item.id] > 0 && (
                    <span className="text-sm font-medium text-primary">
                      ₹{(quantities[item.id] || 0) * item.price}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        {totalItems > 0 && (
          <Card className="mt-8 border border-border bg-muted">
            <CardContent className="py-4">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                  <UtensilsCrossed className="w-5 h-5 text-primary" />
                  <span className="font-medium">
                    {totalItems} item{totalItems > 1 ? "s" : ""} selected
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold">Total: ₹{totalAmount.toLocaleString()}</span>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    Add to Bill
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}
