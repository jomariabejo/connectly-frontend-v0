"use client";

import Image from "next/image";
import { useState } from "react";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { images } from "@/lib/assets";

const tabs = [
  {
    id: "service",
    label: "Service",
    title: "Give customers the best support",
    description:
      "Customers want to connect any time, any place. Meet them where they are with the Zendesk Suite, which provides sophisticated, seamless support that flows across channels.",
  },
  {
    id: "sales",
    label: "Sales",
    title: "Empower your sales team",
    description:
      "Give your sales team the tools they need to close deals faster. Track leads, manage pipelines, and deliver personalized experiences at every stage.",
  },
  {
    id: "employee",
    label: "Employee experience",
    title: "Support your internal teams",
    description:
      "Create a seamless employee experience with tools that help your team stay productive, connected, and engaged across the organization.",
  },
];

export function ConversationsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const current = tabs[activeTab];

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-[44px] font-bold text-zd-teal-dark leading-tight lg:leading-[56px] mb-6">
            Where good conversations become great experiences
          </h2>
          <p className="text-lg lg:text-xl text-zd-teal-dark leading-7">
            To make customers happy, you need conversational experiences—connected
            communication across any channel.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-12 border-b border-zd-border pb-0">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(index)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-[2px] transition-colors ${
                activeTab === index
                  ? "text-zd-teal-dark border-b-2 border-zd-teal-dark -mb-px"
                  : "text-zd-teal-dark/60 hover:text-zd-teal-dark"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="flex flex-col gap-6">
            <h3 className="text-2xl lg:text-[32px] font-bold text-zd-teal-dark leading-10">
              {current.title}
            </h3>
            <p className="text-[15px] text-zd-teal leading-6 max-w-md">
              {current.description}
            </p>
            <LinkArrow>Learn more</LinkArrow>
          </div>

          <div className="relative aspect-[536/305] shadow-md">
            <Image
              src={images.conversations}
              alt={current.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 536px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
