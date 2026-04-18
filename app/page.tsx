import LineMap from "@/components/line-map";
import Image from "next/image";

export default function Home() {
  return (
     <div className="w-full h-750 bg-gray-100 relative">
      <LineMap />

      <div className="max-w-5xl mx-auto h-full bg-white">
        <div className="flex flex-col items-center justify-center pt-20 mb-10 px-40">
          <h1 className="text-4xl font-bold text-neutral-700 text-center">
            Minimal Reproduction of Line Map like in{" "}
            <a href="https://devouringdetails.com/">Devouring Details</a>
          </h1>

          <p className="text-xl text-orange-500 mt-10">
            by{" "}
            <a href="https://github.com/joel-2021" target="_blank" className="underline">
              Joel C V
            </a>
          </p>
          <p className="text-xl text-neutral-500 mt-10">
            Scroll to move the orange line, and move your mouse to see the bars
            react to it.
          </p>
        </div>
      </div>
    </div>
  );
}
