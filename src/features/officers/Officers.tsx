type Officer = { name: string; position: string; photo: string };
import mock from "../../assets/pastor-elders/randy.png";
import adriane from "../../assets/youth-officers/adriane.jpg";

const churchOfficers: Officer[] = [
  {
    name: "Juan Dela Cruz",
    position: "President",
    photo: mock,
  },
  {
    name: "Maria Santos",
    position: "Vice President",
    photo: mock,
  },
];

const youthOfficers: Officer[] = [
  {
    name: "Bryan Bayota",
    position: "President",
    photo: mock,
  },
  {
    name: "Adriane Fernandez",
    position: "Vice President",
    photo: adriane,
  },
  {
    name: "Jonard Coz",
    position: "Secretary",
    photo: mock,
  },
  {
    name: "Kate Rivera",
    position: "Treasurer",
    photo: mock,
  },
  {
    name: "Dara Delos Santos",
    position: "Business Manager",
    photo: mock,
  },
];

export default function ChurchOfficersSection() {
  return (
    <section
      id="officers"
      className="scroll-mt-10 bg-[#EBF4DD] text-black py-5 md:pb-20 md:pt-10">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <OfficersGroup title="Church Officers" officers={churchOfficers} />
        <OfficersGroup title="Youth Officers" officers={youthOfficers} />
      </div>
    </section>
  );
}

function OfficersGroup({
  title,
  officers,
}: {
  title: string;
  officers: Officer[];
}) {
  return (
    <div className="mb-8">
      <h3 className="text-l md:text-xl font-bold mb-4">{title}</h3>

      <div className="flex flex-wrap justify-center gap:2 md:gap-4">
        {officers.map((officer) => (
          <OfficerCard key={officer.name} officer={officer} />
        ))}
      </div>
    </div>
  );
}

function OfficerCard({ officer }: { officer: Officer }) {
  return (
    <div className="w-25 md:w-35 transition pb-2 md:mx-2">
      <img
        src={officer.photo}
        alt={officer.name}
        className="w-15 h-15 md:w-35 md:h-35 object-cover justify-center mx-auto rounded-full"
      />
      <h4 className="text-[10px] md:text-sm font-semibold text-primary mt-2">
        {officer.name}
      </h4>
      <p className="text-[8px] md:text-xs text-gray-600">{officer.position}</p>
    </div>
  );
}
