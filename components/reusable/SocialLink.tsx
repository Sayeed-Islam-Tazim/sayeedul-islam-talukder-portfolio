import type { IconType } from "react-icons";
import Link from "next/link";

type SocialLinkProps = {
  href: string;
  icon: IconType;
  label: string;
};

export default function SocialLink({
  href,
  icon: Icon,
  label,
}: SocialLinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-700 bg-gray-800 text-gray-200 transition hover:bg-gray-700 hover:text-white"
    >
      <Icon className="h-5 w-5" />
    </Link>
  );
}
