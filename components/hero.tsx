import { Button } from "@/components/ui/button";
import { MapPin, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-muted">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-foreground/50" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-white/80 text-sm">Premium Hotel</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 text-balance">
            Welcome to Grand Horizon Hotel
          </h1>

          <p className="text-lg text-white/95 mb-5 font-medium">
            Comfortable stays with modern hospitality and seamless booking experience.
          </p>

          <p className="text-base text-white/80 mb-6 text-pretty leading-relaxed">
            Experience luxury and comfort in the heart of the city. Our hotel offers 
            world-class amenities, exceptional dining, and unforgettable hospitality.
          </p>

          <div className="flex items-center gap-2 text-white/80 mb-8">
            <MapPin className="w-5 h-5" />
            <span>Vijayawada, Andhra Pradesh, India</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              asChild
            >
              <a href="#booking">Book Your Stay</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white"
              asChild
            >
              <a href="#rooms">View Rooms</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
