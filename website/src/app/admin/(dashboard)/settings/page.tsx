import { getSiteSettings } from "@/lib/settings";
import SettingsManager from "./SettingsManager";

export default async function AdminSettingsPage() {
  const { logoUrl } = await getSiteSettings();
  return <SettingsManager initialLogoUrl={logoUrl} />;
}
