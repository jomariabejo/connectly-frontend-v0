import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="bg-zd-light-cyan py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-zd-teal-dark leading-tight lg:leading-[56px] max-w-xl">
            Champions of awesome free trials
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/login" variant="secondary">
              Start a free trial
            </Button>
            <Button variant="outline-dark">View demo</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
