import React from "react";
import { ExperienceContent } from "@/constants/resources";

const Experience = () => {
  return (
    <section className="w-full flex flex-col gap-5 py-2">
      <h2 className="font-bold text-2xl">Experience</h2>
      <div className="w-full flex flex-col gap-4">
        {ExperienceContent.map((item, key) => (
          <div
            key={key}
            className="bg-black w-full text-white border border-neutral-800 rounded-xl p-5 flex flex-col gap-2"
          >
            <h3 className="font-bold text-xl">{item.title}</h3>
            <p className="text-base sm:text-lg text-gray-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
