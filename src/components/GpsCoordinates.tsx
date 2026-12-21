import { useGpsCoordinates } from "../hooks/useGpsCoordinates";

interface GpsCoordinatesProps {
  tripName: string;
}

export function GpsCoodinates({ tripName }: GpsCoordinatesProps) {
  const { data, isLoading, error } = useGpsCoordinates(tripName);
  const coordinates = data?.results?.[0];

  if (!tripName.trim()) return <p>Enter a trip name to find GPS coordinates.</p>;
  if (isLoading) return <p>Loading GPS coordinates...</p>;
  if (error) return <p role="alert">Could not load GPS coordinates.</p>;
  if (!coordinates) return <p>GPS coordinates not found.</p>;

  return (
    <>
      <p>Latitude: {coordinates.latitude}</p>
      <p>Longitude: {coordinates.longitude}</p>
    </>
  );
}
