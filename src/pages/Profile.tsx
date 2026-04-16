import React from "react";
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import {
  Mail,
  Calendar,
  Settings,
  LogOut,
  Ticket,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-white mb-4">
          Please log in to view your profile
        </h2>
        <Button onClick={() => navigate("/login")}>Log In</Button>
      </div>
    );
  }

  const mockTickets = [
    {
      id: "t-992",
      event: "Cosmic Echoes Tour",
      date: "Sept 12, 2026",
      status: "Active",
      location: "Neon Arena",
      type: "GA Standing",
    },
    {
      id: "t-841",
      event: "Metropolis Jazz Night",
      date: "Oct 05, 2026",
      status: "Processing",
      location: "Underground Jazz Club",
      type: "VIP Table",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-8 text-center border-white/10 glass relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-primary/30 to-secondary/30 -z-10 opacity-50"></div>
            <div className="relative inline-block mb-4">
              <img
                src={
                  user.avatar ||
                  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop"
                }
                alt={user.name}
                className="h-24 w-24 rounded-2xl object-cover ring-4 ring-background"
              />
              <div className="absolute -bottom-2 -right-2 p-2 bg-primary rounded-lg shadow-lg">
                <Settings className="h-4 w-4 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
            <p className="text-slate-400 text-sm mb-6 flex items-center justify-center">
              <Mail className="h-3 w-3 mr-2" />
              {user.email}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
              <div className="text-center">
                <span className="block text-xl font-bold text-white">12</span>
                <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">
                  Attended
                </span>
              </div>
              <div className="text-center">
                <span className="block text-xl font-bold text-white">4</span>
                <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">
                  Upcoming
                </span>
              </div>
            </div>
          </Card>

          <div className="space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start text-slate-300 hover:text-white hover:bg-white/5 h-12"
            >
              <Settings className="h-5 w-5 mr-3" />
              Account Settings
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-slate-300 hover:text-white hover:bg-white/5 h-12"
            >
              <Calendar className="h-5 w-5 mr-3" />
              Order History
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-400/10 h-12"
              onClick={handleLogout}
            >
              <LogOut className="h-5 w-5 mr-3" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Ticket className="h-6 w-6 mr-3 text-primary" />
              My Upcoming Tickets
            </h3>

            <div className="space-y-4">
              {mockTickets.map((ticket) => (
                <Card
                  key={ticket.id}
                  className="p-0 border-white/5 bg-slate-900/40 hover:bg-slate-900/60 transition-colors overflow-hidden group"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="p-6 flex-grow">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                            {ticket.event}
                          </h4>
                          <span className="text-slate-500 text-sm font-mono uppercase tracking-widest">
                            ID: {ticket.id}
                          </span>
                        </div>
                        <Badge
                          variant={
                            ticket.status === "Active" ? "secondary" : "outline"
                          }
                          className={
                            ticket.status === "Active"
                              ? "bg-green-500/10 text-green-400 border-green-500/20"
                              : ""
                          }
                        >
                          {ticket.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center text-slate-400 text-sm">
                          <Calendar className="h-4 w-4 mr-2 text-primary" />
                          {ticket.date}
                        </div>
                        <div className="flex items-center text-slate-400 text-sm">
                          <MapPin className="h-4 w-4 mr-2 text-primary" />
                          {ticket.location}
                        </div>
                      </div>
                    </div>

                    <button className="bg-primary/10 hover:bg-primary/20 transition-colors px-6 flex items-center justify-center border-l border-white/5 group-hover:bg-primary text-white">
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>

            <Button
              variant="ghost"
              className="mt-6 text-primary hover:text-primary-hover p-0"
            >
              View all tickets and passes
            </Button>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              Payment Methods
            </h3>
            <Card className="p-6 border-dashed border-white/10 flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-10 w-14 bg-slate-800 rounded-lg flex items-center justify-center mr-4 border border-white/5">
                  <span className="text-[10px] font-black italic tracking-widest uppercase">
                    VISA
                  </span>
                </div>
                <div>
                  <p className="text-white font-medium">•••• •••• •••• 4242</p>
                  <p className="text-slate-500 text-xs uppercase font-bold tracking-widest">
                    Expires 12/28
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                Edit
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
