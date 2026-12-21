import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { Trip } from "../_mocks_/trips";

export type TripFormValues = Omit<Trip, "id">;

interface TripFieldsProps {
  register: UseFormRegister<TripFormValues>;
  errors: FieldErrors<TripFormValues>;
}

export function TripFields({ register, errors }: TripFieldsProps) {
  return (
    <>
      <label htmlFor="tripName">Trip Name</label>
      <input
        id="tripName"
        type="text"
        {...register("name", { required: "Trip name is required." })}
      />
      {errors.name && <p role="alert">{errors.name.message}</p>}

      <label htmlFor="tripDate">Date</label>
      <input
        id="tripDate"
        type="date"
        {...register("date", { required: "Trip date is required." })}
      />
      {errors.date && <p role="alert">{errors.date.message}</p>}

      <label htmlFor="tripDescription">Description</label>
      <textarea
        id="tripDescription"
        {...register("description", {
          required: "Trip description is required.",
        })}
      />
      {errors.description && <p role="alert">{errors.description.message}</p>}

      <label htmlFor="tripLength">Length (days)</label>
      <input
        id="tripLength"
        type="number"
        min="1"
        {...register("length", {
          valueAsNumber: true,
          required: "Trip length is required.",
          min: { value: 1, message: "Trip length must be at least one day." },
        })}
      />
      {errors.length && <p role="alert">{errors.length.message}</p>}
    </>
  );
}
