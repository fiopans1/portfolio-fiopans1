import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Seo from "@/components/Seo";
import Container from "@/components/ui/container";
import { useExperienceGate } from "@/providers/experience-gate-context";
import Hero from "@/components/Home/Hero";
import StackMarquee from "@/components/Home/StackMarquee";
import SelectedWork from "@/components/Home/SelectedWork";
import About from "@/components/Home/About";
import Toolkit from "@/components/Home/Toolkit";
import Timeline from "@/components/Home/Timeline";
import Contact from "@/components/Home/Contact";
import ScrollCompanion from "@/components/Home/ScrollCompanion";
import { websiteJsonLd, personJsonLd, breadcrumbJsonLd } from "@/data/seo";

const HomePage = () => {
  const { setContactUnlocked } = useExperienceGate();
  const navigate = useNavigate();
  const initialHashRef = useRef(
    typeof window !== "undefined" ? window.location.hash : "",
  );

  useEffect(() => {
    if (initialHashRef.current !== "#contact") return;

    setContactUnlocked(false);
    navigate("/#experience", { replace: true });
  }, [navigate, setContactUnlocked]);

  return (
    <>
      <Seo
        url="/"
        type="profile"
        keywords="Diego Suárez Ramos portfolio, backend developer portfolio, Java Spring Boot developer, Spring Security, backend engineer with frontend skills, software engineer Spain"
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
        <Timeline />
      </Container>

      <Contact />
      <ScrollCompanion />
    </>
  );
};

export default HomePage;
