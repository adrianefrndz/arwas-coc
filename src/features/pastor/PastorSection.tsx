import randy from "../../assets/pastor-elders/randy.png";
import rodrigo from "../../assets/pastor-elders/rodrigo.png";
import davis from "../../assets/pastor-elders/davis.png";
type ChurchLeader = {
  image?: string;
  name: string;
  role: string;
};

const elders: ChurchLeader[] = [
  {
    image: rodrigo,
    name: "Bro. Rodrigo Coz",
    role: "Church Elder",
  },
  {
    image: davis,
    name: "Bro. Davis Yagin",
    role: "Church Elder",
  },
];

export default function PastorsSection() {
  return (
    <section className="bg-[#EBF4DD] py-5 md:pt-20 text-black text-center">
      <h2 className="text-2xl md:text-4xl font-bold text-primary">
        Pastor & Elders
      </h2>

      {/* Pastor */}
      <div className="flex justify-center mt-4 md:mt-8">
        <div className="transition pb-2">
          <img
            src={randy}
            alt={randy}
            className="w-20 h-20 md:w-50 md:h-50 rounded-full object-cover justify-center mx-auto"
          />
          <h4 className="text-[10px] md:text-sm font-semibold text-primary mt-2">
            Ptr. Randy Fernandez
          </h4>
          <span className="text-[10px] md:text-xs text-gray-600">
            Church Pastor
          </span>
        </div>
      </div>
      {/* Elders */}
      <div className="flex justify-center gap-16 mt-[-24px]">
        {elders.map((elder: any) => (
          <div key={elder.name} className="text-center pb-2">
            <img
              src={elder.image}
              alt={elder.name}
              className="w-20 h-20 md:w-50 md:h-50 rounded-full object-cover mx-auto"
            />
            <h4 className="text-[10px] md:text-sm font-semibold text-primary mt-2">
              {elder.name}
            </h4>
            <span className="text-[10px] md:text-xs text-gray-600">
              {elder.role}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
