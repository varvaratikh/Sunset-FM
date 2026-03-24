import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { buttonStyles } from "@/components/shared/button";

export default function NotFound() {
  return (
    <main className="shell flex min-h-screen items-center justify-center py-10">
      <div className="max-w-xl rounded-[34px] border border-white/80 bg-white/76 p-8 text-center shadow-card backdrop-blur-xl sm:p-10">
        <p className="section-kicker">404 signal loss</p>
        <h1 className="mt-5 font-display text-4xl text-ink sm:text-5xl">That page wandered off the lineup.</h1>
        <p className="mt-4 text-base leading-7 text-ink/68">
          The act you tried to open does not exist anymore, or the route changed. The main experience is
          still waiting on the homepage.
        </p>
        <Link href="/" className={`${buttonStyles("primary")} mt-8`}>
          <ArrowLeft className="h-4 w-4" />
          Back to Sunset FM
        </Link>
      </div>
    </main>
  );
}
