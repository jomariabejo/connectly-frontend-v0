import Image from "next/image";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { images } from "@/lib/assets";

export function CustomizeSection() {
  return (
    <section className="bg-zd-cream py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative aspect-[534/300] shadow-md order-2 lg:order-1">
            <Image
              src={images.customize}
              alt="Customize your customer experience"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 534px"
            />
          </div>

          <div className="bg-white shadow-md p-6 lg:p-8 order-1 lg:order-2">
            <h2 className="text-2xl lg:text-[30px] font-bold text-zd-teal-dark leading-10 mb-6">
              Customize your customer experience
            </h2>
            <p className="text-[15px] text-zd-teal leading-6 mb-8">
              Sunshine lets you customize and extend Zendesk to provide
              personalized experiences, help agents stay productive, and keep the
              entire business connected. Plus, it&apos;s open and flexible, so you
              can adapt quickly to anything thrown your way.
            </p>
            <LinkArrow>Learn more</LinkArrow>
          </div>
        </div>
      </div>
    </section>
  );
}
