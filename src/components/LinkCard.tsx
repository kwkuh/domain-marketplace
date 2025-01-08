import { FC } from "react";
import { CopyLinkButton } from "./CopyLinkButton";
import { Button } from "./ui/button";
import { MessageCircle } from "lucide-react";

interface LinkCardProps {
  title: string;
  url: string;
  displayUrl?: string;
  whatsapp_number: string;
  message_template: string;
  description?: string;
}

export const LinkCard: FC<LinkCardProps> = ({
  title,
  url,
  displayUrl,
  whatsapp_number,
  message_template,
  description,
}) => {
  const handleWhatsAppClick = () => {
    const formattedMessage = message_template.replace("{product}", title);
    const whatsappUrl = `https://wa.me/${whatsapp_number}?text=${encodeURIComponent(
      formattedMessage
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const displayLink = displayUrl || `jual.in/${title}`;
  const actualUrl = `https://jual.in/${title}`;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-[8px_8px_0px_0px_rgba(139,92,246,0.3)] border-4 border-[#8B5CF6] p-4 space-y-2 hover:shadow-[4px_4px_0px_0px_rgba(139,92,246,0.3)] transition-all transform hover:translate-x-1 hover:translate-y-1">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div className="w-full sm:w-auto">
          <h3 className="font-black text-lg text-[#8B5CF6] break-words">{title}</h3>
          {description && description.trim() !== "" && (
            <p className="text-sm font-bold text-gray-600 dark:text-gray-400 mt-1 border-l-4 border-[#8B5CF6] pl-2 break-words">
              {description}
            </p>
          )}
          <a
            href={actualUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-[#D946EF] hover:text-[#8B5CF6] transition-colors break-words"
          >
            {displayLink}
          </a>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <CopyLinkButton link={actualUrl} />
          <Button
            variant="outline"
            size="sm"
            className="text-[#8B5CF6] border-4 border-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white shadow-[4px_4px_0px_0px_rgba(139,92,246,0.3)] hover:shadow-none transition-all"
            onClick={handleWhatsAppClick}
          >
            <MessageCircle className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};