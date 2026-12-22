import { meta } from "../../content/seo";
import EnquiryForm from "../../components/EnquiryForm";
import { company } from "../../content/site";

export const metadata = meta("contact");

export default function Page() {
  return (
    <div className="wrap max-w-3xl py-16">
      <h1 className="text-4xl font-bold">Contact us</h1>
      <p className="my-6">Send us the form below, or call {company.phone}.</p>
      <EnquiryForm  />
    </div>
  );
}
