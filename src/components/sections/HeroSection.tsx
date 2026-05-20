import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="bg-zd-teal">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-[72px] font-bold leading-tight lg:leading-[97.5px]">
              <span className="text-zd-pink">Champions</span>
              <br />
              <span className="text-zd-peach">
                of <span className="text-zd-green">customer</span>{" "}
                <span className="text-zd-cyan">service</span>
              </span>
            </h1>
          </div>

          <div className="flex flex-col gap-8">
            <p className="text-lg lg:text-xl font-bold text-white leading-7 max-w-md">
              Zendesk makes customer service better. We build software to meet
              customer needs, set your team up for success, and keep your
              business in sync.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/login" variant="primary">
                Free trial
              </Button>
              <Button variant="outline">View demo</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
