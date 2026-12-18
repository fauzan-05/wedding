import Image from "next/image";
import { MapPin } from "lucide-react";
import type { Wedding } from "@/types/wedding";

export default function VenueMap({ venue }: { venue: Wedding["venue"] }) {
  // Web Mercator coordinates in tile units, centered on the venue.
  const zoom = 15;
  const count = 2 ** zoom;
  const radians = (venue.latitude * Math.PI) / 180;
  const x = (count * (venue.longitude + 180)) / 360;
  const y = (count * (1 - Math.asinh(Math.tan(radians)) / Math.PI)) / 2;
  const tiles = [];
  for (let col = Math.floor(x - 1); col <= Math.floor(x + 1); col++) {
    for (let row = Math.floor(y - 0.75); row <= Math.floor(y + 0.75); row++) {
      tiles.push(
        <Image
          key={col + "/" + row}
          src={`https://tile.openstreetmap.org/${zoom}/${col}/${row}.png`}
          alt=""
          width={256}
          height={256}
          unoptimized
          style={{
            left: `calc(50% + ${Math.round((col - x) * 256)}px)`,
            top: `calc(50% + ${Math.round((row - y) * 256)}px)`,
          }}
        />,
      );
    }
  }
  return (
    <div className="map-scroll">
      <a
        className="map-preview"
        href={venue.maps}
        target="_blank"
        rel="noopener"
        aria-label={`Directions to ${venue.name} in Google Maps`}
      >
        {tiles}
        <MapPin className="map-pin" size={36} fill="#aa3428" stroke="white" />
      </a>
      <a className="map-credit" href="https://www.openstreetmap.org/copyright">
        © OpenStreetMap contributors
      </a>
    </div>
  );
}
