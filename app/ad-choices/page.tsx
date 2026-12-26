import type { Metadata } from "next";

import { AD_CHOICES } from "@/lib/legal";
import InfoShell from "../_site/InfoShell";
import LegalDocument from "../_site/LegalDocument";

export const metadata: Metadata = { title: AD_CHOICES.title, description: AD_CHOICES.description };

export default function Page() {
  return (
    <InfoShell>
      <LegalDocument doc={AD_CHOICES} />
    </InfoShell>
  );
}
