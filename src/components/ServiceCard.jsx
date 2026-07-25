import { Check } from "lucide-react";

export default function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="group bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-primary-500/10 border border-neutral-200 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200">
      <div className="w-14 h-14 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center mb-5 group-hover:bg-primary-700 group-hover:text-white transition-colors">
        <Icon size={26} />
      </div>

      <h3 className="heading-md mb-2">{service.title}</h3>
      <p className="text-neutral-500 text-sm mb-6">{service.description}</p>

      <div className="space-y-5">
        {service.categories.map((cat) => (
          <div key={cat.name}>
            <h4 className="text-xs font-semibold text-primary-700 uppercase tracking-wider mb-2">
              {cat.name}
            </h4>
            <ul className="space-y-1.5">
              {cat.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-neutral-700"
                >
                  <Check
                    size={16}
                    className="text-primary-600 mt-0.5 flex-shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}
