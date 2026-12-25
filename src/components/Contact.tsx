import { MdArrowOutward, MdCopyright, MdEmail } from "react-icons/md";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { profile } from "../data/portfolio";
import Logo from "./Logo";

const Contact = () => {
  const year = new Date().getFullYear();
  const links = [
    {
      name: "GitHub",
      label: profile.socials[0].label,
      url: profile.socials[0].url,
      icon: <FaGithub aria-hidden="true" />,
    },
    {
      name: "LinkedIn",
      label: profile.socials[1].label,
      url: profile.socials[1].url,
      icon: <FaLinkedinIn aria-hidden="true" />,
    },
    {
      name: "X",
      label: profile.socials[2].label,
      url: profile.socials[2].url,
      icon: <FaXTwitter aria-hidden="true" />,
    },
    {
      name: "Instagram",
      label: profile.socials[3].label,
      url: profile.socials[3].url,
      icon: <FaInstagram aria-hidden="true" />,
    },
    {
      name: "Facebook",
      label: profile.socials[4].label,
      url: profile.socials[4].url,
      icon: <FaFacebookF aria-hidden="true" />,
    },
    {
      name: "WhatsApp",
      label: profile.whatsappUsername,
      url: profile.whatsappUrl,
      icon: <FaWhatsapp aria-hidden="true" />,
    },
    {
      name: "Email",
      label: profile.email,
      url: `mailto:${profile.email}`,
      icon: <MdEmail aria-hidden="true" />,
    },
  ];
  return (
    <footer
      className="contact-section section-container w-325 max-[1600px]:w-300 max-[1600px]:max-w-[calc(100%-160px)] max-[1400px]:w-225 max-[900px]:w-125 max-[900px]:max-w-(--cWidth) m-auto pb-15 mt-25 max-[901px]:mt-12.5 max-[901px]:pb-11"
      id="contact"
    >
      <div className="contact-container max-[901px]:w-[calc(100%-25px)]">
        <p className="contact-eyebrow uppercase tracking-[4px] text-[13px] font-semibold text-(--accentColor) m-[0_0_18px]">
          Contact
        </p>
        <div className="contact-flex grid grid-cols-[1.15fr_0.85fr] gap-17.5 items-start max-[901px]:grid-cols-[1fr] max-[901px]:gap-12">
          <div className="contact-main">
            <h2 className="text-[clamp(42px,5.5vw,76px)] leading-[1.05] font-semibold m-[0_0_24px]">
              Have a project
              <br />
              in{" "}
              <span className="bg-[linear-gradient(90deg,#a855f7,#e879f9)] [-webkit-background-clip:text] bg-clip-text text-transparent">
                mind?
              </span>
            </h2>
            <p className="contact-intro text-[18px] leading-[1.65] opacity-[0.82] max-w-140 m-[0_0_34px]">
              I&apos;m {profile.name}, a full-stack developer based in
              Chattogram, Bangladesh. I build business websites, dashboards,
              booking systems and custom web apps with Next.js, React and
              Node.js — and I&apos;m open to freelance projects.
            </p>
            <a
              className="contact-email inline-flex items-center gap-2.5 text-[clamp(19px,2.4vw,30px)] font-semibold pb-2 border-b-2 border-(--accentColor) wrap-anywhere"
              href={`mailto:${profile.email}`}
              data-cursor="disable"
            >
              {profile.email} <MdArrowOutward aria-hidden="true" />
            </a>
            <p className="contact-note mt-5.5 text-[16px] opacity-[0.8]">
              Prefer chat? Message me on WhatsApp as{" "}
              <a
                className="text-(--accentColor)! font-semibold"
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
              >
                {profile.whatsappUsername}
              </a>
              .
            </p>
          </div>
          <div className="contact-links-box">
            <h3 className="font-medium text-[15px] uppercase tracking-[3px] opacity-[0.75] m-[10px_0_8px]">
              Find me online
            </h3>
            <ul className="contact-links list-none m-0 p-0">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    {...(link.url.startsWith("mailto:")
                      ? {}
                      : { target: "_blank", rel: "noopener noreferrer" })}
                    data-cursor="disable"
                    className="contact-social flex items-center gap-4 py-4 px-1 text-[21px] border-b border-[rgba(234,229,236,0.18)] [transition:padding-left_0.25s_ease,border-color_0.25s_ease] hover:pl-3.5 hover:border-(--accentColor) max-[901px]:text-[18px] max-[901px]:gap-3"
                  >
                    <span className="contact-social-icon inline-flex text-(--accentColor) text-[22px]">
                      {link.icon}
                    </span>
                    <span className="contact-social-name font-semibold">
                      {link.name}
                    </span>
                    <span className="contact-social-label ml-auto text-[15px] opacity-[0.65] wrap-anywhere text-right max-[901px]:text-[13px]">
                      {link.label}
                    </span>
                    <MdArrowOutward
                      aria-hidden="true"
                      className="contact-social-arrow opacity-[0.7] shrink-0"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="contact-bottom flex justify-between items-center gap-6 flex-wrap mt-20 pt-7 border-t border-[rgba(234,229,236,0.18)] max-[901px]:mt-14 max-[901px]:flex-col max-[901px]:items-start">
          <p className="contact-credit flex items-center gap-3.5 text-[17px] m-0">
            <Logo size={34} />
            <span>
              Designed and Developed by{" "}
              <strong className="text-(--accentColor) font-semibold">
                {profile.name}
              </strong>
            </span>
          </p>
          <p className="contact-copyright flex items-center gap-2 text-[15px] opacity-[0.7] m-0">
            <MdCopyright aria-hidden="true" /> Mohammad Ammar. All rights
            reserved. {year}
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Contact;
