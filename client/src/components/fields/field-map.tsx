import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Field } from "@shared/schema";

interface FieldMapProps {
  fields: Field[];
}

export function FieldMap({ fields }: FieldMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    mapRef.current = L.map(mapContainerRef.current).setView([51.505, -0.09], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(mapRef.current);

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing field polygons
    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.Polygon) {
        layer.remove();
      }
    });

    // Add field polygons
    fields.forEach((field) => {
      try {
        const coordinates = JSON.parse(field.coordinates);
        if (coordinates.length > 0) {
          L.polygon(coordinates, {
            color: "blue",
            weight: 2,
          })
            .addTo(mapRef.current!)
            .bindPopup(
              `<b>${field.name}</b><br>${field.size} acres<br>${field.soilType} soil`
            );
        }
      } catch (e) {
        console.error("Invalid coordinates for field:", field);
      }
    });
  }, [fields]);

  return (
    <div
      ref={mapContainerRef}
      className="w-full h-[400px] rounded-lg border shadow-sm"
    />
  );
}
