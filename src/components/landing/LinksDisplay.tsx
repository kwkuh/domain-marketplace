import { FC } from "react";
import { LinkCard } from "@/components/LinkCard";

interface LinksDisplayProps {
  links: any[];
}

export const LinksDisplay: FC<LinksDisplayProps> = ({ links }) => {
  if (links.length === 0) return null;

  return (
    <section className="py-20 container mx-auto px-4">
      <h2 className="text-2xl font-bold mb-6 text-center">Link Produk Anda 🛍️</h2>
      <div className="grid gap-4 max-w-2xl mx-auto">
        {links.map((link, index) => (
          <LinkCard
            key={index}
            title={link.title}
            url={link.url}
            whatsapp_number={link.whatsapp_number}
            message_template={link.message_template}
          />
        ))}
      </div>
    </section>
  );
};