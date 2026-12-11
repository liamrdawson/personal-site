import { Link } from "@tanstack/react-router";

export function Header() {
  return (
    <header className="mx-auto w-full max-w-2xl px-6">
      <div className="border-b border-rule pt-12 pb-8 text-center">
        <Link to="/" className="inline-block">
          <span className="block text-display tracking-caps uppercase">
            Liam Dawson
          </span>
          <span className="mt-1.5 block font-content leading-snug italic">
            Software Engineer
          </span>
        </Link>
      </div>
    </header>
  );
}
