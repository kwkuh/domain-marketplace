import { FC } from "react";
import { Card } from "@/components/ui/card";
import { MessageCircle, ExternalLink, Sparkles } from "lucide-react";

interface LinkCardProps {
  title: string;
  url: string;
  whatsapp_number: string;
  message_template: string;
}

export const LinkCard: FC<LinkCardProps> = ({
  title,
  url,
  whatsapp_number,
  message_template,
}) => {
  const handleWhatsAppClick = () => {
    // First construct the jual.in URL
    const jualinUrl = `https://jual.in/${encodeURIComponent(title)}`;
    
    // Redirect to jual.in URL first
    window.location.href = jualinUrl;
    
    // After a short delay, redirect to WhatsApp
    setTimeout(() => {
      const formattedMessage = message_template.replace("{product}", title);
      const encodedMessage = encodeURIComponent(formattedMessage);
      const whatsappUrl = `https://wa.me/${whatsapp_number}?text=${encodedMessage}`;
      window.location.href = whatsappUrl;
    }, 100);
  };

  return (
    <Card className="p-6 hover:shadow-xl transition-all duration-300 border-2 border-primary/20 hover:border-primary/40 transform hover:-translate-y-1 bg-gradient-to-r from-white to-primary/5 dark:from-gray-800 dark:to-primary/20">
      <div className="flex items-center justify-between">
        <div className="flex-1 space-y-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h3 className="font-bold text-2xl text-primary">{title}</h3>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-400 flex items-center space-x-2">
            <ExternalLink className="w-5 h-5" />
            <span className="font-mono">jual.in/{encodeURIComponent(title)}</span>
          </p>
        </div>
        <button
          onClick={handleWhatsAppClick}
          className="ml-4 p-4 rounded-full bg-gradient-to-r from-primary to-green-500 hover:from-primary/90 hover:to-green-600 text-white transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      </div>
    </Card>
  );
};