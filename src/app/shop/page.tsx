import { Navbar, Footer } from "@/components";
import Hero from "../hero";
import ShopContent from "./shop";
import { incrementVisit } from "@/utils/visitorTracker";

export const dynamic = "force-dynamic";
export default function Shop() {
  incrementVisit("/shop");
  return (
    <>
      <Navbar />
      <Hero
        title="Aplicația Cofetăria Mea"
        subtitle="Gestionează comenzile, stocurile și clienții cofetăriei tale cu ușurință."
        ctaTitle="Descarcă aplicația"
      />
      <ShopContent />
      <Footer />
    </>
  );
}
