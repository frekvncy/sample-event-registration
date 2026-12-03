import { Flower2, Moon, Shield } from "lucide-react";
import FadeUp from "./FadeUp";

const traits = [
  { icon: Flower2, label: "Gentle", text: "Kind to people, even strangers." },
  { icon: Shield, label: "Protective", text: "First to step in for her brother." },
  { icon: Moon, label: "Resilient", text: "Holds on to who she is." },
];

export default function About() {
  return (
    <section id="about" className="section section--cream about">
      <div className="container about__grid">
        <FadeUp className="about__story">
          <p className="eyebrow eyebrow--bamboo">About</p>
          <h2>A quiet strength</h2>
          <p>
            Nezuko is the eldest daughter of the Kamado family, a charcoal
            seller&apos;s household in the mountains. After a tragedy turns her
            life upside down, she travels alongside her brother Tanjiro.
          </p>
          <p>
            She speaks very little, but her actions say plenty. Through the
            whole journey she keeps her warmth and her will to protect others.
          </p>
        </FadeUp>
        <ul className="about__traits">
          {traits.map(({ icon: Icon, label, text }, i) => (
            <FadeUp as="li" key={label} delay={i * 80} className="card trait">
              <Icon className="trait__icon" size={22} aria-hidden="true" />
              <div>
                <h3>{label}</h3>
                <p>{text}</p>
              </div>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}
