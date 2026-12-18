import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { site } from "@/data/site";
import "./globals.css";
export const metadata: Metadata = { title: { default: site.name, template: `%s | ${site.name}` }, description: site.hero.text };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600&family=Newsreader:opsz,wght@6..72,300;6..72,500&display=swap" /></head><body><Shell>{children}</Shell></body></html>;
}
