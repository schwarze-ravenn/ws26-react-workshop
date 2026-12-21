import { useQuery } from "@tanstack/react-query";

interface GeocodingResult {
  latitude: number;
  longitude: number;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

export const useGpsCoordinates = (tripName: string) => {
  const name = tripName.trim();

  return useQuery({
    queryKey: ["gps-coordinates", name],
    enabled: name.length > 0,
    queryFn: async (): Promise<GeocodingResponse> => {
      const params = new URLSearchParams({ name });
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`,
      );

      if (!response.ok) {
        throw new Error("Unable to load GPS coordinates.");
      }

      return (await response.json()) as GeocodingResponse;
    },
  });
};
