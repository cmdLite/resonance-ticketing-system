import React from 'react';
import { Ticket } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface/50 border-t border-white/5 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Ticket className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl text-white">ResonanceTix</span>
            </div>
            <p className="text-text-muted mb-6 max-w-sm">
              The premier platform for exclusive concert experiences. We handle massive scale queues so you never miss out on tickets to your favorite artist.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors">All Events</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors">Venues</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors">Genres</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors">Festivals</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors">Ticket Protection</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary transition-colors">Sell Tickets</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-text-muted">© 2026 ResonanceTix. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-text-muted hover:text-white">Privacy Policy</a>
            <a href="#" className="text-sm text-text-muted hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
