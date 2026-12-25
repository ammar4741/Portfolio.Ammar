import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { FaGithub } from "react-icons/fa6";
import Logo from "./Logo";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { profile } from "../data/portfolio";
import { setSmoother } from "./utils/smoother";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const instance = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });
    setSmoother(instance);
    instance.scrollTop(0);
    instance.paused(true);
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".header ul a"),
    );
    const handleClick = (event: MouseEvent) => {
      if (window.innerWidth > 1024) {
        const anchor = event.currentTarget as HTMLAnchorElement;
        const section = anchor.getAttribute("data-href");
        if (section) {
          event.preventDefault();
          instance.scrollTo(section, true, "top top");
        }
      }
    };
    links.forEach((link) => link.addEventListener("click", handleClick));
    const handleResize = () => ScrollSmoother.refresh(true);
    window.addEventListener("resize", handleResize);
    return () => {
      links.forEach((link) => link.removeEventListener("click", handleClick));
      window.removeEventListener("resize", handleResize);
      instance.kill();
      setSmoother(null);
    };
  }, []);
  return (
    <>
      <header className="header flex max-w-(--cMaxWidth) w-(--cWidth) justify-between py-5 px-0 -mb-25 box-border fixed left-[50%] transform-[translateX(-50%)] top-0 z-9999 [@media(max-width:499px)]:py-3.5 min-[500px]:py-5 min-[1200px]:py-8.75">
        <a
          href="/#"
          className="navbar-title font-bold text-[14px] tracking-[0.2px] inline-flex items-center gap-2.5 whitespace-nowrap min-[500px]:text-[16px] min-[1200px]:text-[18px] [@media(max-width:640px)]:text-[12.5px] [@media(max-width:640px)]:gap-1.75 [@media(max-width:640px)]:[&>svg]:w-8.5 [@media(max-width:640px)]:[&>svg]:h-8.5"
          data-cursor="disable"
          aria-label="Mohammad Ammar — home"
        >
          <Logo size={42} />
          <span>{profile.brand}</span>
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="navbar-connect absolute hidden left-[50%] top-[50%] transform-[translate(-50%,-50%)] text-[15px] tracking-[1px] font-medium min-[900px]:block min-[1200px]:text-[16px] [@media(max-width:640px)]:hidden!"
          data-cursor="disable"
        >
          {profile.email}
        </a>
        <button
          type="button"
          className="hidden [@media(max-width:640px)]:inline-flex [@media(max-width:640px)]:ml-auto flex-col justify-center gap-1.5 w-10.5 h-10.5 px-2.25 py-2.5 rounded-[10px] border border-accent bg-[#2a1545] cursor-pointer"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block h-0.5 w-full bg-white rounded-xs transition-transform duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          ></span>
          <span
            className={`block h-0.5 w-full bg-white rounded-xs transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`}
          ></span>
          <span
            className={`block h-0.5 w-full bg-white rounded-xs transition-transform duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          ></span>
        </button>
        <nav aria-label="Primary">
          <ul
            onClick={() => setMenuOpen(false)}
            className={`text-[11px] flex flex-row flex-wrap justify-end max-w-46.25 m-0 p-0 [list-style:none] gap-x-3.5 gap-y-1 items-center min-[500px]:flex-row min-[500px]:flex-nowrap min-[500px]:max-w-none min-[500px]:items-center min-[500px]:text-[14px] min-[1200px]:gap-x-20 min-[1200px]:text-[16px] min-[1200px]:[@media(max-width:1439px)]:gap-x-9 [@media(max-width:640px)]:max-w-37.5 ${
              menuOpen
                ? "[@media(max-width:640px)]:flex! [@media(max-width:640px)]:flex-col! [@media(max-width:640px)]:flex-nowrap [@media(max-width:640px)]:items-stretch! [@media(max-width:640px)]:absolute [@media(max-width:640px)]:top-[calc(100%+6px)] [@media(max-width:640px)]:right-0 [@media(max-width:640px)]:w-[min(240px,78vw)] [@media(max-width:640px)]:max-w-none! [@media(max-width:640px)]:p-2.5 [@media(max-width:640px)]:gap-y-1.5 [@media(max-width:640px)]:bg-[#2a1545] [@media(max-width:640px)]:border [@media(max-width:640px)]:border-[#aa42ff] [@media(max-width:640px)]:rounded-[14px] [@media(max-width:640px)]:shadow-[0_18px_44px_rgba(170,66,255,0.35)]"
                : "[@media(max-width:640px)]:hidden!"
            }`}
          >
            <li className="ml-0 tracking-[1px] text-[#ccc] font-semibold cursor-pointer min-[500px]:text-[#eae5ec]">
              <a
                data-href="#about"
                href="#about"
                className="inline-block py-1.5 px-0.5 [@media(max-width:499px)]:py-1 min-[500px]:py-1 [@media(max-width:640px)]:flex! [@media(max-width:640px)]:items-center [@media(max-width:640px)]:gap-2 [@media(max-width:640px)]:px-3.5! [@media(max-width:640px)]:py-3! [@media(max-width:640px)]:text-[14px] [@media(max-width:640px)]:font-bold [@media(max-width:640px)]:tracking-[1.5px] [@media(max-width:640px)]:text-white! [@media(max-width:640px)]:rounded-[9px] [@media(max-width:640px)]:active:bg-[rgba(255,255,255,0.14)] [@media(max-width:640px)]:active:text-white!"
              >
                <HoverLinks text="ABOUT" />
              </a>
            </li>
            <li className="ml-0 tracking-[1px] text-[#ccc] font-semibold cursor-pointer min-[500px]:text-[#eae5ec]">
              <a
                data-href="#work"
                href="#work"
                className="inline-block py-1.5 px-0.5 [@media(max-width:499px)]:py-1 min-[500px]:py-1 [@media(max-width:640px)]:flex! [@media(max-width:640px)]:items-center [@media(max-width:640px)]:gap-2 [@media(max-width:640px)]:px-3.5! [@media(max-width:640px)]:py-3! [@media(max-width:640px)]:text-[14px] [@media(max-width:640px)]:font-bold [@media(max-width:640px)]:tracking-[1.5px] [@media(max-width:640px)]:text-white! [@media(max-width:640px)]:rounded-[9px] [@media(max-width:640px)]:active:bg-[rgba(255,255,255,0.14)] [@media(max-width:640px)]:active:text-white!"
              >
                <HoverLinks text="WORK" />
              </a>
            </li>
            <li className="ml-0 tracking-[1px] text-[#ccc] font-semibold cursor-pointer min-[500px]:text-[#eae5ec]">
              <a
                href="https://github.com/ammar4741"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="navbar-github inline-flex py-1.5 px-0.5 [@media(max-width:499px)]:py-1 min-[500px]:py-1 items-center gap-1.5 [@media(max-width:640px)]:flex! [@media(max-width:640px)]:items-center [@media(max-width:640px)]:gap-2 [@media(max-width:640px)]:px-3.5! [@media(max-width:640px)]:py-3! [@media(max-width:640px)]:text-[14px] [@media(max-width:640px)]:font-bold [@media(max-width:640px)]:tracking-[1.5px] [@media(max-width:640px)]:text-white! [@media(max-width:640px)]:rounded-[9px]"
              >
                <FaGithub
                  aria-hidden="true"
                  className="text-[16px] [@media(max-width:640px)]:text-[#f2c0ff]"
                />
                <HoverLinks text="GITHUB" />
              </a>
            </li>
            <li className="ml-0 tracking-[1px] text-[#ccc] font-semibold cursor-pointer min-[500px]:text-[#eae5ec]">
              <a
                data-href="#contact"
                href="#contact"
                className="inline-block py-1.5 px-0.5 [@media(max-width:499px)]:py-1 min-[500px]:py-1 [@media(max-width:640px)]:flex! [@media(max-width:640px)]:items-center [@media(max-width:640px)]:gap-2 [@media(max-width:640px)]:px-3.5! [@media(max-width:640px)]:py-3! [@media(max-width:640px)]:text-[14px] [@media(max-width:640px)]:font-bold [@media(max-width:640px)]:tracking-[1.5px] [@media(max-width:640px)]:text-white! [@media(max-width:640px)]:rounded-[9px] [@media(max-width:640px)]:active:bg-[rgba(255,255,255,0.14)] [@media(max-width:640px)]:active:text-white!"
              >
                <HoverLinks text="CONTACT" />
              </a>
            </li>
          </ul>
        </nav>
      </header>
      <div className="landing-circle1 top-0 left-0 z-15 fixed w-75 h-75 bg-[#fb8dff] [box-shadow:inset_-50px_40px_50px_rgba(84,0,255,0.6)] blur-[60px] rounded-[50%] animate-[loadingCircle_5s_linear_infinite]"></div>
      <div className="landing-circle2 top-[50%] right-0 transform-[translate(calc(100%-2px),-50%)] z-9 fixed hidden w-75 h-75 bg-[#fb8dff] [box-shadow:inset_-50px_40px_50px_rgba(84,0,255,0.6)] blur-[50px] rounded-[50%] animate-[loadingCircle2_5s_linear_infinite] min-[500px]:block"></div>
      <div className="nav-fade fixed top-0 w-full h-32.5 bg-[linear-gradient(0deg,transparent,var(--backgroundColor)_70%)] pointer-events-none z-12 opacity-0 left-0"></div>
    </>
  );
};
export default Navbar;
