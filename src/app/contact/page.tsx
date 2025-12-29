import { Navbar, Footer } from "@/components";
import Hero from "../hero";
import ContactForm from "./contactform";
import { incrementVisit } from "@/utils/visitorTracker";

export const dynamic = "force-dynamic";
export default async function Contact() {
  await incrementVisit("/contact");

  return (
    <>
      <Navbar />
      <Hero
        title="Ia legătura cu echipa SweetDesk"
        subtitle="Suntem aici să te ajutăm cu problemele tale."
        secondaryTitle="Răspundem rapid și cu drag"
        secondaryText="Echipa noastră e mereu aproape."
      />

      <ContactForm />
      <Footer />
    </>
  );
}
