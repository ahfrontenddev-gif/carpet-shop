import Hero from "@/components/contact/Hero";
import ContactInfo from "@/components/contact/ContactInfo";
import Forms from "@/components/contact/Forms";
import SupportBanner from "@/components/contact/SupportBanner";

export default function ContactPage() {

  return (
    <main className="container section-space">
      <Hero />
      <ContactInfo />
      <Forms />
      <SupportBanner />
    </main>
  );
}
