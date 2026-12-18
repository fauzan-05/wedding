import type { Wedding } from "@/types/wedding";
// First event sets the wedding date and countdown.
const garden = {
  src: "/garden.jpg",
  alt: "Two children in formal attire in a flower garden",
};
const winter = {
  src: "/winter.jpg",
  alt: "Two children in red and green winter sweaters",
};
const invitation = {
  src: "/invitation.jpg",
  alt: "Floral invitation for Adhil Sinan and Fathima Fidha, 22 December 2026 at 11 AM, Green Palace Auditorium, Othukkungal, Manoor",
};
export const wedding: Wedding = {
  partners: [
    {
      name: "Adhil Sinan",
      role: "Groom",
      parents: { father: "Sidheeq", mother: "Benzy" },
      photo: { ...winter, alt: "Boy in a green sweater" },
    },
    {
      name: "Fathima Fidha",
      role: "Bride",
      parents: { father: "Moideen", mother: "Saleena" },
      photo: { ...winter, alt: "Girl in a red sweater" },
    },
  ],
  hero: garden,
  gallery: [
    garden,
    winter,
    {
      src: "/figurines.jpg",
      alt: "Illustrated wedding invitation with two figurines and flowers",
    },
    invitation,
  ],
  invitation: {
    opening: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    blessing: "And Allah has made for you spouses from among yourselves.",
    message:
      "With the blessings of their families, we joyfully invite you to witness and celebrate their beloved union as they commit their lives to each other before God and their loved ones.",
    verse: "And He created you in pairs.",
    source: "Surah An-Naba 78:8",
  },
  venue: {
    name: "Green Palace Auditorium",
    address: "Othukkungal, Manoor",
    latitude: 11.0222479,
    longitude: 76.0328619,
    maps: "https://www.google.com/maps/dir/?api=1&destination=Green+Palace+Auditorium+Othukkungal+Manoor",
  },
  timeZone: "Asia/Kolkata",
  events: [{ name: "Wedding ceremony", start: "2026-12-22T11:00:00+05:30" }],
  thanks: "Thank you for being part of our story.",
  description:
    "Join Adhil Sinan and Fathima Fidha on Tuesday, 22 December 2026 at 11:00 AM at Green Palace Auditorium, Othukkungal, Manoor.",
  preview: invitation.src,
};
export const names = wedding.partners.map((p) => p.name).join(" & ");
export const start = wedding.events[0].start;
