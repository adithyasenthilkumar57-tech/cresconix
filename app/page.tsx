import Navbar    from "@/components/Navbar";
import Hero      from "@/components/Hero";
import About     from "@/components/About";
import Services  from "@/components/Services";
import Process   from "@/components/Process";
import WhyUs     from "@/components/WhyUs";
import Portfolio from "@/components/Portfolio";
import Founder   from "@/components/Founder";
import Contact   from "@/components/Contact";
import Footer    from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <WhyUs />
        <Portfolio />
        <Founder />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
