import type { Metadata } from "next";

import { PRIVACY } from "@/lib/legal";
import InfoShell from "../_site/InfoShell";
import LegalDocument from "../_site/LegalDocument";

export const metadata: Metadata = { title: PRIVACY.title, description: PRIVACY.description };

export default function Page() {
  return (
    <InfoShell>
      <LegalDocument doc={PRIVACY} />
    </InfoShell>
  );
}
