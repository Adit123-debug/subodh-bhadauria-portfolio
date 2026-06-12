import { motion } from "framer-motion";
import {
  Calendar,
  Globe,
  Heart,
  Languages,
  Plane,
  Film,
  Leaf,
} from "lucide-react";

export default function Personal() {
  return (
    <section className="bg-[#16233D] py-28">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center text-5xl md:text-6xl font-bold text-[#D4A843] mb-4">
            Personal Profile
          </h2>

          <p className="text-center text-slate-400 mb-16">
            Beyond sales leadership and business excellence.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Personal Details */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
              bg-[#1B2A4A]
              border border-[#D4A843]/30
              rounded-3xl
              p-8
            "
          >
            <h3 className="text-2xl font-bold text-[#D4A843] mb-8">
              Personal Information
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <Calendar className="text-[#D4A843]" />
                <div>
                  <p className="text-slate-400 text-sm">
                    Date of Birth
                  </p>
                  <p>06 April 1986</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Globe className="text-[#D4A843]" />
                <div>
                  <p className="text-slate-400 text-sm">
                    Nationality
                  </p>
                  <p>Indian</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Heart className="text-[#D4A843]" />
                <div>
                  <p className="text-slate-400 text-sm">
                    Marital Status
                  </p>
                  <p>Married</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Languages className="text-[#D4A843]" />
                <div>
                  <p className="text-slate-400 text-sm">
                    Languages
                  </p>
                  <p>English, Hindi & Marathi</p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Hobbies */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
              bg-[#1B2A4A]
              border border-[#D4A843]/30
              rounded-3xl
              p-8
            "
          >
            <h3 className="text-2xl font-bold text-[#D4A843] mb-8">
              Interests & Hobbies
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              <div className="border border-[#D4A843]/30 rounded-2xl p-6 text-center hover:border-[#D4A843] transition-all">
                <Plane
                  size={40}
                  className="text-[#D4A843] mx-auto mb-4"
                />
                <p>Traveling</p>
              </div>

              <div className="border border-[#D4A843]/30 rounded-2xl p-6 text-center hover:border-[#D4A843] transition-all">
                <Film
                  size={40}
                  className="text-[#D4A843] mx-auto mb-4"
                />
                <p>Watching Movies</p>
              </div>

              <div className="border border-[#D4A843]/30 rounded-2xl p-6 text-center hover:border-[#D4A843] transition-all">
                <Leaf
                  size={40}
                  className="text-[#D4A843] mx-auto mb-4"
                />
                <p>Gardening</p>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

