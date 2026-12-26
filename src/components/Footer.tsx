import { githubLogo, linkedInLogo, mail, xLogo } from "@/constants/imageUrls";
import Image from "next/image";
import React from "react";

const Footer = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full">
      <div className="flex flex-col gap-1">
        <p className="text-gray-400">
          <span>&copy;</span>2027 Mehan
        </p>
        <p className="text-gray-400">Made with ❤️ by Mehan</p>
      </div>
      <div className="flex gap-3 items-center shrink-0">
        <a
          href="https://github.com/mehan05"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="hover:opacity-80 transition-opacity"
        >
          <Image src={githubLogo} width={28} height={28} alt="GitHub" className="invert" />
        </a>
        <a
          href="https://www.linkedin.com/in/mehan05/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="hover:opacity-80 transition-opacity"
        >
          <Image src={linkedInLogo} width={28} height={28} alt="LinkedIn" className="invert" />
        </a>
        <a
          href="https://x.com/mehan_05"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X"
          className="hover:opacity-80 transition-opacity"
        >
          <Image src={xLogo} width={28} height={28} alt="X" className="invert" />
        </a>
        <a
          href="mailto:mehanmehan6@gmail.com"
          aria-label="Email"
          className="hover:opacity-80 transition-opacity"
        >
          <Image src={mail} width={28} height={28} alt="Email" className="invert" />
        </a>
      </div>
    </div>
  );
};

export default Footer;
