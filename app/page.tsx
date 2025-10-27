import TopWidget from "./components/top-widget";
import BottomWidget from "./components/bottom-widget";
import { Roboto } from "next/font/google";

export default function Home() {
  return (
    <>
      {/* Left side empty box -- responsive for laptop screen(width > 768px) */}
      <main className="bg-[#272b30] h-[100vh] flex justify-between w-full text-white gap-5 py-10 pr-18 pl-5">
        <div className="left-container w-full max-w-[630px] bg-[#616161]">
        </div>
        <div className="right-container flex flex-col gap-5">
          <TopWidget />
          <div className="flex justify-center items-center">
            <div className="w-[80%] bg-[#313438] h-[3px]"></div>
          </div>
          <BottomWidget />
          <div className="flex justify-center items-center">
            <div className="w-[80%] bg-[#313438] h-[3px]"></div>
          </div>
        </div>
      </main>
    </>

  );
}
