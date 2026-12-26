import React from "react";
import { SkillCategories } from "@/constants/resources";

const Skills = () => {
  return (
    <section className="flex flex-col gap-5 py-2 w-full">
      <h2 className="text-2xl font-semibold">
        what&apos;s usually in my terminal:
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        {SkillCategories.map((group) => (
          <div
            key={group.category}
            className="border border-neutral-800 hover:border-neutral-600 rounded-xl p-4 bg-neutral-950/60 transition-colors"
          >
            <h3 className="text-base sm:text-lg font-semibold text-white mb-3">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-sm sm:text-base rounded-md bg-gray-800/90 hover:bg-gray-700 text-gray-100 border border-neutral-700 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
