import { Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { TripFields, type TripFormValues } from "./TripFields";
import { useTrips } from "../store/useTrips";

export function TripForm() {
  const addTrip = useTrips((state) => state.addTrip);
  const trips = useTrips((state) => state.trips);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TripFormValues>();

  const onSubmit = (values: TripFormValues) => {
    const id = trips.reduce((maxId, trip) => Math.max(maxId, trip.id), 0) + 1;
    addTrip({ ...values, id });
    void navigate({ to: "/trip-overview" });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <TripFields register={register} errors={errors} />
      <button type="submit">Create trip</button>
      <Link to="/trip-overview">Back to List</Link>
    </form>
  );
}
