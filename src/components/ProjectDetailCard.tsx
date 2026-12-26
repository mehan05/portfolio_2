import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

interface ProjectDetailCardProps {
  title: string;
  role: string;
  image: string;
  longDescription: string;
  frameworks: string[];
  tools: string[];
  githubLink: string;
  deployedLink: string;
}

const ProjectDetailCard = ({
  title,
  role,
  image,
  longDescription,
  frameworks,
  tools,
  githubLink,
  deployedLink,
}: ProjectDetailCardProps) => {
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 w-full">
        <div className="min-w-0 flex-1 space-y-1.5">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold break-words">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-gray-400">Role — {role}</p>
        </div>

        <div className="flex flex-wrap gap-3 items-center shrink-0">
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-sm sm:text-base border border-neutral-700 hover:border-white rounded-xl transition-colors"
            >
              <Github className="w-4 h-4 shrink-0" />
              <span>GitHub</span>
            </a>
          )}
          {deployedLink && (
            <a
              href={deployedLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-sm sm:text-base rounded-xl bg-white text-black hover:bg-gray-200 transition-colors font-medium"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>

      {image && image.length > 0 && (
        <div className="my-6 w-full flex items-center justify-center">
          <Image
            src={image}
            alt={title}
            height={400}
            width={700}
            className="rounded-xl border border-neutral-800 object-contain w-full max-w-2xl h-auto"
          />
        </div>
      )}

      <div className="mt-6 space-y-6">
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-semibold">Overview</h2>
          <p className="w-full break-words text-gray-200 leading-relaxed">
            {longDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-neutral-800 rounded-xl p-4 bg-neutral-950/50">
            <h3 className="text-lg sm:text-xl font-semibold mb-3">
              Frameworks &amp; Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              {frameworks.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 text-sm sm:text-base rounded-md bg-gray-800/90 text-gray-100 border border-neutral-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-neutral-800 rounded-xl p-4 bg-neutral-950/50">
            <h3 className="text-lg sm:text-xl font-semibold mb-3">Tools</h3>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 text-sm sm:text-base rounded-md bg-neutral-900 text-gray-200 border border-neutral-700"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailCard;
