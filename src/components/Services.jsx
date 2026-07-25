import { services } from "../data/servicesData";
import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-primary-600 text-sm font-semibold uppercase tracking-widest mb-3">
            What We Offer
          </span>
          <h2 className="heading-lg mb-4">Our Services</h2>
          <p className="text-neutral-500">
            Solusi lengkap untuk kebutuhan dokumen kamu — mulai dari perapihan
            format hingga jasa tulis tangan.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
