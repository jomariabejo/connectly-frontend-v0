import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { images } from "@/lib/assets";

export function TourSection() {
  return (
    <section className="bg-zd-mint">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col items-center gap-8">
          <div className="text-center max-w-2xl">
            <h2 className="text-3xl lg:text-[43px] font-bold text-zd-teal-dark leading-tight lg:leading-[56px] mb-6">
              Take a quick tour
            </h2>
            <p className="text-base text-zd-teal leading-6">
              The best way to learn about Zendesk is to experience it like a
              customer. See for yourself how Zendesk makes customer experience
              easy.
            </p>
          </div>

          <div className="relative w-full max-w-4xl aspect-video">
            <Image
              src={images.tourMain}
              alt="Zendesk product tour preview"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="bg-white shadow-lg p-6 max-w-[260px] w-full text-center">
                <div className="relative w-full aspect-[212/125] mb-4">
                  <Image
                    src={images.tourCard}
                    alt="Tour preview"
                    fill
                    className="object-cover"
                    sizes="212px"
                  />
                </div>
                <p className="text-lg font-bold text-zd-teal-dark mb-4">
                  See Zendesk in action
                </p>
                <Button variant="outline-dark" className="w-full text-sm py-2">
                  Start tour
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
