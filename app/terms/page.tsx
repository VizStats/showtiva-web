import type { Metadata } from "next";

import { TERMS } from "@/lib/legal";
import InfoShell from "../_site/InfoShell";
import LegalDocument from "../_site/LegalDocument";

export const metadata: Metadata = { title: TERMS.title, description: TERMS.description };

export default function Page() {
  return (
    <InfoShell>
      <LegalDocument doc={TERMS} />
    </InfoShell>
  );
}
