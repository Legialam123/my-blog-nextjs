import Link from "next/link";
import NavLink from "./NavLink";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white backdrop-blur-sm border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <nav className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-slate-900">
            My Blog
          </Link>
          <div className="flex gap-6">
            <NavLink href="/about">About</NavLink>
            <NavLink href="/blog">Blog</NavLink>
            <NavLink href="/contact">Contact</NavLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
