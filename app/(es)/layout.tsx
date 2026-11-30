import SiteLayout, { siteMetadata } from "../_components/SiteLayout";

export const metadata = siteMetadata("es");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="es">{children}</SiteLayout>;
}
