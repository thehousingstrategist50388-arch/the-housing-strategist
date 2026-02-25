import Link from "next/link";
import Container from "./_components/Container";
import NewsletterForm from "./_components/NewsletterForm";

export default function Page() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-100">
        <Container className="py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-slate-600">
              The Housing Strategist
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
              Understand how housing works — and how to win
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-slate-700">
              Data-driven guidance to help you make smarter homeownership
              decisions: incentives, costs, risk, negotiation, and the economics
              behind it all.
            </p>

            <div className="mt-8">
              <NewsletterForm />
              <p className="mt-3 text-xs text-slate-500">
                No hype. No spam. Unsubscribe anytime.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/newsletter"
                className="rounded-xl bg-brand px-5 py-3 text-sm font-medium text-white hover:opacity-95"
              >
                Read about the newsletter
              </Link>
              <Link
                href="/resources"
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                View resources
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-14">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-100 p-6">
              <h3 className="text-base font-semibold text-slate-900">
                Incentives, explained
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                How agents, lenders, and builders get paid — and what it means
                for your decisions.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 p-6">
              <h3 className="text-base font-semibold text-slate-900">
                The real cost
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Monthly payment is only the start. We break down the full cost
                of ownership clearly.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 p-6">
              <h3 className="text-base font-semibold text-slate-900">
                Strategy, not hype
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Frameworks for offers, inspections, and risk so you can move
                confidently in any market.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}