const HoverLinks = ({ text, cursor }: { text: string; cursor?: boolean }) => {
  return (
    <div
      className="hover-link relative flex text-nowrap overflow-hidden"
      data-cursor={!cursor && `disable`}
    >
      <div className="hover-in relative [transition:0.3s] [.hover-link:hover_&]:transform-[translateY(-100%)] [.hover-link:hover_&]:text-(--accentColor)">
        {text}{" "}
        <div aria-hidden="true" className="flex absolute top-full left-0">
          {text}
        </div>
      </div>
    </div>
  );
};

export default HoverLinks;
