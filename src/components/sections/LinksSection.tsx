const leftLinks = [
  "How to provide great social media customer service",
  "What is customer experience? (And how to deliver great CX)",
  "3 customer service metrics that matter",
  "Customer support: Definition, skills, importance, and tips",
];

const rightLinks = [
  "What is a sales CRM?",
  "Sales process fundamentals",
  "Customer service definition, skills, and important qualities for 2022",
  "5 of the best knowledge management examples",
];

export function LinksSection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
          <h2 className="text-2xl lg:text-[30px] font-bold text-zd-teal-dark leading-10">
            There&apos;s more where that came from
          </h2>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
            <ul className="space-y-4">
              {leftLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-base lg:text-lg font-bold text-zd-teal border-b-2 border-zd-teal pb-1 hover:text-zd-teal/80 transition-colors inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="space-y-4">
              {rightLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-base lg:text-lg font-bold text-zd-teal border-b-2 border-zd-teal pb-1 hover:text-zd-teal/80 transition-colors inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
