export type Photo = { src: string; alt: string };
type Partner = {
  name: string;
  role: "Bride" | "Groom";
  photo: Photo;
  parents?: { father: string; mother: string };
};
export type Wedding = {
  partners: [Partner, Partner];
  hero: Photo;
  gallery: Photo[];
  invitation: {
    opening: string;
    blessing: string;
    message: string;
    verse: string;
    source: string;
  };
  venue: {
    name: string;
    address: string;
    maps: string;
    latitude: number;
    longitude: number;
  };
  timeZone: string;
  events: [WeddingEvent, ...WeddingEvent[]];
  thanks: string;
  description: string;
  preview: string;
};
type WeddingEvent = { name: string; start: string };
