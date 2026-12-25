import { PropsWithChildren, useEffect, useRef } from "react";
import { profile } from "../data/portfolio";

const Landing = ({ children }: PropsWithChildren) => {
  const taglineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const tagline = taglineRef.current;
    if (!tagline) return;

    const animation = tagline.animate(
      [
        { opacity: 0, transform: "translateY(40px)", filter: "blur(5px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
      ],
      { duration: 1200, delay: 300, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both" },
    );
    animation.pause();

    // Start when the other landing text starts animating (fallback: 10s).
    const start = () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      animation.play();
    };
    const observer = new MutationObserver(start);
    document
      .querySelectorAll(".landing-kicker, .landing-intro h1")
      .forEach((el) =>
        observer.observe(el, { attributes: true, childList: true, subtree: true }),
      );
    const fallback = window.setTimeout(start, 10000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      animation.cancel();
    };
  }, []);

  return (
  <section
    className="landing-section w-full max-w-(--cMaxWidth) m-auto relative h-(--vh)"
    id="landingDiv"
    aria-label="Introduction"
  >
    <div className="landing-container w-(--cWidth) m-auto h-full relative max-w-(--cMaxWidth)">
      <div className="landing-intro [@media(min-width:768px)_and_(max-width:1400px)_and_(orientation:portrait)]:top-[20%]! [@media(min-width:768px)_and_(max-width:1400px)_and_(orientation:portrait)]:left-0! [@media(min-width:768px)_and_(max-width:1400px)_and_(orientation:portrait)]:right-auto! [@media(min-width:768px)_and_(max-width:1400px)_and_(orientation:portrait)]:transform-none! absolute z-9 top-[12%] left-0 min-[1025px]:top-[50%] min-[1025px]:left-auto min-[1025px]:right-[66%] min-[1025px]:transform-[translate(0%,-50%)] min-[1200px]:top-[50%] min-[1200px]:left-auto min-[1200px]:right-[70%] min-[1200px]:transform-[translate(0%,-50%)]">
        <p className="landing-hello m-0 text-(--accentColor) text-[22px] font-light tracking-[2px] min-[500px]:text-[18px] md:text-[25px] min-[1600px]:text-[35px]">
          Hello! I'm
        </p>
        <h1 className="m-0 tracking-[2px] text-[28px] leading-7 font-medium font-['Geist',sans-serif] min-[500px]:text-[30px] min-[500px]:leading-7.5 md:text-[40px] md:leading-8.75 min-[1600px]:text-[60px] min-[1600px]:leading-13.75">
          MOHAMMAD
          <br />
          <span>AMMAR</span>
        </h1>
      </div>
      <div className="landing-info [@media(min-width:768px)_and_(max-width:1400px)_and_(orientation:portrait)]:top-[20%]! [@media(min-width:768px)_and_(max-width:1400px)_and_(orientation:portrait)]:bottom-auto! [@media(min-width:768px)_and_(max-width:1400px)_and_(orientation:portrait)]:right-0! [@media(min-width:768px)_and_(max-width:1400px)_and_(orientation:portrait)]:left-auto! [@media(min-width:768px)_and_(max-width:1400px)_and_(orientation:portrait)]:transform-none! [@media(min-width:768px)_and_(max-width:1400px)_and_(orientation:portrait)]:text-left! absolute right-[50%] transform-[translateX(50%)] bottom-10 top-[inherit] z-9 [@media(max-width:1024px)]:max-w-[calc(100vw-30px)] min-[1025px]:bottom-auto min-[1025px]:top-[51%] min-[1025px]:z-[inherit] min-[1025px]:text-left min-[1025px]:transform-[translate(0%,-50%)] min-[1025px]:right-auto min-[1025px]:left-[66%] min-[1200px]:bottom-auto min-[1200px]:top-[51%] min-[1200px]:z-[inherit] min-[1200px]:text-left min-[1200px]:transform-[translate(0%,-50%)] min-[1200px]:right-auto min-[1200px]:left-[70%]">
        <p className="landing-kicker text-[22px] tracking-[2px] font-light text-(--accentColor) m-0 max-w-[min(340px,calc(100vw-80px))] leading-[1.45] min-[500px]:text-[18px] md:text-[25px] min-[1600px]:text-[35px]">
          AI-Powered
        </p>
        <h2 className="landing-info-h2 m-0 font-['Geist',sans-serif] font-semibold relative flex flex-nowrap uppercase tracking-[2px] -ml-1.25 text-[42px] leading-10 text-[#c481ff] w-max max-w-[calc(100vw-30px)] after:content-[''] after:absolute after:w-full after:h-[120%] after:z-3 after:bg-[linear-gradient(0deg,var(--backgroundColor)_40%,rgba(0,0,0,0)_110%)] after:top-0 after:left-0 min-[500px]:text-[38px] min-[500px]:leading-10 md:text-[55px] md:leading-10.5 min-[1600px]:text-[75px] min-[1600px]:leading-15.5 [@media(max-width:600px)]:-mt-2">
          <div className="landing-h2-1">Full-Stack</div>
          <div className="landing-h2-2 absolute top-0" aria-hidden="true">
            Developer
          </div>
        </h2>
        <h2
          aria-hidden="true"
          className="m-0 font-['Geist',sans-serif] font-semibold relative flex flex-nowrap uppercase tracking-[2px] -mt-5 ml-5 text-[32px] leading-10 min-[500px]:text-[35px] min-[500px]:leading-10 md:text-[45px] md:leading-10.5 min-[1600px]:text-[65px] min-[1600px]:leading-15.5 [@media(max-width:600px)]:-mt-2"
        >
          <div className="landing-h2-info">Developer</div>
          <div className="landing-h2-info-1 absolute top-0">Full-Stack</div>
        </h2>
        <p ref={taglineRef} className="max-w-[min(340px,calc(100vw-80px))] leading-[1.45]">
          {profile.tagline}
        </p>
      </div>
    </div>
    {children}
  </section>
  );
};
export default Landing;