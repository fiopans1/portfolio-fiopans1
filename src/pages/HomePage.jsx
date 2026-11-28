import Seo from "@/components/Seo";
import Container from "@/components/ui/container";
import Hero from "@/components/Home/Hero";
import StackMarquee from "@/components/Home/StackMarquee";
import SelectedWork from "@/components/Home/SelectedWork";
import About from "@/components/Home/About";
import Toolkit from "@/components/Home/Toolkit";
import AiSection from "@/components/Home/AiSection";
import Timeline from "@/components/Home/Timeline";
import Contact from "@/components/Home/Contact";
import ScrollCompanion from "@/components/Home/ScrollCompanion";
import { websiteJsonLd, personJsonLd, breadcrumbJsonLd } from "@/data/seo";

const HomePage = () => {
  return (
    <>
      <Seo
        url="/"
        type="profile"
        keywords="Diego Suárez Ramos portfolio, backend developer portfolio, Java Spring Boot developer, Spring Security, backend engineer with frontend skills, AI-assisted development, software engineer Spain"
        jsonLd={[
          websiteJsonLd(),
          personJsonLd(),
          breadcrumbJsonLd([{ name: "Home", path: "/" }]),
        ]}
      />

      <Container className="pb-24 sm:pb-32">
        <Hero />
        <StackMarquee />
        <SelectedWork />
        <About />
        <Toolkit />
        <AiSection />
        <Timeline />
      </Container>

      <Contact />
      <ScrollCompanion />
    </>
  );
};

export default HomePage;
