"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathName = usePathname();
  const isActive = pathName === href;
  return (
    <Link
      href={href}
      className={
        isActive
          ? "text-slate-900 font-semibold"
          : "text-slate-600 hover:text-slate-900 transition-colors"
      }
    >
      {children}
    </Link>
  );
}
