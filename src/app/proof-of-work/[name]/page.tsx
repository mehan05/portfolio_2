import ProjectDetailCard from "@/components/ProjectDetailCard";
import { projectDetails } from "@/constants/resources";
import Link from "next/link";
import React from "react";

const ProjectDetailPage = async ({
  params,
}: {
  params: Promise<{ name: string }>;
}) => {
  const { name } = await params;

  const project = projectDetails.find(
    (item) =>
      item.slug === name ||
      item.title.replace(/\s+/g, "-").toLowerCase() === name
  );

  if (!project) {
    return (
      <div className="w-full py-16 text-center space-y-4 border-b border-neutral-800">
        <h1 className="text-2xl font-semibold">Project not found</h1>
        <Link
          href="/proof-of-work"
          className="inline-block py-1.5 px-4 border border-white rounded-xl hover:bg-white hover:text-black transition-colors"
        >
          Back to Proof of Work
        </Link>
      </div>
    );
  }

  return (
    <div className="h-full w-full border-b border-neutral-800 pb-10">
      <ProjectDetailCard
        title={project.title}
        role={project.role}
        image={project.imageUrl}
        longDescription={project.description}
        frameworks={project.frameworks}
        tools={project.tools}
        githubLink={project.githubLink}
        deployedLink={project.deployedLink}
      />
    </div>
  );
};

export default ProjectDetailPage;
