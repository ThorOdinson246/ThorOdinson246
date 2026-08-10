import { Desktop } from "@/components/desktop/Desktop";
import { pageMetadata } from "@/lib/routes";

export const metadata = pageMetadata("/readme/");

export default function Page() {
  return <Desktop />;
}
