import { IntroParagraphs, ProfileImageUrl } from "@/constants/resources";
import Image from "next/image";
import React from "react";

const Header = () => {
  return (
    <section className="flex flex-col lg:flex-row lg:items-center gap-6 py-2 w-full">
      <div className="flex justify-center items-center lg:justify-start shrink-0">
        <Image
          className="rounded-full shadow-lg w-36 h-36 sm:w-44 sm:h-44 lg:w-48 lg:h-48 object-cover"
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
        </div>
      </div>
    </section>
  );
};

export default Header;
