import React from "react";
import { MapPin, Download } from "lucide-react";
import profileImage from "../assets/profile.png";


const Hero = () => {
  return (
    <section
      id="home"
      className="
      min-h-screen
      flex
      items-center
      bg-linear-to-br
      from-[#1B2A4A]
      via-[#16233D]
      to-[#0F172A]
      pt-24
      "
    >
      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}

          <div>

            <div className="inline-flex items-center gap-2 border border-[#D4A843] rounded-full px-5 py-2 mb-8">
              <MapPin size={18} />
              Pune, India
            </div>

            <h1
              className="
              text-5xl
              md:text-7xl
              font-bold
              text-[#F5F0E8]
              leading-tight
              mb-6
              drop-shadow-[0_0_25px_rgba(212,168,67,0.3)]
              "
            >
              Subodh Singh
              <br />
              Bhadauria
            </h1>

            <h2
              className="
              text-[#D4A843]
              text-2xl
              md:text-3xl
              font-medium
              mb-8
              "
            >
              Business Development & Sales Leader
            Enterprise IT Solutions • Telecom • Hospitality
            </h2>

            <p
              className="
              text-slate-300
              text-lg
              leading-8
              max-w-2xl
              mb-10
              "
            >
              Helping organizations accelerate growth through Enterprise IT Solutions, Telecom Services, Cybersecurity, Cloud Technologies, and Managed Services. Backed by 20+ years of experience in sales leadership, customer relationship management, business development, and strategic account growth.
            </p>

            <div className="flex flex-wrap gap-4">

              <a
                href="#experience"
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
                View My Journey
              </a>

              <a
                href="#contact"
                className="
                border
                border-[#D4A843]
                px-8
                py-4
                rounded-xl
                text-white
                hover:bg-[#D4A843]
                hover:text-black
                transition
                "
              >
                Contact Me
              </a>

              <a
                href="/Subodh Singh-Resume.pdf"
                download
                className="
                flex
                items-center
                gap-2
                border
                border-[#D4A843]
                px-8
                py-4
                rounded-xl
                text-white
                hover:bg-[#D4A843]
                hover:text-black
                transition
                "
              >
                <Download size={18} />
                Resume
              </a>

            </div>

          </div>

          {/* RIGHT IMAGE */}

          <div className="flex justify-center">

            <div
              className="
              relative
              w-87.5
              h-87.5
              md:w-105
              md:h-105
              "
            >

              {/* Glow */}

              <div
                className="
                absolute
                inset-0
                rounded-full
                bg-[#D4A843]/20
                blur-3xl
                "
              />

              {/* Image */}

              <img
                src={profileImage}
                alt="Subodh Singh Bhadauria"
                className="
                relative
                w-full
                h-full
                object-cover
                rounded-full
                border-4
                border-[#D4A843]
                shadow-[0_0_40px_rgba(212,168,67,0.3)]
                "
              />

            </div>

          </div>

        </div>

      </div>
      
    </section>
  );
};

export default Hero;
