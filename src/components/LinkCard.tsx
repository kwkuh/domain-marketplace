import { FC } from "react";
import { Card } from "@/components/ui/card";
import { MessageCircle, ExternalLink, Sparkles } from "lucide-react";
import { CopyLinkButton } from "@/components/CopyLinkButton";

interface LinkCardProps {
  title: string;
  url: string;
  whatsapp_number: string;
  message_template: string;
  description?: string;
}

export const LinkCard: FC<LinkCardProps> = ({
  title,
  url,
  whatsapp_number,
  message_template,
  description,
}) => {
  const handleWhatsAppClick = () => {
    const formattedMessage = message_template.replace("{product}", title);
    const encodedMessage = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://wa.me/${whatsapp_number}?text=${encodedMessage}`;
    window.location.href = whatsappUrl;
  };

  const jualinLink = `https://jual.in/${encodeURIComponent(title)}`;

  return (
    <Card className="p-6 hover:shadow-xl transition-all duration-300 border-2 border-primary/20 hover:border-primary/40 transform hover:-translate-y-1 bg-gradient-to-r from-white to-primary/5 dark:from-gray-800 dark:to-primary/20">
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h3 className="font-black text-2xl text-primary">{title}</h3>
          </div>
        </div>
        
        {description && (
          <p className="text-gray-600 dark:text-gray-400">
            {description}
          </p>
        )}

        <div className="flex items-center justify-between">
          <p className="text-lg text-gray-600 dark:text-gray-400 flex items-center space-x-2">
            <ExternalLink className="w-5 h-5" />
            <span className="font-mono font-bold">{jualinLink}</span>
          </p>
          <CopyLinkButton link={jualinLink} />
        </div>

        <button
          onClick={handleWhatsAppClick}
          className="w-full p-4 rounded-xl bg-gradient-to-r from-primary to-green-500 hover:from-primary/90 hover:to-green-600 text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="font-bold">Chat via WhatsApp</span>
        </button>
      </div>
    </Card>
  );
};