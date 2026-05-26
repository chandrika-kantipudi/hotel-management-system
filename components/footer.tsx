import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Hotel Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">GH</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Grand Horizon</h3>
                <p className="text-xs text-background/70">Hotel & Resort</p>
              </div>
            </div>
            <p className="text-sm text-background/80 leading-relaxed">
              Experience luxury and comfort at Grand Horizon Hotel. Your perfect getaway destination in the heart of Vijayawada.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-5 text-background">Contact Us</h4>
            <ul className="space-y-3.5 text-sm text-background/80">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>info@grandhorizon.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>MG Road, Vijayawada, Andhra Pradesh 520001, India</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-5 text-background">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-background/80">
              <li>
                <a href="#rooms" className="hover:text-background transition-colors">
                  Our Rooms
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-background transition-colors">
                  Book Now
                </a>
              </li>
              <li>
                <a href="#food" className="hover:text-background transition-colors">
                  Restaurant
                </a>
              </li>
              <li>
                <a href="#billing" className="hover:text-background transition-colors">
                  Billing
                </a>
              </li>
              <li>
                <a href="#admin" className="hover:text-background transition-colors">
                  Admin Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-5 text-background">Business Hours</h4>
            <ul className="space-y-2.5 text-sm text-background/80">
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>Reception: 24/7</span>
              </li>
              <li className="pl-7">Restaurant: 7:00 AM - 11:00 PM</li>
              <li className="pl-7">Room Service: 24/7</li>
              <li className="pl-7">Check-in: 2:00 PM onwards</li>
              <li className="pl-7">Check-out: Before 12:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-10 pt-8 text-center">
          <p className="text-sm text-background/70">
            © 2024 Grand Horizon Hotel. All rights reserved.
          </p>
          <p className="text-xs text-background/50 mt-2">
            Designed and developed by chandrika Sai Kantipudi
          </p>
        </div>
      </div>
    </footer>
  );
}
