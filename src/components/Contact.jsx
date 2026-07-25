import { Instagram, MessageCircle } from "lucide-react";
import { contact } from "../data/servicesData";

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-primary-600 text-sm font-semibold uppercase tracking-widest mb-3">
            Get In Touch
          </span>
          <h2 className="heading-lg mb-4">Ready to Get Started?</h2>
          <p className="text-neutral-500 mb-10">{contact.tagline}</p>

          <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto">
            <a
              href={`https://instagram.com/${contact.instagram.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 bg-white border border-neutral-200 rounded-2xl hover:border-primary-300 hover:shadow-lg hover:shadow-primary-500/10 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center text-white flex-shrink-0">
                <Instagram size={22} />
              </div>
              <div className="text-left">
                <p className="text-xs uppercase tracking-wide text-neutral-500">
                  Instagram
                </p>
                <p className="font-semibold text-neutral-900">
                  {contact.instagram}
                </p>
              </div>
            </a>

            <a
              href={`https://wa.me/6281295146820`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 bg-white border border-neutral-200 rounded-2xl hover:border-primary-300 hover:shadow-lg hover:shadow-primary-500/10 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center text-white flex-shrink-0">
                <MessageCircle size={22} />
              </div>
              <div className="text-left">
                <p className="text-xs uppercase tracking-wide text-neutral-500">
                  WhatsApp
                </p>
                <p className="font-semibold text-neutral-900">
                  {contact.whatsapp}
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
