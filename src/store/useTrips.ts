import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Trip } from "../_mocks_/trips";

interface TripsState {
  trips: Trip[];
  getTripById: (id: number) => Trip | undefined;
  addTrip: (trip: Trip) => void;
  updateTrip: (id: number, data: Omit<Trip, "id">) => void;
  deleteTrip: (id: number) => void;
}

export const useTrips = create<TripsState>()(
  persist(
    (set, get) => ({
      trips: [],
      getTripById: (id) => get().trips.find((trip) => trip.id === id),
      addTrip: (trip) => set((state) => ({ trips: [...state.trips, trip] })),
      updateTrip: (id, data) =>
        set((state) => ({
          trips: state.trips.map((trip) =>
            trip.id === id ? { ...trip, ...data, id } : trip,
          ),
        })),
      deleteTrip: (id) =>
        set((state) => ({ trips: state.trips.filter((trip) => trip.id !== id) })),
    }),
    {
      name: "trips",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ trips: state.trips }),
    },
  ),
);
