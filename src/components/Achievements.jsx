import { Trophy, Award, Star } from "lucide-react";
import { motion } from "framer-motion";
import tataAward from "../assets/tata-award.jpeg";

const achievements = [
{
title: "Highest Quarterly Sales Trophy & Certificate",
year: "2008",
icon: Trophy,
},
{
title: "Best Employee Award",
year: "2011",
icon: Award,
},
{
title: "Best Corporate Sales Team Award",
year: "Q3 2015",
icon: Star,
},
{
title: "Best Team Award",
year: "2018",
icon: Trophy,
},
];

export default function Achievements() {
return ( <section
   id="achievements"
   className="max-w-7xl mx-auto px-6 py-28"
 >
<motion.div
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
> <h2 className="text-center text-5xl md:text-6xl font-bold text-[#D4A843] mb-4">
Achievements </h2>

```
    <p className="text-center text-slate-400 mb-16">
      Recognition earned through consistent performance and leadership.
    </p>
  </motion.div>

  {/* Existing Awards */}
  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
    {achievements.map((item, index) => {
      const Icon = item.icon;

      return (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          whileHover={{
            y: -10,
            scale: 1.03,
          }}
          className="
            bg-[#16233D]
            border border-[#D4A843]/30
            rounded-3xl
            p-8
            text-center
            hover:border-[#D4A843]
            hover:shadow-[0_0_25px_rgba(212,168,67,0.25)]
            transition-all
          "
        >
          <div className="flex justify-center mb-5">
            <Icon
              size={55}
              className="text-[#D4A843]"
            />
          </div>

          <h3 className="font-semibold text-lg text-[#F5F0E8] mb-4">
            {item.title}
          </h3>

          <span className="inline-block px-4 py-2 rounded-full bg-[#D4A843]/10 text-[#D4A843] font-semibold">
            {item.year}
          </span>
        </motion.div>
      );
    })}
  </div>

  {/* Featured Achievement */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="
      bg-[#16233D]
      border border-[#D4A843]/30
      rounded-3xl
      p-8
      max-w-4xl
      mx-auto
      hover:border-[#D4A843]
      transition-all
    "
  >
    <img
      src={tataAward}
      alt="TATA Tele Business Services Award"
      className="
        w-full
        rounded-2xl
        mb-6
        border border-[#D4A843]/20
      "
    />

    <h3 className="text-2xl font-bold text-[#D4A843] mb-3">
      TATA Tele Business Services
    </h3>

    <p className="text-[#F5F0E8] text-lg mb-4">
      2nd Runner-Up – Highest Installed MRC
    </p>

    <p className="text-slate-300 leading-relaxed">
      Awarded for achieving one of the highest Installed Monthly
      Recurring Charges (MRC), recognizing outstanding performance
      in enterprise telecom sales, customer acquisition, and revenue
      contribution.
    </p>
  </motion.div>
</section>
);
}
