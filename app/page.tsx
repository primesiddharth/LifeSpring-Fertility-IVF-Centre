import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Treatments from "@/components/site/Treatments";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Doctors from "@/components/site/Doctors";
import FertilityJourney from "@/components/site/FertilityJourney";
import SuccessCare from "@/components/site/SuccessCare";
import FAQ from "@/components/site/FAQ";
import AppointmentCTA from "@/components/site/AppointmentCTA";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Treatments />
      <WhyChooseUs />
      <Doctors />
      <FertilityJourney />
      <SuccessCare />
      <FAQ />
      <AppointmentCTA />
      <Contact />
      <Footer />
    </main>
  );
}
