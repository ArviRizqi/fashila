import Image from "next/image";
import { stories } from "@/constants/journal";
export default function Plate({
  index,
  priority = false,
}: {
  index: number;
  priority?: boolean;
}) {
  return (
    <div className="plate">
      <Image
        src="/images/editorial/journal.png"
        alt={stories[index].alt}
        fill
        priority={priority}
        sizes="150vw"
        style={{ objectPosition: ["left", "center", "right"][index] }}
      />
    </div>
  );
}
