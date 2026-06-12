import { motion } from "framer-motion";

const coreSkills = [
  "Lead Management",
  "Team Handling",
  "B2B Sales",
  "Channel Sales",
  "KYC Processing",
  "MIS Reporting",
  "Customer Relationship Management",
  "Telecom Products",
  "Holiday Sales",
  "Target Achievement",
];

export default function Skills() {
  return (
    <section className="bg-[#16233D] py-28">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center text-5xl md:text-6xl font-bold text-[#D4A843] mb-4">
            Skills & Expertise
          </h2>

          <p className="text-center text-slate-400 mb-16">
            Expertise developed through two decades of leadership,
            sales excellence, and customer engagement.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Core Skills */}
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
              Core Skills
            </h3>

            <div className="flex flex-wrap gap-4">
              {coreSkills.map((skill) => (
                <span
                  key={skill}
                  className="
                    px-5 py-3
                    rounded-full
                    bg-[#16233D]
                    border border-[#D4A843]/40
                    hover:bg-[#D4A843]
                    hover:text-black
                    transition-all
                    duration-300
                    cursor-default
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Technical Skills */}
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
              Technical Skills
            </h3>

            <div className="space-y-5">

              <div
                className="
                  border border-[#D4A843]/30
                  rounded-2xl
                  p-6
                  hover:border-[#D4A843]
                  transition-all
                "
              >
                <h4 className="font-semibold text-lg">
                  MS Excel
                </h4>

                <p className="text-slate-400 mt-2">
                  Basic spreadsheet management, reporting,
                  and operational data handling.
                </p>
              </div>

              <div
                className="
                  border border-[#D4A843]/30
                  rounded-2xl
                  p-6
                  hover:border-[#D4A843]
                  transition-all
                "
              >
                <h4 className="font-semibold text-lg">
                  Diploma in Computer Financial Services
                </h4>

                <p className="text-slate-400 mt-2">
                  ACC Computer Education (YCMOU)
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

