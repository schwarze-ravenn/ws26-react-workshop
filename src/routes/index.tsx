import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <p>
        <Link to="/trip-overview">View Trip Overview</Link>
      </p>
      <p>
        <Link to="/trip-form">Plan a new trip</Link>
      </p>
    </>
  );
}
