import { useState } from "react";
import type { Trip } from "../_mocks_/trips";
import { TripListItem } from "./TripListItem";
import { useTrips } from "../store/useTrips";
import { Link } from "@tanstack/react-router";
import styles from "./TripList.module.css";

export function TripList() {
  const [lastClickedTrip, setLastClickedTrip] = useState<Trip["id"]>();
  const trips = useTrips((state) => state.trips);

  return (
    <>
      <p>
        <Link to="/trip-form">Plan a new trip</Link>
      </p>
      {trips.length < 5 && <p className={styles.yellow}>Hey, you need to plan more trips!</p>}

      <ul>
        {trips.map((trip) => (
          <TripListItem key={trip.id} trip={trip} onButtonClick={setLastClickedTrip} isLastClicked={lastClickedTrip === trip.id} />
        ))}
      </ul>
    </>
  );
}
