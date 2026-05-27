import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";
import { industries } from "@/data/industries";

export function Footer() {
  return (
    <footer className="bg-bri-navy py-16 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 mb-2">
              <img src="/bri-logo.png" alt="BRI" style={{ height: '36px', width: '36px', borderRadius: '6px' }} />
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none">Boron Rubbers India</span>
              </div>
            </div>
            <p className="text-sm text-gray-300">
              Advanced Rubber Solutions for 8 Industries. Your technical partner for precision-engineered rubber solutions since 1994.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-linkedin"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-twitter"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-facebook"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg mb-2">Quick Links</h4>
            <Link href="/" className="text-gray-300 hover:text-white transition-colors text-sm">Home</Link>
            <Link href="/about" className="text-gray-300 hover:text-white transition-colors text-sm">About Us</Link>
            <Link href="/technical-resources" className="text-gray-300 hover:text-white transition-colors text-sm">Technical Resources</Link>
            <Link href="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">Contact</Link>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg mb-2">Industries</h4>
            {industries.slice(0, 5).map(ind => (
              <Link key={ind.id} href={`/industries/${ind.slug}`} className="text-gray-300 hover:text-white transition-colors text-sm">
                {ind.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg mb-2">Contact</h4>
            <div className="flex items-start gap-3 text-sm text-gray-300">
              <Mail className="w-5 h-5 shrink-0 text-bri-primary-light" />
              <span>sales@boronrubbersindia.com</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-gray-300">
              <Phone className="w-5 h-5 shrink-0 text-bri-primary-light" />
              <span>+91 278 2445049</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-gray-300">
              <MapPin className="w-5 h-5 shrink-0 text-bri-primary-light" />
              <span>GIDC Estate, Bhavnagar, Gujarat, India 364002</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2026 Boron Rubbers India. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
