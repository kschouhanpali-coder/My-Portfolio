import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume",
  description: `Verified resume of ${PROFILE.name} — ${PROFILE.roleTitle}.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto flex max-w-4xl flex-col px-4 pt-10 pb-16 sm:px-6 sm:pt-14 lg:px-8">
        {/* Clean Top Action Bar */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-400/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-5 py-2 text-xs font-semibold text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </a>
        </div>

        {/* Clean Framed PDF Viewer */}
        <div className="glass-panel overflow-hidden rounded-2xl p-1.5 sm:p-2">
          <iframe
            src={`${PROFILE.resumePath}#toolbar=0&navpanes=0&view=FitH`}
            title={`${PROFILE.name} — Verified Resume`}
            className="h-[80vh] w-full rounded-xl bg-white"
          />
        </div>
      </main>
    </div>
  );
}
