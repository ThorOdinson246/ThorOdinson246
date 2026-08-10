import { Desktop } from "@/components/desktop/Desktop";
import { pageMetadata } from "@/lib/routes";

export const metadata = pageMetadata("/skills/");

export default function Page() {
  return <Desktop />;
}
