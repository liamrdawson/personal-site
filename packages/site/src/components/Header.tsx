import { Link } from "@tanstack/react-router";

export function Header() {
  return (
    <header className="mx-auto max-w-2xl px-6">
      <div className="border-b border-current pt-12 pb-6 text-center">
        <Link to="/" className="inline-block">
          <span className="block text-display tracking-caps uppercase">
            Liam Dawson
          </span>
          <span className="block font-content leading-subheading italic">
            Software Engineer
          </span>
        </Link>
      </div>
    </header>
  );
}
