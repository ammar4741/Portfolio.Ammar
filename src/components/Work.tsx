import { useRef } from "react";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const Work = () => {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const section = container.current;
      const flex = section?.querySelector<HTMLElement>(".work-flex");
      if (
        !section ||
        !flex ||
        window.innerWidth <= 1025 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      // Measure the cards, not flex.scrollWidth: the decorative ::before/::after
      // lines are far wider than the viewport and would inflate the pin distance
      // (this previously produced a >200,000px document height on desktop).
      const distance = () => {
        const cards = flex.querySelectorAll<HTMLElement>(".work-box");
        const last = cards[cards.length - 1];
        if (!last) return 0;
        return Math.max(
          0,
          last.offsetLeft + last.offsetWidth - section.clientWidth + 80,
        );
      };
      const tween = gsap.to(flex, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: container, dependencies: [] },
  );
  return (
    <section
      className="work-section [transition:0s] h-screen box-border will-change-transform max-[1026px]:h-auto"
      id="work"
      ref={container}
      aria-label="My work"
    >
      <div className="work-container section-container w-325 max-[1600px]:w-300 max-[1600px]:max-w-[calc(100%-160px)] max-[1400px]:w-225 max-[900px]:w-125 max-[900px]:max-w-(--cWidth) m-auto flex flex-col h-full content-stretch max-[1026px]:h-auto max-[1026px]:content-normal">
        <h2 className="mt-25 text-[70px] font-medium [@media(width<=600px)]:mt-12.5 [@media(width>600px)_and_(width<=1025px)]:mt-15 [@media(width>1025px)_and_(height<=900px)]:mt-17.5 [@media(width<=1025px)]:mb-2.5 [@media(width>1025px)_and_(height<=650px)]:mb-5 [@media(width>1025px)_and_(height>650px)_and_(height<=900px)]:mb-7.5 [@media(width<=600px)]:text-[45px] [@media(width>600px)_and_(height<=650px)]:text-[40px] [@media(width>600px)_and_(width<=1400px)_and_(height>650px)]:text-[50px] [@media(width>1400px)_and_(height>650px)_and_(height<=900px)]:text-[60px]">
          My <span className="text-(--accentColor)">Work</span>
        </h2>
        <div className="work-flex w-full flex h-full -ml-20 pr-30 relative max-[1401px]:min-[1026px]:-ml-7.5 max-[1401px]:min-[1026px]:pr-11.25 max-[1026px]:h-auto max-[1026px]:flex-col max-[1026px]:ml-0 max-[1026px]:pr-0 before:content-[''] before:w-[250vw] before:h-px before:bg-[#363636] before:absolute before:left-1/2 before:top-0 before:transform-[translateX(-50%)] max-[1026px]:before:w-screen after:content-[''] after:w-[250vw] after:h-px after:bg-[#363636] after:absolute after:left-1/2 after:top-full after:transform-[translateX(-50%)] max-[1026px]:after:w-screen">
          {projects.map((project, index) => (
            <article
              className="work-box p-20 flex flex-col w-150 box-border border-r border-[#363636] shrink-0 gap-12.5 justify-start min-[1026px]:even:flex-col-reverse [@media(width>1400px)_and_(height<=900px)]:py-10 max-[1401px]:min-[1026px]:w-87.5 max-[1401px]:min-[1026px]:p-7.5 [@media(width>1025px)_and_(height<=650px)]:gap-5 max-[1026px]:w-full max-[1026px]:p-[40px_5px] max-[1026px]:gap-7.5 max-[1026px]:[border-right:none] max-[1026px]:border-b max-[1026px]:border-[#363636]"
              key={project.name}
            >
              <div className="work-info">
                <div className="work-title justify-between flex w-full mb-5">
                  <p
                    className="work-number text-[50px] leading-12.5 m-0 font-semibold text-[#eae5ec] w-auto max-[1401px]:text-[35px]"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="text-right">
                    <h3 className="text-[18px] font-normal m-0">
                      {project.name}
                    </h3>
                    <p className="font-extralight text-[#adacac] m-0 mt-0.75 max-[1401px]:text-[13px]">
                      {project.category} · {project.status}
                    </p>
                  </div>
                </div>
                <h4 className="text-[18px] font-normal m-0 max-[1401px]:text-[15px]">
                  Project overview
                </h4>
                <p className="font-extralight text-[#adacac] m-0 mt-0.75 w-[90%] max-[1401px]:text-[13px]">
                  {project.description}
                </p>
                <h4 className="text-[18px] font-normal m-0 max-[1401px]:text-[15px]">
                  My contribution
                </h4>
                <p className="font-extralight text-[#adacac] m-0 mt-0.75 w-[90%] max-[1401px]:text-[13px]">
                  {project.contribution}
                </p>
                <h4 className="text-[18px] font-normal m-0 max-[1401px]:text-[15px]">
                  Tools and features
                </h4>
                <p className="font-extralight text-[#adacac] m-0 mt-0.75 w-[90%] max-[1401px]:text-[13px]">
                  {project.stack.join(", ")}
                </p>
                <p className="font-extralight text-[#adacac] m-0 mt-0.75 w-[90%] max-[1401px]:text-[13px]">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.github && project.liveDemo ? " · " : ""}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </p>
              </div>
              <WorkImage
                image={project.image}
                alt={`${project.name} — preview coming soon placeholder`}
                link={project.liveDemo || project.github}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Work;
