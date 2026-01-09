import SectionTitle from "../../components/common/SectionTitle";

const services = ["Sunday Worship", "Bible Study", "Youth Fellowship"];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16">
      <SectionTitle title="Our Services" />
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {services.map((service) => (
          <div key={service} className="border p-6 rounded text-center">
            {service}
          </div>
        ))}
      </div>
    </section>
  );
}
