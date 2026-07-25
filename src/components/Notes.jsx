import { AlertCircle } from "lucide-react";
import { notes } from "../data/servicesData";

export default function Notes() {
  return (
    <section id="notes" className="section-padding">
      <div className="container-custom">
        <div className="relative bg-gradient-brand rounded-3xl p-8 sm:p-12 text-white overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                <AlertCircle size={24} />
              </div>
              <div>
                <h2 className="heading-md text-white">Important Notes</h2>
                <p className="text-white/70 text-sm mt-1">
                  Beberapa hal penting sebelum order.
                </p>
              </div>
            </div>

            <ul className="space-y-3 pl-1">
              {notes.map((note, i) => (
                <li key={i} className="flex items-start gap-3 text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-400 mt-2.5 flex-shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
