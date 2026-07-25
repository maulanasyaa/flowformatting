import { packages } from "../data/servicesData";
import PackageCard from "./PackageCard";

export default function Packages() {
  return (
    <section id="packages" className="section-padding bg-primary-50/50">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-primary-600 text-sm font-semibold uppercase tracking-widest mb-3">
            Formatting Packages
          </span>
          <h2 className="heading-lg mb-4">Choose Your Package</h2>
          <p className="text-neutral-500">
            Pilih paket perapihan format yang sesuai dengan jumlah halaman
            dokumen kamu.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 md:gap-6 items-center">
          {packages.map((pkg) => (
            <PackageCard key={pkg.name} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}
