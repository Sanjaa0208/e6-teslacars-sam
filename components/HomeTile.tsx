/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

type Props = {
  title: string;
  subtitle: string;
  imageUrl: string;
  /** Without href the tile is a plain preview (admin form). */
  href?: string;
};

export default function HomeTile({ title, subtitle, imageUrl, href }: Props) {
  const className =
    "group relative block aspect-[3/4] overflow-hidden rounded-xl border border-line bg-placeholder text-on-photo no-underline";
  const content = (
    <>
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 ease-[ease] group-hover:scale-105"
        />
      )}
      <div className="bg-fade-up-strong absolute inset-x-0 bottom-0 px-[18px] py-[22px]">
        <strong className="block text-[22px] font-bold">{title}</strong>
        <span className="text-[13px] text-on-photo-muted">{subtitle}</span>
      </div>
    </>
  );

  return href ? (
    <Link href={href} className={`${className} cursor-pointer`}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
}
