// components
import { Navbar, Footer } from "@/components";

// sections
import Hero from "./hero";
import VideoIntro from "./video-intro";
import Feature from "./feature";
import MobileConvenience from "./mobile-convenience";
import Testimonials from "./testimonials";
import Faqs from "./faqs";
import ProductForm from "./productform";
import ProductSection from "./productsection";
import CardPageVisits from "@/components/cart-page-visits";
import { incrementVisit } from "@/utils/visitorTracker";

export const dynamic = "force-dynamic";
export default function Campaign() {
  incrementVisit("/");

  return (
    <>
      <Navbar />
      <Hero
        title="My Bakery App"
        subtitle="Manage orders, inventory, and customers for your bakery with ease."
        ctaTitle="Download the App"
        appStoreText="App Store"
        googlePlayText="Google Play"
        secondaryTitle="The perfect solution for your bakery"
        secondaryText="Track orders, organize inventory, and monitor daily sales effortlessly."
      />

      <ProductSection></ProductSection>
      <Feature />
      <MobileConvenience />
      <Testimonials />
      <Footer />
    </>
  );
}
