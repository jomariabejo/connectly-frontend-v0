import Image from "next/image";
import { images } from "@/lib/assets";

export function GartnerBanner() {
  return (
    <section className="bg-zd-light-cyan py-7 shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-center">
          <p className="text-xl lg:text-[29px] font-bold text-zd-teal-dark leading-10">
            #1 in Digital Customer Service use case by
          </p>
          <Image
            src={images.gartnerLogo}
            alt="Gartner"
            width={176}
            height={40}
            className="h-10 w-auto"
          />
        </div>
      </div>
    </section>
  );
}
