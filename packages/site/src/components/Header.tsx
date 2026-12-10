import { Link } from "@tanstack/react-router";

export function Header() {
  return (
    <header className="border-b border-neutral-200">
      <nav className="mx-auto flex max-w-2xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-semibold tracking-tight">
          Liam Dawson
        </Link>
      </nav>
    </header>
  );
}
