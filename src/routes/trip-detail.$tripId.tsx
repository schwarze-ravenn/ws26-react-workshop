import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { GpsCoodinates } from "../components/GpsCoordinates";
import { TripFields, type TripFormValues } from "../components/TripFields";
import { useTrips } from "../store/useTrips";

export const Route = createFileRoute("/trip-detail/$tripId")({
  component: RouteComponent,
});

function RouteComponent() {
  const { tripId } = Route.useParams();
  const id = Number(tripId);
  const trip = useTrips((state) =>
    Number.isSafeInteger(id)
      ? state.trips.find((currentTrip) => currentTrip.id === id)
      : undefined,
  );
  const updateTrip = useTrips((state) => state.updateTrip);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TripFormValues>({
    defaultValues: trip
      ? {
          name: trip.name,
          date: trip.date,
          description: trip.description,
          length: trip.length,
        }
      : undefined,
  });

  useEffect(() => {
    if (trip) {
      reset({
        name: trip.name,
        date: trip.date,
        description: trip.description,
        length: trip.length,
      });
    }
  }, [reset, trip]);

  if (!trip) {
    return (
      <>
        <h2>Trip Detail</h2>
        <p>Trip not found.</p>
        <Link to="/trip-overview">Back to trips</Link>
      </>
    );
  }

  const onSubmit = (values: TripFormValues) => {
    updateTrip(id, values);
    void navigate({ to: "/trip-overview" });
  };

  return (
    <>
      <h2>Trip Detail</h2>
      <p>ID: {trip.id}</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <TripFields register={register} errors={errors} />
        <button type="submit">Save changes</button>
        <Link to="/trip-overview">Back to trips</Link>
      </form>
      <GpsCoodinates tripName={trip.name} />
    </>
  );
}
