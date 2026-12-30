import { getSiteSettings } from "@/lib/settings";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const { logoUrl } = await getSiteSettings();
  return <NavbarClient logoUrl={logoUrl} />;
}
