import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { images } from "@/lib/assets";

const footerColumns = [
  {
    title: "Our Products",
    links: [
      "Zendesk for service",
      "Zendesk for sales",
      "Sunshine Platform",
      "Marketplace",
      "Product updates",
    ],
  },
  {
    title: "Top Features",
    links: [
      "Ticketing system",
      "Messaging & live chat",
      "Help center",
      "Voice",
      "Community forums",
      "Reporting & analytics",
    ],
  },
  {
    title: "Resources",
    links: [
      "Security",
      "Product support",
      "Request a demo",
      "Blog",
      "Training",
      "Partners",
      "Webinars",
      "Customer Stories",
    ],
  },
  {
    title: "Company",
    links: [
      "About us",
      "Newsroom",
      "Investors",
      "Events",
      "Careers",
      "Diversity & Inclusion",
      "Contact us",
      "Legal",
    ],
  },
  {
    title: "Favorite Things",
    links: [
      "What is Zendesk",
      "Zendesk for Enterprise",
      "Zendesk for Small Business",
      "Customer Experience Trends",
      "What is CRM?",
      "CRM software guide",
    ],
  },
];

const socialLinks = [
  { label: "Twitter", icon: "𝕏" },
  { label: "Facebook", icon: "f" },
  { label: "LinkedIn", icon: "in" },
  { label: "Instagram", icon: "◎" },
  { label: "YouTube", icon: "▶" },
];

export function Footer() {
  return (
    <footer className="bg-zd-gray">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="mb-12">
          <Image
            src={images.logo}
            alt="Zendesk"
            width={36}
            height={24}
            className="h-6 w-auto mb-8"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            <div className="col-span-2 sm:col-span-3 lg:col-span-1">
              <p className="text-lg font-bold text-zd-teal-dark leading-8 mb-4">
                Champions of customer service
              </p>
            </div>
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-bold uppercase tracking-[2px] text-zd-teal-dark mb-4">
                  {column.title}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-[11px] text-zd-muted hover:text-zd-teal transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-zd-border pt-8 mb-8">
          <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-start">
            <div className="flex flex-col sm:flex-row gap-6 sm:items-end">
              <div className="shrink-0">
                <p className="text-xl font-bold text-zd-teal-dark mb-1">
                  Enter the fold
                </p>
                <p className="text-[15px] text-zd-teal">
                  Subscribe to our newsletter.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-0 flex-1 max-w-lg">
                <input
                  type="email"
                  placeholder="What's your email?"
                  className="flex-1 border border-zd-muted bg-zd-gray px-4 py-3.5 text-[15px] text-zd-teal-dark placeholder:text-zd-muted focus:outline-none focus:ring-2 focus:ring-zd-teal"
                  aria-label="Email address"
                />
                <Button variant="secondary" className="shrink-0">
                  Subscribe
                </Button>
              </div>
            </div>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="text-2xl text-zd-muted hover:text-zd-teal transition-colors w-8 h-8 flex items-center justify-center"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-[11px] text-zd-muted mb-8">
          <a href="#" className="hover:text-zd-teal">Terms of Use</a>
          <a href="#" className="hover:text-zd-teal">Privacy Notice</a>
          <a href="#" className="hover:text-zd-teal">Cookie Notice</a>
          <span>©Zendesk 2023</span>
        </div>
      </div>

      <div className="bg-zd-gray border-t border-zd-border/50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] text-zd-muted leading-[18px]">
            Gartner, Critical Capabilities for the CRM Customer Engagement Center,
            8 June 2020, Nadine LeBlanc, Brian Manusama. Gartner does not endorse
            any vendor, product or service depicted in its research publications
            and does not advise technology users to select only those vendors with
            the highest ratings or other designations.
          </p>
        </div>
      </div>
    </footer>
  );
}
