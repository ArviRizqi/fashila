import Image from "next/image";
import { initialBoutique, type Story } from "@/constants/boutique";
export default function Plate({
  story,
  priority = false,
}: {
  story: Story;
  priority?: boolean;
}) {
  const panel = initialBoutique.stories.findIndex((s) => s.slug === story.slug);
  return (
    <div className="plate">
      <Image
        src={story.photo ?? "/images/editorial/journal.png"}
        alt={story.alt}
        fill
        priority={priority}
        sizes={story.photo ? "60vw" : "150vw"}
        style={{
          objectPosition: story.photo
            ? "center"
            : (["left", "center", "right"][panel] ?? "center"),
        }}
      />
    </div>
  );
}
