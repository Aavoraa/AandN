import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import FlyThrough from "@/components/FlyThrough";
import Expertise from "@/components/Expertise";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Principles from "@/components/Principles";
import Details from "@/components/Details";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Intro />
        <FlyThrough />
        <Expertise />
        <Portfolio />
        <Process />
        <Principles />
        <Details />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
