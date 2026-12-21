import Image from "next/image";
import Link from "next/link";
import { pieceDate, type Piece } from "@/content/pieces";

export function PieceCard({ piece, sizes }: { piece: Piece; sizes: string }) {
  const [cover] = piece.images;
  const date = pieceDate(piece);

  return (
    <Link href={`/portfolio/${piece.slug}`} className="group block">
      <div className="relative aspect-4/5 overflow-hidden rounded bg-sage-light">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          placeholder="blur"
          sizes={sizes}
          className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
        />
        {date && (
          <span className="absolute top-3 left-3 rounded bg-paper/95 px-2 py-1 font-mono text-[11px] text-ink transition-colors group-hover:bg-clay group-hover:text-paper">
            {date}
          </span>
        )}
      </div>
      <h3 className="mt-4 font-display text-xl font-medium leading-snug text-ink transition-colors group-hover:text-clay">
        {piece.title}
      </h3>
      {piece.wood && <p className="mt-1 font-mono text-xs text-muted">{piece.wood}</p>}
    </Link>
  );
}
