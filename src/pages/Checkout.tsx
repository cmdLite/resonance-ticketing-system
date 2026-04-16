import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTicket } from "../context/TicketContext";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { CheckCircle, CreditCard, ShieldCheck } from "lucide-react";

export const Checkout: React.FC = () => {
  useParams<{ id: string }>();
  const navigate = useNavigate();
  const { cartEvent, ticketCount, setTicketCount } = useTicket();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!cartEvent) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-2xl mb-4">No event selected.</h2>
        <Button onClick={() => navigate("/")}>Back to Home</Button>
      </div>
    );
  }

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  const fees = ticketCount * 15.5; // Mock fee calculation
  const subtotal = cartEvent.price * ticketCount;
  const total = subtotal + fees;

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
        <h1 className="text-4xl font-bold text-white mb-4">Tickets Secured!</h1>
        <p className="text-xl text-slate-300 mb-8">
          You are going to see{" "}
          <span className="font-bold text-primary">{cartEvent.title}</span>.
          We've emailed your tickets and receipt.
        </p>
        <Card className="p-6 mb-8 text-left bg-surface/50 border-white/5">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
            <div>
              <p className="text-sm text-slate-400">Order Number</p>
              <p className="font-mono text-white">
                #RES-{Math.random().toString(36).substring(2, 10).toUpperCase()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-400">Total Paid</p>
              <p className="font-bold text-white">${total.toFixed(2)}</p>
            </div>
          </div>
          <div className="flex space-x-4">
            <img
              src={cartEvent.imageUrl}
              alt={cartEvent.title}
              className="w-20 h-20 rounded-lg object-cover"
            />
            <div>
              <h3 className="font-bold text-white">{cartEvent.title}</h3>
              <p className="text-sm text-slate-300">
                {new Date(cartEvent.date).toLocaleDateString()}
              </p>
              <p className="text-sm text-slate-300">{cartEvent.location}</p>
              <p className="text-sm text-primary font-medium mt-1">
                {ticketCount} General Admission{" "}
                {ticketCount === 1 ? "Ticket" : "Tickets"}
              </p>
            </div>
          </div>
        </Card>
        <Button size="lg" onClick={() => navigate("/")}>
          Return to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white">Checkout</h1>
        <div className="text-sm text-primary font-medium mt-2 flex items-center">
          <Clock className="w-4 h-4 mr-1" /> Time remaining: 09:59
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-6 md:p-8">
            <h2 className="text-xl font-bold text-white mb-6">
              1. Ticket Selection
            </h2>
            <div className="flex items-center justify-between p-4 border border-white/10 rounded-xl bg-surface/30">
              <div>
                <p className="font-semibold text-white text-lg">
                  General Admission
                </p>
                <p className="text-slate-400">
                  ${cartEvent.price.toFixed(2)} each
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                  className="w-8 h-8 rounded-full bg-surface border border-white/10 flex flex-col items-center justify-center text-white hover:bg-white/10"
                >
                  -
                </button>
                <span className="text-xl font-bold w-4 text-center">
                  {ticketCount}
                </span>
                <button
                  onClick={() => setTicketCount(Math.min(8, ticketCount + 1))}
                  className="w-8 h-8 rounded-full bg-surface border border-white/10 flex flex-col items-center justify-center text-white hover:bg-white/10"
                >
                  +
                </button>
              </div>
            </div>
          </Card>

          <Card className="p-6 md:p-8">
            <h2 className="text-xl font-bold text-white mb-6">
              2. Payment details
            </h2>
            <form onSubmit={handleCheckout}>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">
                    Name on card
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">
                    Card number
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      className="w-full bg-surface/50 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="0000 0000 0000 0000"
                    />
                    <CreditCard className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">
                      Expiration
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">
                      CVC
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="123"
                    />
                  </div>
                </div>
              </div>
              <Button
                type="submit"
                size="lg"
                isFullWidth
                disabled={isProcessing}
              >
                {isProcessing
                  ? "Processing Payment..."
                  : `Pay $${total.toFixed(2)}`}
              </Button>
            </form>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card className="p-6 sticky top-24 bg-surface/80 border-primary/20 shadow-xl shadow-primary/5">
            <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6">
              <div className="flex space-x-4">
                <img
                  src={cartEvent.imageUrl}
                  alt={cartEvent.title}
                  className="w-16 h-16 rounded-md object-cover"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">
                    {cartEvent.title}
                  </h4>
                  <p className="text-xs text-slate-400">
                    {new Date(cartEvent.date).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-slate-400">{cartEvent.location}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>{ticketCount} x General Admission</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Service Fees</span>
                <span>${fees.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center text-lg font-bold text-white">
              <span>Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-green-400" />
              <span>100% Guaranteed safe and secure checkout</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// Simple inline component for Clock icon since we missed importing it
const Clock = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
