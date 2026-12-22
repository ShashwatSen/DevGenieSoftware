import Image from "next/image";
import { meta } from "../../content/seo";
import Link from "next/link";

export const metadata = meta("products");

const products = [
  { name: "AIMS PLUS", kind: "School management software", shot: "/shots/aims.png", site: "/sites/aims/index.html",
    about: "AIMS PLUS is a school ERP made by Dev Genie to connect teachers, students and parents on one platform, and to give the school a sound administrative back office.",
    features: ["Student administration", "Fees and accounts", "Exams and timetable", "Library", "Hostel and transport", "HR and payroll"] },
  { name: "Cons-Tech", kind: "Construction and buildings ERP", shot: "/shots/cons-tech.png", site: "/sites/cons-tech/index.htm",
    about: "Cons-Tech is a web-based ERP made by Dev Genie for construction and building businesses. Its integrated modules automate the whole operation and improve efficiency.",
    features: ["Purchase and inventory", "Engineering", "Sales and customers", "Accounting", "Society management", "Land and legal records"] },
];
const others = [
  ["accounting-software", "Accounting Software", "Our accounting package for businesses."],
  ["hotel-management", "Hotel Management", "Our software for the hospitality industry."],
];

export default function Products() {
  return (
    <div className="wrap py-16">
      <h1 className="text-4xl font-bold">Our products</h1>
      <p className="mt-4 max-w-prose">Software built by Dev Genie for schools, construction companies, hotels and businesses.</p>
      {products.map((p) => (
        <article key={p.name} className="glass mt-10 grid overflow-hidden rounded-3xl lg:grid-cols-2">
          <a href={p.site} target="_blank" aria-label={`Open the ${p.name} website`}>
            <Image src={p.shot} loading={p.name === "AIMS PLUS" ? "eager" : "lazy"} fetchPriority={p.name === "AIMS PLUS" ? "high" : "auto"} width={1100} height={700} sizes="(min-width: 1024px) 560px, 100vw" alt={`${p.name} website`} className="h-full w-full object-cover object-top" />
          </a>
          <div className="p-8">
            <h2 className="text-2xl font-semibold">{p.name}</h2>
            <p className="font-medium text-blue-700 dark:text-blue-300">{p.kind}</p>
            <p className="my-4 leading-7">{p.about}</p>
            <ul className="mb-6 grid list-disc gap-1 pl-5 sm:grid-cols-2">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <a href={p.site} target="_blank" className="btn">Visit {p.name} website</a>
          </div>
        </article>
      ))}
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {others.map(([slug, name, text]) => (
          <Link key={slug} href={`/${slug}`} className="glass card p-7">
            <h2 className="text-xl font-semibold">{name}</h2>
            <p className="mt-2">{text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
