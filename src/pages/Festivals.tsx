import React, { useEffect, useState } from 'react';
import { fetchEvents, type Event } from '../mock/api';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Calendar, MapPin, Ticket, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Festivals: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents().then(data => {
      // Filter for events with 'Festival' tag
      const festivals = data.filter(e => e.tags.some(tag => tag.toLowerCase().includes('festival')));
      setEvents(festivals);
      setLoading(false);
    });
  }, []);

  return (
    <div className="py-12">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Badge variant="secondary" className="mb-4">Summer 2026</Badge>
          <h1 className="text-5xl font-black text-white mb-4">World Class Festivals</h1>
          <p className="text-xl text-slate-400 max-w-2xl">
            From desert wonders to underground raves, explore the most iconic festivals across the globe.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-grow flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['All Genres', 'Electronic', 'Rock', 'Hip Hop', 'Jazz', 'Classical'].map(genre => (
              <button 
                key={genre}
                className="px-6 py-2 rounded-full border border-white/10 text-slate-300 hover:border-primary hover:text-primary transition-all whitespace-nowrap text-sm font-medium"
              >
                {genre}
              </button>
            ))}
          </div>
          <Button variant="outline" className="md:w-auto w-full">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map(event => (
              <Card key={event.id} hoverable className="flex flex-col h-full bg-slate-900/50">
                <div className="relative h-64 overflow-hidden">
                  <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div className="flex gap-2">
                       {event.tags.map(tag => (
                        <Badge key={tag} variant="primary" className="bg-primary/20 text-primary border-primary/20">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-4">{event.title}</h3>
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center text-slate-300">
                      <Calendar className="h-5 w-5 mr-3 text-primary" />
                      <span className="font-medium">
                        {new Date(event.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                    <div className="flex items-center text-slate-300">
                      <MapPin className="h-5 w-5 mr-3 text-primary" />
                      <span className="font-medium">{event.location}</span>
                    </div>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                    <div>
                      <span className="text-slate-400 text-xs uppercase tracking-wider font-bold mb-1 block">Starting At</span>
                      <span className="text-3xl font-black text-white">${event.price}</span>
                    </div>
                    <Link to={`/event/${event.id}`}>
                      <Button variant="primary" size="lg" className="shadow-lg shadow-primary/20">
                        <Ticket className="h-5 w-5 mr-2" />
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
            <h3 className="text-2xl font-bold text-white mb-2">No festivals found</h3>
            <p className="text-slate-400">Check back later for updated festival schedules.</p>
          </div>
        )}
      </section>
    </div>
  );
};
