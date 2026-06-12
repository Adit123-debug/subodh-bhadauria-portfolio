import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl md:text-6xl font-bold text-center text-[#D4A843] mb-12">
          About Me
        </h2>

        <div className="bg-[#16233D] border border-[#D4A843]/30 rounded-3xl p-8 md:p-12">

          <p className="text-lg leading-10 text-slate-300">

          With more than two decades of experience in Sales,
          Channel Management, Customer Relationship Management,
          and Business Development, I have built a strong
          reputation for driving business growth, developing
          high-performing teams, and creating long-term customer
          relationships across Telecom, Distribution, Hospitality,
          and Technology sectors.

          <br />
          <br />

          My professional journey began in 2003 within the
          Airtel ecosystem, where I progressed from Backend
          Executive to leadership positions including Team Leader,
          Backend Coordinator, Sales Manager, Channel Sales Partner,
          and Business Partner. Over nearly 19 years, I gained
          extensive expertise in Telecom Sales, Operations
          Management, Corporate Account Handling, MIS Reporting,
          KYC Compliance, and Team Leadership.

          <br />
          <br />

          In 2022, I expanded my expertise into the Hospitality
          industry with Club Mahindra, applying my consultative
          sales approach and customer relationship skills in a
          new domain. Since 2023, I have been associated with
          Navdeep Technologies Pvt. Ltd., contributing to business
          development, client acquisition, and revenue growth
          initiatives while continuing to deliver value-driven
          sales solutions.

          <br />
          <br />

          Throughout my career, I have remained committed to
          professional excellence, target achievement, team
          development, and customer-centric leadership. My
          journey reflects adaptability, consistency, and a
          passion for delivering results in competitive business
          environments.

        </p>
          <div className="mt-12 border border-[#D4A843]/30 rounded-3xl p-8 bg-[#16233D]">
  <h3 className="text-2xl font-bold text-[#D4A843] mb-4">
    Professional Highlights
  </h3>

  <div className="grid md:grid-cols-3 gap-6">

    <div>
      <h4 className="font-bold text-xl">20+</h4>
      <p className="text-slate-300">
        Years of Professional Experience
      </p>
    </div>

    <div>
      <h4 className="font-bold text-xl">19 Years</h4>
      <p className="text-slate-300">
        Airtel Ecosystem Contribution
      </p>
    </div>

    <div>
      <h4 className="font-bold text-xl">4 Awards</h4>
      <p className="text-slate-300">
        Recognized Performance Excellence
      </p>
    </div>

    </div>
  </div>

          <div className="mt-10 border-l-4 border-[#D4A843] pl-6">
            <p className="text-xl italic text-[#D4A843]">
              "Building relationships, developing teams, and delivering
              results for over two decades."
            </p>
          </div>

        </div>

        {/* Professional Highlights */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <div className="bg-[#16233D] border border-[#D4A843]/30 rounded-3xl p-8 text-center hover:-translate-y-2 transition-all">
            <h3 className="text-4xl font-bold text-[#D4A843]">
              20+
            </h3>
            <p className="mt-3 text-slate-300">
              Years of Professional Experience
            </p>
          </div>

          <div className="bg-[#16233D] border border-[#D4A843]/30 rounded-3xl p-8 text-center hover:-translate-y-2 transition-all">
            <h3 className="text-4xl font-bold text-[#D4A843]">
              19 Years
            </h3>
            <p className="mt-3 text-slate-300">
              Airtel Ecosystem Contribution
            </p>
          </div>

          <div className="bg-[#16233D] border border-[#D4A843]/30 rounded-3xl p-8 text-center hover:-translate-y-2 transition-all">
            <h3 className="text-4xl font-bold text-[#D4A843]">
              4 Awards
            </h3>
            <p className="mt-3 text-slate-300">
              Recognized Performance Excellence
            </p>
          </div>

        </div>
      </motion.div>
    </section>
  );
}

