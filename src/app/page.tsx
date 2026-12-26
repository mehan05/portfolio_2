import Experience from "@/components/Experience";
import GIthubStats from "@/components/GIthubStats";
import Header from "@/components/Header";
import Skills from "@/components/Skills";


export default function Home() {
  return (
    <div className="flex flex-col items-center w-full gap-7">
      <Header />
      <div className="w-full border-t border-white" />
      <Skills />
      <Experience />
      <GIthubStats />
      <div className="flex w-full justify-center items-center text-center px-2 py-2">
        <p>~ Every great dev once googled &ldquo;how to center a div.&rdquo; ~</p>
      </div>
      <div className="w-full border-t border-white" />
    </div>
  );
}
