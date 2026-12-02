import Image from "next/image";
import Link from "next/link";
import { pieceDate, type Piece } from "@/content/pieces";

export function PieceCard({ piece, sizes }: { piece: Piece; sizes: string }) {
  const [cover] = piece.images;

  return (
    <Link href={`/portfolio/${piece.slug}`} className="group block">
      <div className="relative aspect-4/5 overflow-hidden bg-line">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          placeholder="blur"
          sizes={sizes}
          className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-4 text-base font-medium text-ink transition-colors group-hover:text-wood">
        {piece.title}
      </h3>
      <p className="mt-1 text-sm text-muted">
        {[piece.wood, pieceDate(piece)].filter(Boolean).join(" · ")}
      </p>
    </Link>
  );
}
