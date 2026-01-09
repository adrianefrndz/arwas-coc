const scrollingText = "Blessed & Saved";

export function AutoScrollText() {
  return (
    <section className="bg-[#3B4953] py-6 md:py-12 text-[8px] md:text-[16px]">
      <div className="overflow-hidden">
        <div className="flex animate-scroll-text">
          {/* Duplicate the text for seamless scroll */}
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
          <span className="text-white whitespace-nowrap mr-12">
            {scrollingText}
          </span>
        </div>
      </div>
    </section>
  );
}
