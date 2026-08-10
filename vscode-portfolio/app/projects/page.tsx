import { Desktop } from "@/components/desktop/Desktop";
import { pageMetadata } from "@/lib/routes";

export const metadata = pageMetadata("/projects/");

export default function Page() {
  return <Desktop />;
}
