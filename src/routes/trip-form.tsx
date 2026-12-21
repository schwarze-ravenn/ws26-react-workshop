import { createFileRoute } from "@tanstack/react-router";
import { TripForm } from "../components/TripForm";

export const Route = createFileRoute("/trip-form")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <h2>Create new trip</h2>
      <TripForm />
    </>
  );
}
