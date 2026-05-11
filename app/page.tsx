import { About } from "@/components/sections/about";
import { Academics } from "@/components/sections/academics";
import { Admissions } from "@/components/sections/admissions";
import { CalendarPreview } from "@/components/sections/calendar-preview";
import { Contact } from "@/components/sections/contact";
import { FacilitiesPreview } from "@/components/sections/facilities-preview";
import { Footer } from "@/components/sections/footer";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import { NewsEvents } from "@/components/sections/news-events";
import { SchoolLife } from "@/components/sections/school-life";
import { StudentExperience } from "@/components/sections/student-experience";
import { Testimonials } from "@/components/sections/testimonials";
import { VisionMission } from "@/components/sections/vision-mission";
import { Welcome } from "@/components/sections/welcome";
import { WhyChoose } from "@/components/sections/why-choose";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { getContent } from "@/lib/content";

export default async function Home() {
  const content = await getContent();

  return (
    <>
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero settings={content.settings} />
        <Welcome settings={content.settings} />
        <About />
        <VisionMission />
        <WhyChoose />
        <Academics />
        <StudentExperience />
        <SchoolLife />
        <Admissions />
        <CalendarPreview events={content.events} />
        <FacilitiesPreview facilities={content.facilities} />
        <Gallery />
        <Testimonials />
        <NewsEvents updates={content.updates} />
        <Contact settings={content.settings} />
      </main>
      <Footer />
    </>
  );
}
