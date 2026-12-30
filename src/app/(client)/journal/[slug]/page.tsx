import { notFound } from "next/navigation";
import { stories } from "@/constants/journal";
import Link from "next/link";
import Plate from "@/components/journal/Plate";
export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}
export default async function Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = stories.findIndex((s) => s.slug === slug);
  if (index < 0) notFound();
  const story = stories[index],
    next = stories[(index + 1) % stories.length];
  return (
    <article className="reading">
      <aside>
        <Plate index={index} priority />
      </aside>
      <div>
        <Link className="folio" href="/#journal">
          ← Style journal / 0{index + 1}
        </Link>
        <h1>
          {story.title} <em>{story.accent}</em>
        </h1>
        <p className="lead">{story.intro}</p>
        {story.sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        <Link className="inklink" href={"/shop?collection=" + story.collection}>
          Explore the collection ↗
        </Link>
        <Link className="nextRead" href={"/journal/" + next.slug}>
          Next story · {next.title} {next.accent} →
        </Link>
      </div>
    </article>
  );
}
