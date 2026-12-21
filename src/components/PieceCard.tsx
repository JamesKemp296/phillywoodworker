import Image from "next/image";
import Link from "next/link";
import { isPinned, pieceDate, type Piece } from "@/content/pieces";

export function PieceCard({ piece, sizes }: { piece: Piece; sizes: string }) {
  const [cover] = piece.images;
  const date = pieceDate(piece);
  const pinned = isPinned(piece.slug);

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
        {pinned && (
          <span className="absolute top-3 right-3 flex size-7 items-center justify-center rounded bg-paper/95 text-forest transition-colors group-hover:bg-clay group-hover:text-paper">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-3.5"
              fill="currentColor"
            >
              <path d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z" />
            </svg>
            <span className="sr-only">Pinned</span>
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
