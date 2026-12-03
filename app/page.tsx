import { connection } from "next/server";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Details from "@/components/Details";
import Schedule from "@/components/Schedule";
import Register from "@/components/Register";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import { event, isRegistrationOpen } from "@/lib/event";
import { getSeatsTaken } from "@/lib/registrations";

export default async function Home() {
  // Seats left and the open/closed state change over time, so render per request.
  await connection();
  const seatsLeft = Math.max(0, event.capacity - (await getSeatsTaken()));
  const open = isRegistrationOpen();

  return (
    <>
      <Nav />
      <main>
        <Hero seatsLeft={seatsLeft} open={open && seatsLeft > 0} />
        <Details />
        <Schedule />
        <Register seatsLeft={seatsLeft} open={open} />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
