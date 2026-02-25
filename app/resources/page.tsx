import Link from "next/link";
import Container from "../_components/Container";

const resources = [
  {
    title: "Homebuyer Checklist (coming soon)",
    desc: "A clean end-to-end checklist to keep decisions rational.",
    href: "#",
  },
  {
    title: "Cost of Ownership Breakdown (coming soon)",
    desc: "A model that goes beyond the monthly payment.",
    href: "#",
  },
  {
    title: "How to Compare Lenders (coming soon)",
    desc: "Questions, red flags, and a simple comparison framework.",
    href: "#",
  },
];

export default function ResourcesPage() {
  return (
    <Container className="py-16">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight">Resources</h1>
        <p className="mt-4 text-slate-700">
          Practical tools and frameworks to help you make smarter homebuying decisions.
        </p>

        <div className="mt-10 grid gap-4">
          {resources.map((r) => (
            <div key={r.title} className="rounded-2xl border border-slate-100 p-6">
              <h3 className="text-base font-semibold">{r.title}</h3>
              <p className="mt-2 text-sm text-slate-700">{r.desc}</p>
              <Link href={r.href} className="mt-4 inline-block text-sm font-medium text-brand">
                View →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}