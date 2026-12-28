import { notFound } from "next/navigation";

// Any address that is not a real page lands here and shows the site's own "page not found" page
// (app/(site)/not-found.tsx), with the header and footer.
export const dynamic = "force-dynamic";
export default function Missing() {
  notFound();
}
