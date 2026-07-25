import { ArrowRight, Clock, ShieldCheck } from "lucide-react";
import wordIcon from "../assets/word.png";
import excelIcon from "../assets/excel.png";
import powerpointIcon from "../assets/powerpoint.png";

export default function Hero() {
  const officeApps = [
    { src: wordIcon, alt: "Microsoft Word" },
    { src: excelIcon, alt: "Microsoft Excel" },
    { src: powerpointIcon, alt: "Microsoft PowerPoint" },
  ];
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10 bg-gradient-soft" />
      <div className="absolute top-20 right-0 w-72 h-72 bg-accent-400/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl -z-10" />

      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-xs font-semibold rounded-full mb-6">
              ✨ Affordable Price & Guaranteed Quality
            </span>
            <h1 className="heading-xl mb-6">
              Bingung deadline
              <br />
              tugas <span className="text-primary-600">numpuk?</span>
            </h1>
            <p className="text-lg text-neutral-700 mb-8 max-w-lg">
              FlowFormatting hadir sebagai solusi tepat untuk perapihan format,
              jasa ketik, dan jasa tulis. Kami selalu ada 24/7 untukmu!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="#services" className="btn-primary">
                Explore Services <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn-secondary">
                Contact Us
              </a>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-neutral-700">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-primary-600" />
                <span>24/7 Available</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-primary-600" />
                <span>Guaranteed Quality</span>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-brand rounded-3xl rotate-6" />
              <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl p-8 flex flex-col justify-center items-center gap-6 hover:-rotate-2 transition-transform">
                <div className="grid grid-cols-3 gap-4 w-full">
                  {officeApps.map((app) => (
                    <div
                      key={app.alt}
                      className="aspect-square bg-white rounded-2xl shadow-md p-3 flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      <img
                        src={app.src}
                        alt={app.alt}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ))}
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-2xl text-neutral-900">
                    Flow<span className="text-primary-600">Formatting</span>
                  </p>
                  <p className="text-sm text-neutral-500 mt-1">
                    Word • Excel • PowerPoint
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
