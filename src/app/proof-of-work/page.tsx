import { projectDetails } from "@/constants/resources";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import React from "react";

const ProofOfWorkPage = () => {
  return (
    <div className="w-full py-2">
      <h1 className="text-2xl sm:text-3xl font-semibold">Proof Of Work</h1>
      <div className="flex flex-col gap-5 mt-5">
        {projectDetails.map((item) => {
          const stackPreview = [...item.frameworks, ...item.tools];
          return (
            <div
              key={item.slug}
              className="border border-neutral-800 hover:border-white transition-colors duration-300 p-4 sm:p-5 rounded-2xl bg-neutral-950/50 flex flex-col gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-1">
                  <Link
                    href={`/proof-of-work/${item.slug}`}
                    className="block font-semibold text-xl sm:text-2xl hover:underline break-words"
                  >
                    {item.title}
                  </Link>
                  <p className="text-sm sm:text-base text-gray-400">
                    Role — {item.role}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {item.githubLink && (
                    <a
                      href={item.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-neutral-700 hover:border-white rounded-xl transition-colors"
                    >
                      <Github className="w-4 h-4 shrink-0" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {item.deployedLink && (
                    <a
                      href={item.deployedLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-xl bg-white text-black hover:bg-gray-200 transition-colors font-medium"
                    >
                      <ExternalLink className="w-4 h-4 shrink-0" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed break-words">
                {item.shortDescription}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap gap-2">
                  {stackPreview.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 text-xs sm:text-sm rounded-md bg-gray-800/80 text-gray-200 border border-neutral-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/proof-of-work/${item.slug}`}
                  className="inline-flex items-center gap-1 text-sm sm:text-base text-gray-300 hover:text-white transition-colors shrink-0 self-end sm:self-center"
                >
                  <span>Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProofOfWorkPage;
