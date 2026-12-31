import { CvPdfUrl, IntroParagraphs, ProfileImageUrl } from "@/constants/resources";
import { Download, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <section className="flex flex-col lg:flex-row lg:items-center gap-6 py-2 w-full">
      <div className="flex justify-center items-center lg:justify-start shrink-0">
        <Image
          className="rounded-full shadow-lg w-36 h-36 sm:w-44 sm:h-44 lg:w-48 lg:h-48 object-cover object-top border border-neutral-800"
          src={ProfileImageUrl}
          width={200}
          height={200}
          alt="Mehan"
          priority
        />
      </div>
      <div className="flex-1 text-left leading-relaxed">
        <div className="lg:pl-4 flex flex-col gap-3 text-gray-100">
          {IntroParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/cv"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-sm sm:text-base border border-white rounded-xl hover:bg-white hover:text-black transition-colors"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>View CV</span>
            </Link>
            <a
              href={CvPdfUrl}
              download="Mehan_CV.pdf"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-sm sm:text-base border border-neutral-700 hover:border-white rounded-xl text-gray-200 hover:text-white transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
