import { Desktop } from "@/components/desktop/Desktop";
import { pageMetadata } from "@/lib/routes";

export const metadata = pageMetadata("/config/");

export default function Page() {
  return <Desktop />;
}
