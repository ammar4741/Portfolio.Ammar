import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const boxClass =
  "what-box w-[50%] flex justify-center relative z-9 max-[900px]:w-125 max-[900px]:max-w-[calc(100%-50px)] max-[900px]:m-auto max-[900px]:first:[justify-content:left] max-[900px]:last:h-125 max-[550px]:max-w-[calc(100%-25px)] max-[550px]:m-0";

const cardClass =
  "what-content what-noTouch w-112.5 h-[33%] min-h-[50%] [transition:0.5s] relative p-12.5 box-border max-[1400px]:p-7.5 max-[1400px]:w-95 max-[1024px]:p-12.5 max-[1024px]:w-125 max-[900px]:w-full max-[900px]:p-7.5 [&.what-noTouch:hover]:min-h-[67%] [&.what-noTouch:hover]:p-[40px_50px] max-[1400px]:[&.what-noTouch:hover]:p-[20px_30px] max-[1024px]:[&.what-noTouch:hover]:min-h-[67%] max-[1024px]:[&.what-noTouch:hover]:p-12.5 max-[900px]:[&.what-noTouch:hover]:p-[10px_30px] focus-within:min-h-[67%] focus-within:p-[40px_50px] max-[1400px]:focus-within:p-[20px_30px] max-[1024px]:focus-within:min-h-[67%] max-[1024px]:focus-within:p-12.5 max-[900px]:focus-within:p-[10px_30px] [&.what-content-active]:min-h-[67%] [&.what-content-active]:p-[40px_50px] max-[1400px]:[&.what-content-active]:p-[20px_30px] max-[1024px]:[&.what-content-active]:min-h-[67%] max-[1024px]:[&.what-content-active]:p-12.5 max-[900px]:[&.what-content-active]:p-[10px_30px] [.what-noTouch:hover~&.what-content.what-content]:min-h-[33%] [.what-noTouch:hover~&.what-content.what-content]:p-[10px_50px] max-[1400px]:[.what-noTouch:hover~&.what-content.what-content]:p-[10px_30px] max-[1024px]:[.what-noTouch:hover~&.what-content.what-content]:min-h-[33%] max-[1024px]:[.what-noTouch:hover~&.what-content.what-content]:p-[10px_50px] max-[900px]:[.what-noTouch:hover~&.what-content.what-content]:p-[5px_30px] [.what-box-in:hover_&.what-noTouch:not(:hover)]:min-h-[33%] [.what-box-in:hover_&.what-noTouch:not(:hover)]:p-[10px_50px] max-[1400px]:[.what-box-in:hover_&.what-noTouch:not(:hover)]:p-[10px_30px] max-[1024px]:[.what-box-in:hover_&.what-noTouch:not(:hover)]:min-h-[33%] max-[1024px]:[.what-box-in:hover_&.what-noTouch:not(:hover)]:p-[10px_50px] max-[900px]:[.what-box-in:hover_&.what-noTouch:not(:hover)]:p-[5px_30px] [&.what-content.what-sibling]:min-h-[33%] [&.what-content.what-sibling]:p-[10px_50px] max-[1400px]:[&.what-content.what-sibling]:p-[10px_30px] max-[1024px]:[&.what-content.what-sibling]:min-h-[33%] max-[1024px]:[&.what-content.what-sibling]:p-[10px_50px] max-[900px]:[&.what-content.what-sibling]:p-[5px_30px] before:content-[''] before:w-2.5 before:h-2.5 before:absolute before:opacity-0 before:animate-[whatCorners_0.2s_1_forwards] before:[animation-delay:0.5s] after:content-[''] after:w-2.5 after:h-2.5 after:absolute after:opacity-0 after:animate-[whatCorners_0.2s_1_forwards] after:[animation-delay:0.5s] before:-top-0.5 before:-left-0.5 before:[border-top:4px_solid_#fff] before:[border-left:4px_solid_#fff] after:-bottom-0.5 after:-left-0.5 after:[border-bottom:4px_solid_#fff] after:[border-left:4px_solid_#fff]";

const border1Class =
  "what-border1 absolute top-0 w-full left-1/2 transform-[translateX(-50%)] h-full [transition:0.5s] max-w-[0%] overflow-hidden opacity-[0.8] animate-[whatBorders_1.2s_1_forwards]";

const svgClass =
  "absolute left-1/2 transform-[translateX(-50%)] w-112.5 max-[900px]:w-full";

const cornerClass =
  "what-corner before:content-[''] before:w-2.5 before:h-2.5 before:absolute before:opacity-0 before:animate-[whatCorners_0.2s_1_forwards] before:[animation-delay:0.5s] after:content-[''] after:w-2.5 after:h-2.5 after:absolute after:opacity-0 after:animate-[whatCorners_0.2s_1_forwards] after:[animation-delay:0.5s] before:-top-0.5 before:-right-0.5 before:[border-top:4px_solid_#fff] before:[border-right:4px_solid_#fff] after:-bottom-0.5 after:-right-0.5 after:[border-bottom:4px_solid_#fff] after:[border-right:4px_solid_#fff]";

const contentInClass =
  "what-content-in opacity-0 animate-[whatFlicker_0.5s_1_forwards] [animation-delay:1s] h-full overflow-hidden";

const titleClass =
  "text-[35px] tracking-[1px] m-0 max-[1400px]:text-[28px] max-[900px]:text-[25px]";

const textClass =
  "text-[14px] leading-4.5 font-extralight tracking-[0.7px] max-[1400px]:text-[13px] max-[1024px]:text-[14px] max-[900px]:text-[11px]";

const sublabelClass =
  "what-sublabel font-light opacity-[0.75] text-[12px] leading-4.5 tracking-[1px] font-['Geist',sans-serif] mb-1.25 max-[900px]:opacity-0 max-[900px]:[transition:0.3s] max-[900px]:[.what-noTouch:hover_&]:opacity-100 max-[900px]:in-[.what-content-active]:opacity-100";

const tagListClass =
  "what-content-flex flex gap-1.25 flex-wrap max-[900px]:opacity-0 max-[900px]:[transition:0.3s] max-[900px]:[.what-noTouch:hover_&]:opacity-100 max-[900px]:in-[.what-content-active]:opacity-100";

const tagClass =
  "what-tags text-[13px] font-normal py-0.5 px-1.75 bg-[rgba(255,255,255,0.15)] [border:1px_solid_#ffffff50] rounded-[30px] max-[1400px]:text-[12px] max-[900px]:text-[11px]";

const arrowClass =
  "what-arrow absolute bottom-5 right-5 w-6.25 h-6.25 [border:1px_solid_#fff] before:content-[''] before:absolute before:top-[40%] before:left-1/2 before:transform-[translate(-50%,-50%)_rotate(-45deg)] before:[border-left:1px_solid_#fff] before:[border-bottom:1px_solid_#fff] before:[transition:0.5s] before:w-2.5 before:h-2.5 [.what-noTouch:hover_&.what-arrow]:before:transform-[translate(-50%,-20%)_rotate(-225deg)] [.what-content-active_&.what-arrow]:before:transform-[translate(-50%,-20%)_rotate(-225deg)]";

const cards = [
  {
    title: "DEVELOP",
    label: "Develop: skills and tools",
    topLine: true,
    text: "Building responsive web interfaces and learning to connect frontend experiences with maintainable application logic.",
    tags: [
      "JavaScript",
      "TypeScript",
      "React",
      "CSS",
      "Node.js",
      "Next.js",
      "Better Auth",
      "MongoDB",
      "Mongoose",
      "Express.js",
      "PostgreSQL",
      "Prisma",
    ],
  },
  {
    title: "DESIGN",
    label: "Design: skills and tools",
    topLine: false,
    text: "Exploring clean visual systems, interaction patterns and accessible user experiences.",
    tags: [
      "Responsive UI",
      "Accessibility",
      "UI Patterns",
      "Interaction Design",
      "Visual Consistency",
      "Usability",
    ],
  },
];

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    const containers = containerRef.current;
    if (ScrollTrigger.isTouch) {
      containers.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", handleClickEvent);
        }
      });
    }
    return () => {
      containers.forEach((container) => {
        if (container) {
          container.removeEventListener("click", handleClickEvent);
        }
      });
    };
  }, []);
  return (
    <section
      className="whatIDO flex items-center justify-center place-items-center relative opacity-100 h-screen w-(--cWidth) max-w-[1920px] m-auto z-9 max-[1024px]:h-auto max-[1024px]:py-12.5 max-[1024px]:px-0 max-[900px]:flex-col max-[550px]:[place-items:inherit] max-[550px]:[align-items:start] max-[550px]:[justify-content:left]"
      aria-label="What I do"
    >
      <div className={boxClass}>
        <h2 className="title [font-kerning:none] [text-rendering:optimizeSpeed] transform-[translateZ(0)] text-[calc(4vw+25px)] leading-[calc(4vw+20px)] font-semibold mr-[10%] mb-25 max-[1600px]:mr-[18%] max-[1400px]:mr-[20%] max-[900px]:m-[50px_0] max-[900px]:text-[55px] max-[900px]:leading-13.25 min-[1950px]:text-[7rem] min-[1950px]:leading-[6.8rem]">
          W<span className="hat-h2 italic">HAT</span>
          <div>
            I<span className="do-h2 text-(--accentColor)"> DO</span>
          </div>
        </h2>
      </div>
      <div className={`${boxClass} max-[550px]:last:h-140`}>
        <div className="what-box-in flex-col h-125 ml-50 relative hidden max-[1400px]:h-100 max-[1400px]:ml-12.5 max-[1024px]:h-125 max-[1024px]:-ml-12.5 max-[900px]:ml-0 max-[900px]:h-112.5 max-[900px]:w-full max-[900px]:min-w-0 max-[550px]:h-130">
          <div className="what-border2 absolute top-1/2 w-full left-0 transform-[translateY(-50%)] h-full max-h-[0%] overflow-hidden [transition:0.5s] opacity-[0.8] animate-[whatBorders_1.2s_1_forwards]">
            <svg
              width="100%"
              className="h-125 top-1/2 transform-[translateY(-50%)] absolute max-[550px]:h-full"
            >
              <line x1="0" y1="0" x2="0" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
              <line x1="100%" y1="0" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
            </svg>
          </div>
          {cards.map((card, index) => (
            <div
              key={card.title}
              className={cardClass}
              ref={(el) => setRef(el, index)}
              tabIndex={0}
              aria-label={card.label}
            >
              <div className={border1Class}>
                <svg height="100%" className={svgClass}>
                  {card.topLine && (
                    <line x1="0" y1="0" x2="100%" y2="0" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
                  )}
                  <line x1="0" y1="100%" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
                </svg>
              </div>
              <div className={cornerClass}></div>
              <div className={contentInClass}>
                <h3 className={titleClass}>{card.title}</h3>
                <p className={textClass}>{card.text}</p>
                <p className={sublabelClass}>Skillset & tools</p>
                <div className={tagListClass}>
                  {card.tags.map((tag) => (
                    <div key={tag} className={tagClass}>
                      {tag}
                    </div>
                  ))}
                </div>
                <div className={arrowClass}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;

function handleClickEvent(event: Event) {
  const container = event.currentTarget as HTMLDivElement;
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}