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
    <Card className="p-6 hover:shadow-xl transition-all duration-300 border-2 border-green-100 dark:border-green-800 hover:border-green-300 dark:hover:border-green-600 transform hover:-translate-y-1 bg-gradient-to-r from-white to-green-50 dark:from-gray-800 dark:to-green-900/20">
      <div className="flex items-center justify-between">
        <div className="flex-1 space-y-2">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-green-500" />
            <h3 className="font-bold text-xl text-green-700 dark:text-green-300">{title}</h3>
          </div>
          <p className="text-base text-gray-500 dark:text-gray-400 flex items-center space-x-2">
            <ExternalLink className="w-4 h-4" />
            <span>jual.in/{encodeURIComponent(title)}</span>
          </p>
        </div>
        <button
          onClick={handleWhatsAppClick}
          className="ml-4 p-4 rounded-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    </Card>
  );
};