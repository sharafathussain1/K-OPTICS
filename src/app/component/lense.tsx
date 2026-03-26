"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const lenses = [
  {
    name: "Transition",
    video: "/3.mp4",
    description:
      "They quickly darken in sunlight and fade back to clear indoors: protecting you from UV rays and filtering blue-violet light. Available in prescription and non-prescription glasses.",
  },
  {
    name: "Blue-violet light",
    video: "/1.mp4",
    description:
      "Designed to reduce exposure to blue-violet light from natural and artificial sources. Available in prescription and non-prescription glasses.",
  },
  {
    name: "Prescription sun",
    video: "/2.mp4",
    description:
      "Protect your eyes from the sun, without compromising on your vision needs. Choose prescription sun lenses on any frame.",
  },
];

export default function LensesSection() {
  const [selectedLens, setSelectedLens] = useState(lenses[0]);

  return (
    <div
      className="w-full flex justify-center items-center flex-col"
      style={{ backgroundColor: "#e4f2f2" }}
    >
      {/* ✅ Video Section with Animation */}
      <div className="flex justify-center items-center overflow-hidden w-full h-[250px] sm:h-[350px] lg:h-[450px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedLens.video}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-5/6 h-full mt-5  "
          >
            <video
              className="w-full h-full object-cover"
              src={selectedLens.video}
              autoPlay
              muted
              loop
              playsInline
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-2 w-full lg:w-5/6">
        {/* Categories */}
        <div className="p-5 lg:p-9 md:p-8">
          <h1 className="font-sans font-bold text-xl sm:text-2xl lg:text-4xl">
            Our Lenses
          </h1>
          <div className="mt-7 lg:mt-10 sm:mt-9 flex flex-col space-y-4">
            {lenses.map((lens, index) => (
              <div
                key={index}
                onClick={() => setSelectedLens(lens)}
                className={`font-serif text-[13px] sm:text-xl lg:text-2xl cursor-pointer w-fit relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-blue-500 after:transition-all after:duration-300 ${
                  selectedLens.name === lens.name
                    ? "after:w-full font-bold text-blue-700"
                    : "after:w-0 hover:after:w-full"
                }`}
              >
                {lens.name}
              </div>
            ))}
          </div>

          <Button className="border-black border-2 p-1 mt-7 text-[8px] lg:text-[14px] lg:p-2 focus:border-blue-500">
            DISCOVER ALL LENSES
          </Button>
        </div>

        {/* ✅ Description Section with Animation */}
        <div className="p-5 lg:p-9 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedLens.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="font-sans text-xl font-bold lg:text-4xl">
                {selectedLens.name}
              </h1>
              <p className="mt-6 text-[11px] sm:text-sm lg:text-xl">
                {selectedLens.description}
              </p>
              <Button className="border-black border-2 p-1 mt-5 text-[8px] lg:text-[14px] lg:p-2 focus:border-blue-500">
                SHOP {selectedLens.name.toUpperCase()} LENSES
              </Button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
