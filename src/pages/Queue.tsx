import React, { useEffect, useState, useRef } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { checkQueueStatus, type QueueStatus } from "../mock/api";
import { useTicket } from "../context/TicketContext";
import { Loader2, Users, Clock, AlertTriangle } from "lucide-react";

export const Queue: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const queueId = searchParams.get("q");
  const navigate = useNavigate();
  const { cartEvent } = useTicket();

  const [status, setStatus] = useState<QueueStatus | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!cartEvent) {
      navigate("/");
      return;
    }

    if (!queueId) {
      navigate(`/event/${id}`);
      return;
    }

    // Start polling
    intervalRef.current = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [queueId, cartEvent, id, navigate]);

  useEffect(() => {
    if (!queueId) return;

    checkQueueStatus(queueId, elapsed).then((newStatus) => {
      setStatus(newStatus);
      if (newStatus.status === "ready") {
        setTimeout(() => {
          navigate(`/checkout/${id}`);
        }, 1500);
      }
    });
  }, [elapsed, queueId, id, navigate]);

  const progressPercentage =
    status?.status === "ready"
      ? 100
      : status?.position
        ? Math.max(10, 100 - status.position / 200) // Fake math for progress bar simulation
        : 5;

  return (
    <div className="min-h-[90vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
      {/* Dynamic Background Accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-xl w-full">
        <div className="glass rounded-[2.5rem] p-10 md:p-14 shadow-2xl relative border-white/5 overflow-hidden">
          
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6 border border-primary/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Live Queue Status
            </div>
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Hang Tight.</h2>
            <p className="text-slate-400 text-lg">We're holding your spot in line for {cartEvent?.title}.</p>
          </div>

          <div className="space-y-8">
            {/* Progress Bar */}
            <div>
              <div className="flex justify-between text-sm font-medium mb-2 text-slate-300">
                <span>Queue Progress</span>
                <span>{Math.round(progressPercentage)}%</span>
              </div>
              <div className="w-full bg-surface-hover rounded-full h-4 overflow-hidden shadow-inner">
                <div
                  className="bg-gradient-to-r from-primary to-secondary h-4 rounded-full transition-all duration-1000 ease-linear shadow-[0_0_15px_rgba(139,92,246,0.6)]"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>

            {/* Status Information */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface/50 border border-white/5 rounded-2xl p-4 text-center">
                <Users className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-sm text-slate-400 mb-1">
                  People ahead of you
                </p>
                <p className="text-2xl font-bold text-white">
                  {status?.status === "joining"
                    ? "Calculating..."
                    : status?.status === "ready"
                      ? "0"
                      : (status?.position?.toLocaleString() ?? "...")}
                </p>
              </div>
              <div className="bg-surface/50 border border-white/5 rounded-2xl p-4 text-center">
                <Clock className="h-6 w-6 text-secondary mx-auto mb-2" />
                <p className="text-sm text-slate-400 mb-1">Estimated wait</p>
                <p className="text-2xl font-bold text-white">
                  {status?.status === "joining"
                    ? "..."
                    : status?.status === "ready"
                      ? "Done"
                      : status?.estimatedWaitSeconds
                        ? `~${status.estimatedWaitSeconds}s`
                        : "..."}
                </p>
              </div>
            </div>

            {/* Dynamic Status Text */}
            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center mt-6">
              {status?.status === "ready" ? (
                <>
                  <div className="text-green-400 mb-2">
                    <svg
                      className="h-8 w-8 mx-auto"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-lg font-bold text-white">
                    It's your turn!
                  </p>
                  <p className="text-sm text-slate-300">
                    Redirecting you to checkout...
                  </p>
                </>
              ) : (
                <>
                  <Loader2 className="h-8 w-8 text-primary animate-spin mb-3" />
                  <p className="text-lg font-semibold text-white">
                    Waiting for your turn
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                    We are securing your place in line for {cartEvent?.title}.
                  </p>
                </>
              )}
            </div>

            <div className="flex items-start bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl">
              <AlertTriangle className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-yellow-200/80">
                Ticket demand is high. When it's your turn, you will have 10
                minutes to complete your purchase. Have your payment info ready.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
