import Container from "../_components/Container";
import NewsletterForm from "../_components/NewsletterForm";

export default function NewsletterPage() {
  return (
    <Container className="py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">
          The Housing Strategist Newsletter
        </h1>
        <p className="mt-4 text-slate-700">
          A calm, data-driven weekly brief on housing incentives, costs, and
          strategy — so you can buy intelligently.
        </p>

        <div className="mt-8">
          <NewsletterForm />
          <p className="mt-3 text-xs text-slate-500">
            No hype. No spam. Unsubscribe anytime.
          </p>
        </div>

        <div className="mt-10 space-y-3 text-slate-700">
          <p><strong>What you’ll get:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Clear explanations of how the housing “game” works</li>
            <li>Cost breakdowns and decision frameworks</li>
            <li>Negotiation and risk-management strategy</li>
          </ul>
        </div>
      </div>
    </Container>
  );
}