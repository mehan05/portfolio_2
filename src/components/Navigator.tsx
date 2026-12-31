"use client";
import React from "react";
import { PlayAudio } from "./helpers/PlayAudio";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navigator = () => {
  const pathName = usePathname();
  const insideProjectDetail = pathName.split("proof-of-work/")[1] || "";

  return (
    <div className="flex flex-col gap-3 sm:flex-row items-center w-full justify-between">
      <div className="flex gap-2 items-baseline flex-wrap justify-center sm:justify-start">
        <a
          className="text-2xl font-semibold hover:underline"
          href="https://x.com/mehan_05"
          target="_blank"
          rel="noopener noreferrer"
        >
          @mehan_05
        </a>
        <div className="text-lg text-gray-300">
          <p>[Mehan]</p>
        </div>
      </div>

      <div className="flex gap-3 sm:gap-4 items-center flex-wrap justify-center">
        <PlayAudio />
        {pathName !== "/cv" && (
          <Link
            href="/cv"
            className="cursor-pointer py-1 px-3 border border-neutral-700 hover:border-white rounded-xl hover:bg-white hover:text-black transition-colors whitespace-nowrap"
          >
            CV
          </Link>
        )}
        {pathName === "/proof-of-work" ? (
          <Link
            href="/"
            className="cursor-pointer py-1 px-3 border border-white rounded-xl hover:bg-white hover:text-black transition-colors whitespace-nowrap"
          >
            {"<="} Home
          </Link>
        ) : pathName === "/cv" ? (
          <>
            <Link
              href="/proof-of-work"
              className="cursor-pointer py-1 px-3 border border-neutral-700 hover:border-white rounded-xl hover:bg-white hover:text-black transition-colors whitespace-nowrap"
            >
              Proof_of_work ={">"}
            </Link>
            <Link
              href="/"
              className="cursor-pointer py-1 px-3 border border-white rounded-xl hover:bg-white hover:text-black transition-colors whitespace-nowrap"
            >
              {"<="} Home
            </Link>
          </>
        ) : insideProjectDetail ? (
          <Link
            href="/proof-of-work"
            className="cursor-pointer py-1 px-3 border border-white rounded-xl hover:bg-white hover:text-black transition-colors whitespace-nowrap"
          >
            {"<="} Proof_of_work
          </Link>
        ) : (
          <Link
            href="/proof-of-work"
            className="cursor-pointer py-1 px-3 border border-white rounded-xl hover:bg-white hover:text-black transition-colors whitespace-nowrap"
          >
            Proof_of_work ={">"}
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navigator;
