import Link from "next/link";
import { company, services } from "../content/site";

const products = [
  ["aims", "AIMS PLUS", "School management software. We know that all the good schools have the best of everything on campus."],
  ["cons-tech", "Cons-Tech", "ERP for the construction industry."],
  ["accounting-software", "Accounting Software", "Visual Account from Dev Genie."],
  ["hotel-management", "Hotel Management", "ERP for the hospitality industry."],
];

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="band py-24 lg:py-32">
        <div aria-hidden className="absolute -right-40 -top-40 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(250_204_21/.35),rgb(124_58_237/.25)_50%,transparent)]" />
        <div className="wrap relative">
          <h1 className="max-w-3xl text-4xl font-bold sm:text-6xl">{company.tagline}</h1>
          <p className="mt-6 max-w-xl text-lg text-slate-700 dark:text-slate-300">Software, websites, hosting and ERP products for schools, construction companies, hotels and more. Building since 2001.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link href="/contact" className="btn">Request a quote</Link>
            <a href={`tel:${company.phone.replaceAll("-", "")}`} className="font-semibold">Call {company.phone}</a>
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <h2 className="text-3xl font-bold">Our services</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-6">
          {services.map(([slug, title, text], i) => (
            <Link key={slug} href={`/${slug}`} className={`glass card p-7 ${i < 2 ? "md:col-span-3" : i < 5 ? "md:col-span-2" : "md:col-span-3"}`}>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap pb-20">
        <h2 className="text-3xl font-bold">Our products</h2>
        <div className="mt-6 divide-y divide-slate-300 dark:divide-white/10">
          {products.map(([slug, title, text]) => (
            <Link key={slug} href={`/${slug}`} className="grid gap-2 py-6 hover:text-blue-600 sm:grid-cols-[16rem_1fr]">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p>{text}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
