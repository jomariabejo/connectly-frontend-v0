import Image from "next/image";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { images } from "@/lib/assets";

const partnerLogos = [
  "Mailchimp",
  "Siemens",
  "Tesco",
  "Stanley",
  "Uber",
];

export function TestimonialsSection() {
  return (
    <section className="bg-zd-gray py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h2 className="text-3xl lg:text-[44px] font-bold text-zd-teal-dark leading-tight lg:leading-[56px] mb-10">
              The best customer experiences are built with Zendesk
            </h2>

            <div className="flex flex-wrap gap-6 mb-10">
              {partnerLogos.map((name) => (
                <span
                  key={name}
                  className="text-sm font-bold text-zd-muted uppercase tracking-wide"
                >
                  {name}
                </span>
              ))}
            </div>

            <blockquote className="border-l-2 border-zd-border pl-8 mb-8">
              <div className="mb-4">
                <Image
                  src={images.squarespaceLogo}
                  alt="Squarespace"
                  width={181}
                  height={26}
                  className="h-6 w-auto"
                />
              </div>
              <p className="text-base text-zd-teal leading-6 mb-6">
                &ldquo;We&apos;re here to help our customers succeed online, and
                that&apos;s something we hear back from our customers. They just
                love our support channels.&rdquo;
              </p>
              <footer>
                <p className="text-sm font-bold text-zd-teal">Raphael Fontes</p>
                <p className="text-[13px] text-zd-teal">
                  Vice President of Customer Operations at Squarespace
                </p>
              </footer>
            </blockquote>

            <LinkArrow>See all customer stories</LinkArrow>
          </div>

          <div className="grid grid-cols-2 gap-4 auto-rows-fr">
            <div className="relative col-span-1 row-span-1 aspect-[177/229]">
              <Image
                src={images.testimonial1}
                alt="Customer using Zendesk"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 177px"
              />
            </div>
            <div className="relative col-span-1 row-span-2 aspect-[311/403]">
              <Image
                src={images.testimonial3}
                alt="Team collaboration"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 311px"
              />
            </div>
            <div className="relative col-span-1 row-span-1 aspect-[268/349]">
              <Image
                src={images.testimonial2}
                alt="Customer support agent"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 268px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
