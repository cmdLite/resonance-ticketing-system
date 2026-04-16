import React from 'react';
import { Crown, Star, ShieldCheck, Gift, ArrowRight, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export const VIPExperiences: React.FC = () => {
  const tiers = [
    {
      name: "Gold Circle",
      price: "250",
      color: "from-yellow-500/20 to-amber-500/20",
      borderColor: "border-amber-500/30",
      textColor: "text-amber-400",
      features: [
        "Priority Pit Access",
        "Dedicated VIP Entrance",
        "Souvenir Laminate",
        "Merchandise Discount"
      ]
    },
    {
      name: "Sapphire Lounge",
      price: "500",
      featured: true,
      color: "from-blue-600/20 to-indigo-600/20",
      borderColor: "border-blue-500/50",
      textColor: "text-blue-400",
      features: [
        "All Gold Circle Benefits",
        "Climate Controlled Lounge",
        "Premium All-Inclusive Bar",
        "Private Restrooms",
        "Reserved Balcony View"
      ]
    },
    {
      name: "Resonance Elite",
      price: "1,200",
      color: "from-purple-600/20 to-pink-600/20",
      borderColor: "border-purple-500/30",
      textColor: "text-purple-400",
      features: [
        "All Sapphire Lounge Benefits",
        "Meet & Greet Opportunity",
        "Backstage Tour",
        "Luxury Shuttle Service",
        "On-Stage Viewing Access"
      ]
    }
  ];

  return (
    <div className="py-16 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-40 left-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] -z-10 rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-0 w-[600px] h-[600px] bg-secondary/10 blur-[150px] -z-10 rounded-full"></div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm uppercase tracking-widest font-bold">Resonance Exclusive</Badge>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            Elevate Your <br />
            <span className="gradient-text">Experience</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Beyond the front row. Discover our curated collection of luxury hospitality and once-in-a-lifetime access.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {tiers.map((tier) => (
            <Card 
              key={tier.name} 
              className={`relative overflow-hidden border-2 flex flex-col p-1 bg-slate-900/40 ${tier.borderColor} ${tier.featured ? 'scale-105 z-10' : ''}`}
            >
              {tier.featured && (
                <div className="absolute top-0 right-0 bg-blue-500 text-white text-[10px] uppercase font-black px-3 py-1 rounded-bl-lg tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className={`p-8 rounded-2xl bg-gradient-to-br ${tier.color} flex-grow flex flex-col`}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className={`text-2xl font-black mb-1 ${tier.textColor}`}>{tier.name}</h3>
                    <div className="flex items-baseline">
                      <span className="text-4xl font-black text-white">${tier.price}</span>
                      <span className="text-slate-400 text-sm ml-2">/ event</span>
                    </div>
                  </div>
                  {tier.name === "Resonance Elite" ? <Crown className="h-8 w-8 text-purple-400" /> : <Star className={`h-8 w-8 ${tier.textColor}`} />}
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-center text-slate-300">
                      <ShieldCheck className={`h-5 w-5 mr-3 flex-shrink-0 ${tier.textColor}`} />
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant={tier.featured ? "primary" : "outline"}
                  className={`w-full py-6 font-bold text-lg group ${tier.featured ? 'bg-blue-600 hover:bg-blue-700 border-blue-600' : ''}`}
                >
                  Join the Waitlist
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Crown, title: "Luxury Lounges", desc: "Access to climate-controlled private spaces with premium amenities." },
            { icon: Gift, title: "Exclusive Merch", desc: "Limited edition tour items only available to our VIP members." },
            { icon: Zap, title: "Fast-Track", desc: "Skip every line from entry to concessions with your VIP pass." },
            { icon: ShieldCheck, title: "Dedicated Support", desc: "24/7 personal concierge for all your event-related needs." },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group">
              <div className="p-3 bg-primary/10 rounded-2xl w-fit mb-6 group-hover:bg-primary/20 transition-colors">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
