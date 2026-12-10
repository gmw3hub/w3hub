import type { Metadata } from "next";
import Location from "@/components/sections/Location";
import MeetingHero from "@/components/meetingrooms/MeetingHero";
import MeetingRooms from "@/components/meetingrooms/MeetingRooms";
import HowItWorks from "@/components/meetingrooms/HowItWorks";
import MeetingCrossSell from "@/components/meetingrooms/MeetingCrossSell";
import AnswerIntro from "@/components/sections/AnswerIntro";
import VirtualTour from "@/components/meetingrooms/VirtualTour";

const MEETING_TITLE = "Meeting Rooms in Berlin Kreuzberg and Mitte | w3.hub by Circuit";
const MEETING_DESCRIPTION =
  "Book meeting rooms by the hour or day in Berlin Kreuzberg, on the border to Mitte. For pitches, board meetings and workshops at Möckernstraße 120.";

export const metadata: Metadata = {
  title: MEETING_TITLE,
  description: MEETING_DESCRIPTION,
  alternates: { canonical: "/meeting-rooms" },
  openGraph: {
    title: MEETING_TITLE,
    description: MEETING_DESCRIPTION,
    url: "https://w3hub.berlin/meeting-rooms",
    siteName: "w3.hub",
    images: ["/images/og-image.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: MEETING_TITLE,
    description: MEETING_DESCRIPTION,
    images: ["/images/og-image.jpg"],
  },
};

export default function MeetingRoomsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <MeetingHero />
      <AnswerIntro
        text="Meeting rooms at w3.hub (Möckernstraße 120, Berlin Kreuzberg, on the border to Mitte) can be booked by the hour or day by members and non-members. Equipped for pitches, board meetings and workshops, about 5 minutes on foot from U Gleisdreieck and U Möckernbrücke."
        amenities={["av", "rooms", "coffee", "access"]}
      />
      <MeetingRooms />
      <HowItWorks />
      <Location />
      <VirtualTour />
      <MeetingCrossSell />
    </main>
  );
}
