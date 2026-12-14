import { IconType } from "react-icons";
import Link from "next/link";

type ContactItemProps = {
  value: string;
  icon?:IconType; 
  href?: string;
};

export default function ContactItem({ value, icon: Icon, href }: ContactItemProps) {
  return (
    <div>

      {Icon ? (
        <div className="flex items-center gap-3">
          <Icon className="text-blue-500" />
          {href ? (
            <Link
              className="break-words text-gray-200 transition hover:text-blue-400"
              href={href}
            >
              {value}
            </Link>
          ) : (
            <p className="text-gray-200">{value}</p>
          )}
        </div>
      ) : (
        <p className="text-gray-200">{value}</p>
      )}
    </div>
  );
}
