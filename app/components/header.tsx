import Link from "next/link";
import Container from "../_components/Container";

export default function Header() {
  return (
    <header className="border-b border-slate-100">
      <Container className="py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight text-slate-900">
            The Housing Strategist
          </Link>

          <nav className="flex items-center gap-6 text-sm text-slate-700">
            <Link href="/resources" className="hover:text-slate-900">
              Resources
            </Link>
            <Link href="/newsletter" className="hover:text-slate-900">
              Newsletter
            </Link>
          </nav>
        </div>
      </Container>
    </header>
  );
}