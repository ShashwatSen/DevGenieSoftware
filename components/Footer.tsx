import Link from "next/link";
import { company, nav } from "../content/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12 text-slate-600 dark:border-white/10 dark:bg-[#050b1f] dark:text-slate-300">
      <div className="wrap grid gap-8 sm:grid-cols-3 lg:grid-cols-5">
        {nav.map((g) => (
          <div key={g.title}>
            <p className="mb-3 font-display font-bold text-slate-900 dark:text-white">{g.title}</p>
            {g.links.map(([slug, label]) => (
              <Link prefetch={false} key={slug} href={`/${slug}`} className="block py-1.5 text-sm hover:text-blue-600">{label}</Link>
            ))}
          </div>
        ))}
      </div>
      <p className="wrap mt-10 text-sm">© {new Date().getFullYear()} {company.name}, India</p>
    </footer>
  );
}
