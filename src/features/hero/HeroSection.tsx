import hero from "../../assets/hero.jpg";
export default function HeroSection() {
  const churchAddress = "Your Church Name, City, Province";

  const handleGetDirections = () => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      churchAddress
    )}`;
    window.open(mapsUrl, "_blank");
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center bg-[#EBF4DD]  text-black overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url(${hero})` }}
      />
      {/* Overlay */}

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-4">
        <h1 className="text-xl md:text-7xl font-bold">
          Welcome to Arwas Church of Christ
        </h1>

        <p className="mt-4 text-[12px] md:text-[16px]">
          Faith. Fellowship. Service. Together we walk with God.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={handleGetDirections}
            className="text-white text-[10px] md:text-sm bg-[#5A7863] py-2 px-3 md:px-6 md:py-3 rounded-lg hover:bg-[#90AB8B] hover:text-black transition">
            Get Directions
          </button>
        </div>
      </div>
    </section>
  );
}
