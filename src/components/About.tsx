import { profile, skillGroups } from "../data/portfolio";

const About = () => (
  <section
    className="about-section flex items-center [justify-content:left] place-items-center relative opacity-100 h-auto w-(--cWidth) m-auto min-[600px]:justify-center md:opacity-100 min-[1025px]:w-(--cWidth) min-[1025px]:[justify-content:right] min-[1025px]:max-w-[1920px] min-[1025px]:h-(--vh) min-[1025px]:p-0 min-[1025px]:opacity-100"
    id="about"
    aria-label="About me"
  >
    <div className="about-me w-full max-w-xl px-4 pt-12 sm:px-6 md:px-8 lg:w-[58%] lg:max-w-3xl lg:p-0">
      <h2 className="title m-0 text-[clamp(1.15rem,2.5vw,1.5625rem)] font-normal uppercase tracking-[0.28em] text-(--accentColor) [font-kerning:none] [text-rendering:optimizeSpeed] transform-[translateZ(0)]">
        About Me
      </h2>

      <p className="para mt-4 text-[clamp(1.35rem,4.5vw,2.0625rem)] font-semibold leading-tight tracking-[0.02em] lg:text-[clamp(1.35rem,1.65vw,2.1rem)] lg:leading-[1.35] [font-kerning:none] [text-rendering:optimizeSpeed] transform-[translateZ(0)]">
        I'm {profile.name}, an aspiring {profile.title}. I'm focused on building
        reliable, accessible and useful web experiences with modern JavaScript
        technologies. I value clean code, thoughtful architecture and continuous
        learning.
      </p>

      <h3 className="title mt-10 m-0 text-[clamp(1.15rem,2.5vw,1.5625rem)] font-normal uppercase tracking-[0.28em] text-(--accentColor) [font-kerning:none] [text-rendering:optimizeSpeed] transform-[translateZ(0)]">
        Tech Stack
      </h3>

      {skillGroups.map((group) => (
        <p
          key={group.category}
          className="para mt-3 text-[clamp(1.15rem,3.8vw,1.75rem)] font-semibold leading-[1.35] tracking-[0.02em] lg:text-[clamp(1.2rem,1.4vw,1.8rem)] [font-kerning:none] [text-rendering:optimizeSpeed] transform-[translateZ(0)]"
        >
          <strong className="text-(--accentColor)">{group.category}:</strong>{" "}
          {group.skills.join(", ")}
        </p>
      ))}
    </div>
  </section>
);
export default About;
