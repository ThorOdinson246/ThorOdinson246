import { Desktop } from "@/components/desktop/Desktop";
import { pageMetadata } from "@/lib/routes";

export const metadata = pageMetadata("/resume/");

export default function Page() {
  return <Desktop />;
}
