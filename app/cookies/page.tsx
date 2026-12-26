import type { Metadata } from "next";

import { COOKIES } from "@/lib/legal";
import InfoShell from "../_site/InfoShell";
import LegalDocument from "../_site/LegalDocument";

export const metadata: Metadata = { title: COOKIES.title, description: COOKIES.description };

export default function Page() {
  return (
    <InfoShell>
      <LegalDocument doc={COOKIES} />
    </InfoShell>
  );
}
