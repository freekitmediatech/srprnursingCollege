import { notFound } from "next/navigation";
import { pages, type Page } from "@/data/pages";
import { programs } from "@/data/programs";
import { Rise } from "@/components/Shell";
import { Contact, Facts, FacultyList, ProgramList } from "@/components/Blocks";
type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [...Object.keys(pages).map((s) => ({ slug: [s] })), ...programs.map((p) => ({ slug: ["programmes", p.slug] }))];
}
function find([a, b]: string[]) {
  const program = a === "programmes" ? programs.find((p) => p.slug === b) : undefined;
  const page: Page | undefined = b ? (program && { title: program.name, intro: program.summary, blocks: [] }) : pages[a];
  return { page, program };
}
export async function generateMetadata({ params }: Props) { return { title: find((await params).slug).page?.title }; }
export default async function Route({ params }: Props) {
  const { page, program } = find((await params).slug);
  if (!page) notFound();
  return <>
    <section className="top"><Rise><h1>{page.title}</h1><p className="lead">{page.intro}</p></Rise></section>
    <section>
      {page.blocks.map((b) => <article key={b.heading} className="block"><h2>{b.heading}</h2><p>{b.text}</p></article>)}
      {page.show === "programs" && <ProgramList />}
      {page.show === "faculty" && <FacultyList />}
      {page.show === "contact" && <Contact />}
      {program && <Facts items={[{ label: "Duration", value: program.duration }, { label: "Eligibility", value: program.eligibility }, { label: "Fee", value: program.fee }, { label: "Seats", value: program.seats }]} />}
    </section>
  </>;
}
