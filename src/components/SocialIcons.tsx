import { useEffect } from "react";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { profile } from "../data/portfolio";
// import { TbNotes } from "react-icons/tb";
// import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social");
    if (
      !social ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const cleanups: Array<() => void> = [];
    social.querySelectorAll<HTMLElement>("span").forEach((item) => {
      const link = item.querySelector<HTMLElement>("a");
      if (!link) return;
      const update = () => {
        const rect = item.getBoundingClientRect();
        const onMove = (event: MouseEvent) => {
          const x = event.clientX - rect.left,
            y = event.clientY - rect.top;
          link.style.setProperty(
            "--siLeft",
            `${x > 10 && x < 40 && y > 5 && y < 40 ? x : rect.width / 2}px`,
          );
          link.style.setProperty(
            "--siTop",
            `${x > 10 && x < 40 && y > 5 && y < 40 ? y : rect.height / 2}px`,
          );
        };
        document.addEventListener("mousemove", onMove);
        cleanups.push(() => document.removeEventListener("mousemove", onMove));
      };
      update();
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);
  const spanClass = "w-12.5 h-12.5 relative flex";
  const linkClass =
    "[--siLeft:50%] [--siTop:50%] absolute left-(--siLeft,50%) top-(--siTop,50%) transform-[translate(-50%,-50%)] flex text-[23px] will-change-[left,top] [transition:transform_0.3s_ease-out] hover:text-(--backgroundColor)! min-[900px]:text-[28px]";
  return (
    <div className="icons-section fixed max-w-(--cMaxWidth) w-(--cWidth) bottom-0 z-99 left-1/2 transform-[translateX(-50%)]">
      <nav aria-label="Social profiles">
        <div
          className="social-icons absolute -left-5 bottom-5 hidden flex-col gap-2 z-999 p-2.5 hover:[transition:0.3s] hover:text-(--backgroundColor) min-[900px]:flex min-[900px]:gap-5"
          data-cursor="icons"
          id="social"
        >
          <span className={spanClass}>
            <a
              className={linkClass}
              href={profile.socials[0].url}
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>
          </span>
          <span className={spanClass}>
            <a
              className={linkClass}
              href={profile.socials[1].url}
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn />
            </a>
          </span>
          <span className={spanClass}>
            <a
              className={linkClass}
              href={profile.socials[2].url}
              aria-label="X"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaXTwitter />
            </a>
          </span>
          <span className={spanClass}>
            <a
              className={linkClass}
              href={profile.socials[3].url}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
          </span>
          <span className={spanClass}>
            <a
              className={linkClass}
              href={profile.socials[4].url}
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF />
            </a>
          </span>
          <span className={spanClass}>
            <a
              className={linkClass}
              href={profile.whatsappUrl}
              aria-label={`WhatsApp ${profile.whatsappUsername}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp />
            </a>
          </span>
        </div>
      </nav>
      {/* <a
        className="resume-button absolute z-99 flex gap-1.25 bottom-10 right-0 w-auto text-nowrap tracking-[4px] text-[15px] leading-3.75 font-semibold text-[#a8a8a8]! cursor-pointer [transition:0.5s] origin-bottom-left transform-[translateX(100%)_rotateZ(-90deg)] hover:text-white! md:transform-none md:text-[20px] md:leading-5"
        href={`mailto:${profile.email}`}
      >
        <HoverLinks text="CONTACT" />
        <span>
          <TbNotes />
        </span>
      </a> */}
    </div>
  );
};
export default SocialIcons;
