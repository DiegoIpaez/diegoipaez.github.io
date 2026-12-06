import Script from "next/script";
import Header from "../components/header";
import Hero from "../components/hero";
import Experience from "../components/experience";
import Proyects from "../components/proyects";
import Approach from "../components/approach";
import Contact from "../components/contact";
import Capabilities from "../components/capabilities";
import Footer from "../components/footer";

export default function Page() {
  return (
    <>
      <div id="progress" aria-hidden="true"></div>
      <Header />
      <main>
        <div className="shell">
          <Hero />
        </div>
        <div className="shell">
          <Experience />
          <Capabilities />
          <Proyects />
          <Approach />
          <Contact />
        </div>
      </main>
      <Footer />
      <Script src="/scripts/portfolio.js" strategy="afterInteractive" />
    </>
  );
}
