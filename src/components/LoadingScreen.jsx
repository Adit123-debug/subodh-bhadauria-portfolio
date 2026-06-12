import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#0F172A] flex items-center justify-center z-50 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-125 h-125 bg-[#D4A843]/10 rounded-full blur-3xl" />

      <div className="text-center relative z-10">

        {/* Initials */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1
            className="
            text-7xl
            md:text-8xl
            font-bold
            text-[#D4A843]
            tracking-wider
            "
          >
            SSB
          </h1>
        </motion.div>

        {/* Name */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="
          text-2xl
          md:text-3xl
          font-semibold
          text-[#F5F0E8]
          mt-6
          "
        >
          Subodh Singh Bhadauria
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="
          text-slate-400
          mt-3
          text-lg
          "
        >
          Business Development & Sales Leader
        </motion.p>

        {/* Progress Bar */}
        <div className="w-72 h-2 bg-slate-700 rounded-full mt-10 overflow-hidden mx-auto">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.5 }}
            className="h-full bg-[#D4A843]"
          />

        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-slate-500 mt-5 text-sm tracking-widest"
        >
          LOADING PORTFOLIO
        </motion.p>

      </div>
    </div>
  );
}
