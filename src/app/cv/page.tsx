import CvViewer from "@/components/CvViewer";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "CV | Mehan",
  description: "Curriculum Vitae of Mehan M",
};

const CvPage = () => {
  return (
    <div className="w-full pb-8 border-b border-neutral-800">
      <CvViewer />
    </div>
  );
};

export default CvPage;
