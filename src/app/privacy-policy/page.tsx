import type { Metadata } from "next";

import { Footer } from "@/components/site/footer";
import { PrivacyView } from "@/components/site/privacy-view";

export const metadata: Metadata = {
  title: "Privacy Policy — Hoji Ya Henda Express",
  description:
    "How Hoji ya Henda Express collects, uses and protects your information.",
};

export default function PrivacyPolicyPage() {
  return (
    // o <html> do site é pt; esta página é só em inglês
    <div lang="en" className="contents">
      <PrivacyView />
      <Footer base="/" lang="en" />
    </div>
  );
}
