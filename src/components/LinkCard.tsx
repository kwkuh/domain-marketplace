import { FC } from "react";
import { Card } from "@/components/ui/card";
import { MessageCircle } from "lucide-react";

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
    
    // Then handle the WhatsApp redirect
    const formattedMessage = message_template.replace("{product}", title);
    const encodedMessage = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://wa.me/${whatsapp_number}?text=${encodedMessage}`;
    
    // For demonstration, we'll log the jual.in URL
    console.log("Jual.in URL:", jualinUrl);
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, "_blank");
  };

  return (
    <Card className="p-4 hover:shadow-md transition-shadow border-green-100">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h3 className="font-bold text-green-700">{title}</h3>
          <p className="text-sm text-gray-500 truncate">
            jual.in/{encodeURIComponent(title)}
          </p>
        </div>
        <button
          onClick={handleWhatsAppClick}
          className="ml-4 p-2 rounded-full bg-green-500 hover:bg-green-600 text-white transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      </div>
    </Card>
  );
};