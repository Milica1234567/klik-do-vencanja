import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SignalNav from "../signal/SignalNav";
import NightOpen from "../signal/NightOpen";
import Manifest from "../signal/Manifest";
import Stage from "../signal/Stage";
import Editions from "../signal/Editions";
import Craft from "../signal/Craft";
import Ledger from "../signal/Ledger";
import Wire from "../signal/Wire";
import Colophon from "../signal/Colophon";
import "./HomePage.css";

function HomePage() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    refresh();
    window.addEventListener("load", refresh);
    const timer = window.setTimeout(refresh, 600);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="signal-home">
      <SignalNav variant="home" />
      <main>
        <NightOpen />
        <Manifest />
        <Stage />
        <Editions />
        <Craft />
        <Ledger />
        <Wire />
      </main>
      <Colophon />
    </div>
  );
}

export default HomePage;
