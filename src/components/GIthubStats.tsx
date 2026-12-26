import React from "react";
import GitHubCalendar from "react-github-calendar";

const GIthubStats = () => {
  return (
    <section className="flex flex-col items-center gap-5 w-full py-2">
      <div className="flex w-full justify-start sm:justify-center">
        <p className="text-2xl font-semibold">Github Stats</p>
      </div>
      <div className="w-full overflow-x-auto pb-2">
        <div className="w-fit mx-auto">
          <GitHubCalendar username="mehan05" year={2025} />
        </div>
      </div>
    </section>
  );
};

export default GIthubStats;
