import { notFound } from "next/navigation";
import Link from "next/link";
import { allLinks, company } from "../../content/site";
import { meta } from "../../content/seo";
import pages from "../../content/pages.json";
import hosting from "../../content/hosting.json";
import company_ from "../../content/company.json";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  allLinks
    .filter(
      ([slug]) => !["products", "contact", "Submit-Resume"].includes(slug),
    )
    .map(([slug]) => ({ slug }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return allLinks.find(([s]) => s === slug);
};
export async function generateMetadata(props: Props) {
  return meta((await find(props))?.[0] ?? "");
}

export default async function Page(props: Props) {
  const link = await find(props);
  if (!link) notFound();
  const [slug, title] = link;
  const blocks =
    (
      { ...pages, ...hosting, ...company_ } as unknown as Record<
        string,
        [string, string | string[][]][]
      >
    )[slug] ?? [];
  const images = blocks.filter(([kind]) => kind === "img");
  const text = blocks.filter(
    ([kind, value]) =>
      kind !== "img" && value !== title && value !== "Send Your Enquiry",
  );

  return (
    <>
      <section className="band py-16">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-3 text-sm">
            <Link href="/" className="underline">
              Home
            </Link>{" "}
            / {title}
          </nav>
          <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
        </div>
      </section>
      <article className="wrap grid gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="max-w-prose space-y-4 leading-7">
          {text.length === 0 && images.length === 0 && (
            <p>This page is being rebuilt. Call us on {company.phone}.</p>
          )}
          {text.map(([kind, value], i) =>
            typeof value !== "string" ? (
              <div key={i} className="glass overflow-x-auto rounded-2xl">
                <table className="w-full text-left text-sm">
                  <tbody>
                    {value.map((row, r) => (
                      <tr
                        key={r}
                        className={
                          r
                            ? "border-t border-slate-300/60 dark:border-white/10"
                            : "bg-blue-600 font-semibold text-white"
                        }
                      >
                        {row.map((cell, c) => (
                          <td key={c} className="px-4 py-3">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : kind === "h" ? (
              <h2 key={i} className="pt-4 text-2xl font-semibold">
                {value}
              </h2>
            ) : kind === "li" ? (
              <p key={i} className="glass rounded-xl px-4 py-3">
                {value}
              </p>
            ) : (
              <p key={i}>{value}</p>
            ),
          )}
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="glass rounded-3xl p-6">
            <p className="mb-4 font-semibold">Talk to us about {title}</p>
            <Link href="/contact" className="btn">
              Request a quote
            </Link>
          </div>
          {images.map(([, src], i) => (
            // Old images are small, so show them at their natural size.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={src as string}
              alt=""
              loading="lazy"
              className="max-w-full rounded-xl bg-white p-2"
            />
          ))}
        </aside>
      </article>
    </>
  );
}
