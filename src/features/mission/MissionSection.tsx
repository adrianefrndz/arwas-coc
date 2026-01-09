type MissionItem = {
  title: string;
  description: string;
};

const missionItems: MissionItem[] = [
  {
    title: "Worship God",
    description:
      "We gather to worship, pray, and grow deeper in our relationship with God.",
  },
  {
    title: "Grow Together",
    description:
      "We encourage spiritual growth through discipleship, fellowship, and biblical teaching.",
  },
  {
    title: "Make Disciples",
    description: "We inspire hope, share love, and make a positive impact.",
  },
];

export default function MissionSection() {
  return (
    <section id="mission" className="scroll-mt-24 bg-[#EBF4DD] py-5 md:py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-bold text-primary">
          Our Mission
        </h2>

        <p className="mt-4 max-w-3xl text-[12px] md:text-[16px] mx-auto text-gray-600">
          Our mission is to glorify God by worshipping God, nurturing faith, and
          making disciples with love, humility, and compassion.
        </p>

        <div className="mt-6 md:mt-12 grid gap-4 md:gap-8 md:grid-cols-3">
          {missionItems.map((item) => (
            <div
              key={item.title}
              className="py-3 px-1 md:p-6 rounded-xl bg-[#90AB8B] hover:shadow-lg transition">
              <h3 className="text-sm md:text-l font-semibold text-primary mb-1">
                {item.title}
              </h3>
              <p className="text-[12px] md:text-sm text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
