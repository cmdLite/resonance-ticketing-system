export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  imageUrl: string;
  price: number;
  availableTickets: number;
  description: string;
  tags: string[];
}

export const events: Event[] = [
  {
    id: "evt-101",
    title: "The Orchestra",
    date: "2026-08-14T22:00:00Z",
    location: "Neon Arena, Cyber City",
    imageUrl:
      "https://images.unsplash.com/photo-1519683109079-d5f539e1542f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    price: 120.0,
    availableTickets: 50,
    description:
      "Experience the magic of live music with our orchestra performance. Featuring classical masterpieces and contemporary hits, this concert is a must-see for music lovers.",
    tags: ["Orchestra", "Classical", "Live Music"],
  },
  {
    id: "evt-102",
    title: "The Cosmic Echoes Tour",
    date: "2026-09-05T19:30:00Z",
    location: "Starlight Amphitheater",
    imageUrl:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: 85.5,
    availableTickets: 12000,
    description:
      "The critically acclaimed indie rock band brings their mesmerizing live performance to the iconic Starlight Amphitheater.",
    tags: ["Indie", "Rock", "Live Band"],
  },
  {
    id: "evt-103",
    title: "Symphony Under the Stars",
    date: "2026-07-20T18:00:00Z",
    location: "Grand Botanical Gardens",
    imageUrl:
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: 60.0,
    availableTickets: 300,
    description:
      "A magical evening of classical masterpieces performed by the National Symphony Orchestra in a breathtaking outdoor setting.",
    tags: ["Classical", "Orchestra", "All Ages"],
  },
  {
    id: "evt-104",
    title: "Neon Nights Hip Hop Festival",
    date: "2026-10-12T20:00:00Z",
    location: "Downtown Underground",
    imageUrl:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: 95.0,
    availableTickets: 1500,
    description:
      "The biggest names in hip hop and rap hit the stage for a high-energy night you won't forget.",
    tags: ["Hip Hop", "Rap", "Festival"],
  },
];

// Mock API Call to fetch events
export const fetchEvents = (): Promise<Event[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(events), 800));
};

// Mock API Call to fetch a single event
export const fetchEventById = (id: string): Promise<Event | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(events.find((e) => e.id === id));
    }, 600);
  });
};

// --- Mock Queue System ---
export interface QueueStatus {
  status: "joining" | "waiting" | "ready";
  position?: number;
  estimatedWaitSeconds?: number;
}

export const joinQueue = (_eventId: string): Promise<{ queueId: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ queueId: `q-${Math.random().toString(36).substring(7)}` });
    }, 1500);
  });
};

export const checkQueueStatus = (
  _queueId: string,
  elapsedSeconds: number,
): Promise<QueueStatus> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate moving through the queue
      if (elapsedSeconds < 3) {
        resolve({ status: "joining" });
      } else if (elapsedSeconds < 15) {
        // Decrease position and wait time as elapsed time increases
        const remaining = 15 - elapsedSeconds;
        resolve({
          status: "waiting",
          position: Math.floor(remaining * 1500),
          estimatedWaitSeconds: remaining,
        });
      } else {
        resolve({ status: "ready" });
      }
    }, 500);
  });
};
