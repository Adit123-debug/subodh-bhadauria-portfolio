import { Phone, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#0F172A] py-28"
    >
      <div className="max-w-5xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center text-5xl md:text-6xl font-bold text-[#D4A843] mb-4">
            Let's Connect
          </h2>

          <p className="text-center text-slate-400 mb-16">
            Open to professional networking, business discussions,
            and new opportunities.
          </p>
        </motion.div>

        <div
          className="
            bg-[#16233D]
            border border-[#D4A843]/30
            rounded-3xl
            p-10
          "
        >

          <div className="grid md:grid-cols-3 gap-8 text-center">

            <div>
              <Phone
                size={40}
                className="text-[#D4A843] mx-auto mb-4"
              />
              <h3 className="font-bold mb-2">Phone</h3>
              <p className="text-slate-300">
                +91 9890611611
              </p>
            </div>

            <div>
              <Mail
                size={40}
                className="text-[#D4A843] mx-auto mb-4"
              />
              <h3 className="font-bold mb-2">Email</h3>
              <p className="text-slate-300 break-all">
                subodh121.singh@gmail.com
              </p>
            </div>

            <div>
              <MapPin
                size={40}
                className="text-[#D4A843] mx-auto mb-4"
              />
              <h3 className="font-bold mb-2">Location</h3>
              <p className="text-slate-300">
                Pune, Maharashtra, India
              </p>
            </div>

          </div>

          <div className="flex justify-center gap-5 mt-12 flex-wrap">

            <a
              href="tel:+919890611611"
              className="
                bg-[#D4A843]
                text-black
                px-8
                py-4
                rounded-xl
                font-semibold
                hover:scale-105
                transition
              "
            >
              Call Now
            </a>

            <a
              href="mailto:subodh121.singh@gmail.com"
              className="
                border border-[#D4A843]
                px-8
                py-4
                rounded-xl
                hover:bg-[#D4A843]
                hover:text-black
                transition
              "
            >
              Send Email
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}
