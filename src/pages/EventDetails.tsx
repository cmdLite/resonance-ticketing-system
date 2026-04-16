import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchEventById, type Event, joinQueue } from "../mock/api";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { useTicket } from "../context/TicketContext";
import { Calendar, MapPin, Info, ArrowRight } from "lucide-react";

export const EventDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setCartEvent } = useTicket();

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [joinLoading, setJoinLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchEventById(id).then((data) => {
        if (data) setEvent(data);
        setLoading(false);
      });
    }
  }, [id]);

  const handleJoinQueue = async () => {
    if (!event) return;
    setJoinLoading(true);
    try {
      const { queueId } = await joinQueue(event.id);
      setCartEvent(event);
      navigate(`/queue/${event.id}?q=${queueId}`);
    } catch (e) {
      console.error(e);
    } finally {
      setJoinLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!event) {
    return <div className="text-center py-20 text-xl">Event not found.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 blur-[100px] rounded-full -z-10 animate-pulse"></div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="sticky top-24">
          <div className="rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/20 border border-white/10 group">
            <img
              src={event.imageUrl}
              alt={event.title}
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
        <div className="pt-4">
          <div className="flex flex-wrap gap-2 mb-8">
            {event.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="px-4 py-1">
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight tracking-tight">
            {event.title}
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <div className="flex items-center p-4 rounded-2xl bg-surface/40 border border-white/5">
              <div className="p-3 bg-primary/10 rounded-xl mr-4">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Date</p>
                <p className="text-white font-semibold">
                  {new Date(event.date).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center p-4 rounded-2xl bg-surface/40 border border-white/5">
              <div className="p-3 bg-secondary/10 rounded-xl mr-4">
                <MapPin className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Location</p>
                <p className="text-white font-semibold">{event.location}</p>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-3xl mb-10 border-white/5">
            <h3 className="text-xl font-bold text-white mb-4">Experience Highlights</h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              {event.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-surface/60 p-8 rounded-3xl border border-white/10 glow-primary/10">
            <div>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Total inclusive price</p>
              <div className="flex items-baseline gap-2">
                <p className="text-4xl font-black text-white">${event.price}</p>
                <p className="text-slate-500 line-through text-lg animate-pulse">$240.00</p>
              </div>
            </div>
            <Button
              size="lg"
              onClick={handleJoinQueue}
              disabled={joinLoading}
              className="gap-3 h-16 px-12 text-lg glow-primary w-full sm:w-auto"
            >
              {joinLoading ? "Securing Spot..." : "Get Tickets"}
              {!joinLoading && <ArrowRight className="h-6 w-6" />}
            </Button>
          </div>

          <div className="mt-6 flex items-center justify-center sm:justify-start text-sm text-slate-400 gap-3 px-4">
            <div className="p-1 bg-secondary/20 rounded-full">
              <Info className="h-4 w-4 text-secondary" />
            </div>
            <p>Smart Queueing enabled. You'll enter a virtual waiting room.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
