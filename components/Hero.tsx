import { ArrowRight } from "lucide-react";
import Petals from "./Petals";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <Petals />
      <div className="container hero__inner">
        <p className="eyebrow">A fan-made tribute</p>
        <h1 className="hero__title">
          Nezuko
          <br />
          Kamado
        </h1>
        <p className="hero__lead">
          Gentle and fierce at once. She keeps her family close and stands her
          ground when it counts.
        </p>
        <a href="#about" className="btn btn--ember">
          Read her story <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
