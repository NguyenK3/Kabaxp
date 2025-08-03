import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import Link from "next/link";

interface FooterLinkColumnProps {
  title: string;
  links: { label: string; href: string }[];
}

const FooterLinkColumn = ({ title, links }: FooterLinkColumnProps) => {
  return (
    <div>
      <TextDisplay
        as="h3"
        className="text-text-light mb-4 text-lg font-semibold"
      >
        {title}
      </TextDisplay>
      <ul className="text-text-muted space-y-2 text-sm">
        {links.map((link, index) => (
          <li key={index}>
            <Link
              href={link.href}
              className="hover:text-red-400 hover:underline"
              prefetch={false}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinkColumn;
