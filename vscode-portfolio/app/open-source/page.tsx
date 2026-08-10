import { Desktop } from "@/components/desktop/Desktop";
import { pageMetadata } from "@/lib/routes";

export const metadata = pageMetadata("/open-source/");

export default function Page() {
  return <Desktop />;
}
