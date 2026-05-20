import Image from "next/image";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { images } from "@/lib/assets";

const cards = [
  {
    label: "CX Accelerator Report",
    title: "Become an industry leader",
    description:
      "Assess your company's customer experience, find out how you stack up against the leaders, and get a personalized report.",
    link: "Get started",
    borderColor: "border-zd-green",
  },
  {
    label: "REV UP YOUR ROI",
    title: "Evaluate the ROI of Zendesk",
    description:
      "We commissioned Forrester Consulting to conduct a Total Economic Impact™ (TEI) study to examine the ROI of deploying Zendesk.",
    link: "Download now",
    borderColor: "border-zd-blue",
  },
  {
    label: "Feature updates",
    title: "This is What's New",
    description:
      "Get this quarter's announcements, plus a recap of 2022's biggest product hits.",
    link: "Learn more",
    borderColor: "border-zd-gold",
    badge: true,
  },
];

export function CardsSection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((card) => (
            <article
              key={card.title}
              className={`relative bg-zd-gray border-b-2 ${card.borderColor} p-8 min-h-[347px] flex flex-col`}
            >
              {card.badge && (
                <div className="absolute -top-4 -right-4 w-28 h-28">
                  <Image
                    src={images.featureBadge}
                    alt="New"
                    fill
                    className="object-contain"
                    sizes="112px"
                  />
                </div>
              )}
              <p className="text-xs font-bold uppercase tracking-[2px] text-zd-teal-dark mb-3">
                {card.label}
              </p>
              <h3 className="text-xl lg:text-[22px] font-bold text-zd-teal-dark leading-8 mb-6">
                {card.title}
              </h3>
              <p className="text-base text-zd-teal leading-6 mb-auto">
                {card.description}
              </p>
              <div className="mt-8">
                <LinkArrow>{card.link}</LinkArrow>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
