import church1 from "../../assets/gallery/church1.jpg";
import church2 from "../../assets/gallery/church2.jpg";
import church3 from "../../assets/gallery/church3.jpg";
import church4 from "../../assets/gallery/church4.jpg";
import church5 from "../../assets/gallery/church5.jpg";
import church6 from "../../assets/gallery/church6.jpg";
import church7 from "../../assets/gallery/church7.jpg";
import church8 from "../../assets/gallery/church8.jpg";

const galleryPhotos = [
  { src: church1, size: "large" },
  { src: church2, size: "small" },
  { src: church3, size: "large" },
  { src: church4, size: "small" },
  { src: church5, size: "large" },
  { src: church6, size: "small" },
  { src: church7, size: "large" },
  { src: church8, size: "small" },
];

export function AutoScrollGallery() {
  return (
    <section className="bg-[#EBF4DD] py-12">
      <div className="max-w-full">
        <div className="overflow-hidden">
          <div className="flex animate-scroll gap-6 md:gap-12 justify-center items-center">
            {galleryPhotos.concat(galleryPhotos).map((photo, i) => (
              <img
                key={i}
                src={photo.src}
                alt={`Gallery ${i}`}
                className={`
                  object-cover rounded-xl
                  ${
                    photo.size === "large"
                      ? "w-35 h-45 md:w-75 md:h-90"
                      : "w-35 h-35 md:w-75 md:h-75"
                  }
                `}
              />
            ))}
            {galleryPhotos.concat(galleryPhotos).map((photo, i) => (
              <img
                key={i}
                src={photo.src}
                alt={`Gallery ${i}`}
                className={`
                  object-cover rounded-xl
                  ${
                    photo.size === "large"
                      ? "w-35 h-45 md:w-75 md:h-90"
                      : "w-35 h-35 md:w-75 md:h-75"
                  }
                `}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
