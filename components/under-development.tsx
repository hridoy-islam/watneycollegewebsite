import Link from "next/link";
import { Construction } from "lucide-react";
import { Button } from "@/components/ui/button";

type UnderDevelopmentProps = {
  title: string;
  description?: string;
};

export default function UnderDevelopment({
  title,
  description,
}: UnderDevelopmentProps) {
  return (
    <section className="flex min-h-[75vh] w-full items-center justify-center px-4 py-16">
      <div className="w-full max-w-2xl rounded-2xl border border-watney-blue-light bg-white px-6 py-12 text-center shadow-lg md:px-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-watney-blue-light">
          <Construction className="h-8 w-8 text-watney-blue-primary" />
        </div>

        <span className="inline-block rounded-full bg-watney px-4 py-1 text-xs font-semibold uppercase tracking-widest text-white">
          Under Development
        </span>

        <h1 className="mt-5 text-3xl font-bold text-black md:text-4xl">
          {title}
        </h1>

       

        <p className="mx-auto mt-3 max-w-lg leading-relaxed text-black">
          In the meantime, our team is happy to help with any enquiries.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/">
            <Button className="bg-watney text-white hover:bg-watney/90">
              Back to Home
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="text-black">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
