import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchEvents, type Event } from '../mock/api';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Calendar, MapPin, Ticket } from 'lucide-react';

export const Home: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents().then(data => {
      setEvents(data);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-48">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/20 blur-[120px] rounded-full -z-10 opacity-30 animate-pulse"></div>
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-secondary/10 blur-[100px] rounded-full -z-10 opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <Badge variant="secondary" className="mb-6 animate-float">New: Exclusive VIP Access</Badge>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-tight">
            Hear the <br />
            <span className="gradient-text">Future of Sound</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
            Resonance is the world's most advanced ticketing system for extreme demand concerts. No bots, no crashes, just pure thrill.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/festivals">
              <Button size="lg" className="px-10 h-16 text-lg glow-primary w-full sm:w-auto">
                Explore Festivals
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-10 h-16 text-lg hover:border-white/20">
              How it Works
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Trending Now</h2>
            <p className="text-slate-400">The most sought-after tickets this week.</p>
          </div>
          <Button variant="ghost" className="hidden sm:flex">View all</Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map(event => (
              <Card key={event.id} hoverable className="flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {event.tags.map(tag => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-slate-400 text-sm">
                      <Calendar className="h-4 w-4 mr-2 text-primary" />
                      {new Date(event.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="flex items-center text-slate-400 text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-primary" />
                      {event.location}
                    </div>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-white">${event.price}</span>
                      <span className="text-slate-400 text-sm block">Starting from</span>
                    </div>
                    <Link to={`/event/${event.id}`}>
                      <Button variant="primary">
                        <Ticket className="h-4 w-4 mr-2" />
                        Get Tickets
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
