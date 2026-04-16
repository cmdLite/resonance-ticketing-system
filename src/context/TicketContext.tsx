import { createContext, useContext, useState, type ReactNode } from "react";
import type { Event } from "../mock/api";

interface TicketContextType {
  cartEvent: Event | null;
  setCartEvent: (event: Event | null) => void;
  ticketCount: number;
  setTicketCount: (count: number) => void;
}

const TicketContext = createContext<TicketContextType | undefined>(undefined);

export const TicketProvider = ({ children }: { children: ReactNode }) => {
  const [cartEvent, setCartEvent] = useState<Event | null>(null);
  const [ticketCount, setTicketCount] = useState<number>(1);

  return (
    <TicketContext.Provider
      value={{ cartEvent, setCartEvent, ticketCount, setTicketCount }}
    >
      {children}
    </TicketContext.Provider>
  );
};

export const useTicket = () => {
  const context = useContext(TicketContext);
  if (context === undefined) {
    throw new Error("useTicket must be used within a TicketProvider");
  }
  return context;
};
