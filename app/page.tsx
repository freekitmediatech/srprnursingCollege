import Link from "next/link";
import { site } from "@/data/site";
import { pages } from "@/data/pages";
import { Rise } from "@/components/Shell";
import { Facts, ProgramList } from "@/components/Blocks";
export default function Home() {
  return <>
    <section className="hero">
      <Rise><h1>{site.hero.title}</h1><p className="lead">{site.hero.text}</p><Link className="btn" href={site.hero.cta.href}>{site.hero.cta.label}</Link></Rise>
      <figure className="arch">{site.heroImage ? <img src={site.heroImage.src} alt={site.heroImage.alt} /> : <figcaption>Campus photograph to be added</figcaption>}</figure>
    </section>
    <section><Facts items={site.stats} /></section>
    <section><h2>{pages.programmes.title}</h2><ProgramList /></section>
    <section className="band"><h2>{pages.admissions.title}</h2><p>{pages.admissions.intro}</p><Link className="btn" href="/admissions">See how to apply</Link></section>
  </>;
}
