import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
}
const WorkImage = ({ image, alt = "Project preview", link }: Props) => (
  <div className="work-image group flex w-full justify-center">
    <div className="work-image-in relative">
      {link && (
        <a
          className="work-link absolute bottom-2.5 right-2.5 bg-(--backgroundColor) w-12.5 rounded-[50px] h-12.5 flex justify-center items-center text-[25px] shadow-[0px_0px_10px_0px_rgba(255,255,255,0.5),inset_0px_0px_10px_0px_#393939] [transition:0.3s] opacity-0 hover:text-inherit! group-hover:opacity-100 focus-visible:opacity-100"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open project"
        >
          <MdArrowOutward />
        </a>
      )}
      <img
        className="max-w-full max-h-87.5 [@media(height>650px)_and_(height<=900px)]:max-h-62.5 [@media(height<=650px)]:max-h-50 max-[1026px]:w-full max-[1026px]:h-auto max-[1026px]:block"
        src={image}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
    </div>
  </div>
);
export default WorkImage;
