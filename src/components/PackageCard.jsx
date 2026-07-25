import { Check, Star } from "lucide-react";

export default function PackageCard({ pkg }) {
  return (
    <article
      className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 ${
        pkg.highlight
          ? "bg-gradient-brand text-white shadow-2xl shadow-primary-500/30 scale-105"
          : "bg-white border border-neutral-200 shadow-sm hover:shadow-xl hover:shadow-primary-500/10"
      }`}
    >
      {pkg.highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 bg-accent-500 text-white text-xs font-semibold px-4 py-1 rounded-full shadow-lg">
          <Star size={12} fill="white" /> Most Popular
        </span>
      )}

      <h3
        className={`font-display font-bold text-2xl mb-1 ${
          pkg.highlight ? "text-white" : "text-neutral-900"
        }`}
      >
        {pkg.name}
      </h3>
      <p
        className={`text-sm mb-6 ${
          pkg.highlight ? "text-white/80" : "text-neutral-500"
        }`}
      >
        Perapihan dokumen {pkg.range}
      </p>

      <ul className="space-y-3">
        {pkg.features.map((feature) => (
          <li
            key={feature}
            className={`flex items-start gap-2 text-sm ${
              pkg.highlight ? "text-white/90" : "text-neutral-700"
            }`}
          >
            <Check
              size={16}
              className={`mt-0.5 flex-shrink-0 ${
                pkg.highlight ? "text-accent-100" : "text-primary-600"
              }`}
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={`mt-8 block text-center py-3 rounded-full font-medium transition-colors ${
          pkg.highlight
            ? "bg-white text-primary-700 hover:bg-primary-50"
            : "bg-primary-700 text-white hover:bg-primary-800"
        }`}
      >
        Choose {pkg.name}
      </a>
    </article>
  );
}
