import { motion } from "framer-motion";

const timelineData = [
  {
  year: "2023 - Present",
  company: "Navdeep Technologies Pvt. Ltd.",
  role: "Senior Sales Manager",
  points: [
    "Driving enterprise IT solution sales across multiple industry sectors",
    "Cyber Security, Cloud, Data Center & Networking solutions consulting",
    "Managing strategic client relationships and business development",
    "Working with Microsoft, AWS, Azure, Fortinet, Sophos, Dell & HP solutions",
    "Supporting ISO, SOC2, DPDP, RBI and Cyber Security compliance projects",
    "Delivering Infrastructure Modernization and Digital Transformation solutions",
    "Collaborating with CXOs and IT leaders to design business-focused technology solutions"
  ],
},
  {
  year: "2022 - 2023",
  company: "Terminus Holidays (Club Mahindra)",
  role: "Sales Manager",
  points: [
    "Led customer acquisition and holiday membership sales initiatives",
    "Managed tele-calling teams, lead generation and appointment scheduling",
    "Conducted customer presentations and lifestyle holiday consultations",
    "Handled end-to-end sales cycle from prospecting to deal closure",
    "Built long-term customer relationships through consultative selling",
    "Achieved monthly sales targets while maintaining high customer satisfaction",
    "Coordinated holiday bookings, customer visits and post-sales support",
    "Contributed to business growth through referral and repeat customer programs",
  ],
},
  {
    year: "2018 - 2022",
    company: "Chandra Lakshmi Business Solution",
    role: "Airtel Business Partner",
    points: [
  "Managed Postpaid, Broadband, Leased Line and Enterprise Telecom sales",
  "Developed and maintained strong channel partner relationships",
  "Identified new business opportunities and market expansion strategies",
  "Coordinated with Airtel teams for service delivery and support",
  "Implemented sales initiatives to improve profitability and growth",
  "Monitored performance metrics and ensured target achievement",
    ],
  },
  {
    year: "2018",
    company: "Soham Telecom",
    role: "ASM (M&G)",
    points: [
  "Managed sales and operational activities across assigned territories",
  "Coordinated distributor performance and channel partner support",
  "Conducted product demonstrations and customer engagement programs",
  "Monitored sales performance and target achievement",
  "Provided training and guidance to sales representatives",
  "Ensured smooth execution of business development initiatives",
    ],
  },
  {
    year: "2016 - 2017",
    company: "Bharti Airtel Ltd.",
    role: "Channel Sales Partner",
    points: [
  "Managed corporate and business customer accounts",
  "Handled enterprise mobility and connectivity solutions",
  "Monitored MIS reporting and sales performance metrics",
  "Supported business acquisition and customer retention activities",
  "Collaborated with channel partners to achieve business goals",
  "Promoted Airtel 4G and digital service offerings",
  "Maintained strong customer relationships and service standards",
    ],
  },
  {
    year: "2011 - 2016",
    company: "Vega Communication",
    role: "Sales Manager",
    points: [
  "Led a team of 4 Team Leaders and 15 Sales Executives",
  "Managed customer acquisition and account development programs",
  "Designed and executed territory sales strategies",
  "Monitored team productivity and target achievement",
  "Built strong relationships with channel partners and distributors",
  "Conducted sales reviews, coaching and performance evaluations",
  "Ensured consistent achievement of revenue objectives",
  "Supported business expansion across assigned markets",
    ],
  },
  {
    year: "2006 - 2011",
    company: "Vega Communication",
    role: "Backend Coordinator",
    points: [
  "Managed KYC verification and compliance processes",
  "Maintained operational MIS reports and sales databases",
  "Coordinated voice and data service activation processes",
  "Supported sales teams with backend operational assistance",
  "Ensured accurate documentation and record management",
  "Monitored customer onboarding and service provisioning",
  "Maintained operational efficiency and process compliance",
    ],
  },
  {
    year: "2005 - 2006",
    company: "Aditya Agency",
    role: "Team Leader",
    points: [
  "Led and supervised sales executive teams",
  "Managed customer acquisition and sales scheduling activities",
  "Handled KYC approval and documentation processes",
  "Supported sales planning and daily operational activities",
  "Monitored team performance and target achievement",
  "Maintained customer service quality and satisfaction standards",
    ],
  },
  {
    year: "2003 - 2005",
    company: "Bharti Airtel Ltd.",
    role: "Backend Executive",
    points: [
  "Managed bulk customer activations and service requests",
  "Maintained customer databases and operational records",
  "Prepared business reports and MIS documentation",
  "Supported telecom service activation processes",
  "Handled customer documentation verification",
  "Coordinated with multiple departments for service delivery",
  "Ensured data accuracy and operational compliance",
    ],
  },
];

export default function Timeline() {
  return (
    <section
      id="experience"
      className="py-28 bg-[#16233D]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-center text-5xl md:text-6xl font-bold text-[#D4A843] mb-4">
            Career Journey
          </h2>

          <p className="text-center text-xl text-slate-300 mb-3">
            From Backend Executive to Sales Leadership
          </p>

          <p className="text-center text-slate-400 mb-16">
            20+ Years of Growth Across Telecom & Hospitality
          </p>
        </motion.div>

        {/* Timeline Line */}

        <div className="flex items-center mb-12">
          <div className="h-1 bg-[#D4A843] flex-1 rounded-full" />

          <div className="mx-5 w-7 h-7 rounded-full bg-[#D4A843]
          shadow-[0_0_30px_rgba(212,168,67,0.9)]" />

          <div className="h-1 bg-[#D4A843] flex-1 rounded-full" />
        </div>

        {/* Cards */}

        <div className="overflow-x-auto no-scrollbar pb-6">
          <div className="flex gap-8 min-w-max">

            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.03,
                }}
                className="
                relative
                w-90
                bg-[#1B2A4A]
                border
                border-[#D4A843]/30
                rounded-3xl
                p-7
                shadow-lg
                hover:border-[#D4A843]
                hover:shadow-[0_0_35px_rgba(212,168,67,0.2)]
                transition-all
                duration-300
                "
              >

                <div className="absolute -top-3 left-8">
                  <div
                    className="
                    w-6
                    h-6
                    bg-[#D4A843]
                    rounded-full
                    border-4
                    border-[#16233D]
                  "
                  />
                </div>

                <span
                  className="
                  inline-block
                  px-4
                  py-1
                  rounded-full
                  bg-[#D4A843]/10
                  text-[#D4A843]
                  text-sm
                  font-semibold
                  mb-5
                  "
                >
                  {item.year}
                </span>

                <h3 className="text-2xl font-bold text-[#F5F0E8] mb-2">
                  {item.company}
                </h3>

                <p className="text-[#D4A843] font-medium mb-5">
                  {item.role}
                </p>

                <ul className="space-y-3">
                  {item.points.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start text-slate-300 text-sm"
                    >
                      <span className="text-[#D4A843] mr-3">
                        ●
                      </span>

                      {point}
                    </li>
                  ))}
                </ul>

              </motion.div>
            ))}

          </div>
        </div>

        {/* Airtel Legacy */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="
          mt-20
          bg-[#1B2A4A]
          border
          border-[#D4A843]/30
          rounded-3xl
          p-10
          text-center
          "
        >
          <h3 className="text-3xl font-bold text-[#D4A843] mb-4">
            Airtel Ecosystem Legacy
          </h3>

          <p className="max-w-4xl mx-auto text-slate-300 leading-8">
            Nearly 19 years of continuous contribution across
            Airtel's sales, channel management, operations,
            customer acquisition, and business growth ecosystem.
            This extensive experience laid the foundation for a
            successful transition into Hospitality & Lifestyle
            Sales with Club Mahindra, where customer-centric
            selling and relationship management continue to drive
            success.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
