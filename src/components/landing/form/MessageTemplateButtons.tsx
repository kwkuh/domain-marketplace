import { FC } from "react";
import { Button } from "@/components/ui/button";
import { Bold, Italic, Smile, ShoppingBag, ThumbsUp, Heart, Star } from "lucide-react";

interface MessageTemplateButtonsProps {
  onFormatText: (format: "bold" | "italic") => void;
  onInsertEmoji: (emoji: string) => void;
}

export const MessageTemplateButtons: FC<MessageTemplateButtonsProps> = ({
  onFormatText,
  onInsertEmoji,
}) => {
  return (
    <div className="flex gap-2 mt-2">
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onFormatText("bold")}
        className="hover:bg-[#8B5CF6]/10 border-[#8B5CF6]/20 text-[#8B5CF6]"
      >
        <Bold className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onFormatText("italic")}
        className="hover:bg-[#8B5CF6]/10 border-[#8B5CF6]/20 text-[#8B5CF6]"
      >
        <Italic className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onInsertEmoji("👋")}
        className="hover:bg-[#8B5CF6]/10 border-[#8B5CF6]/20 text-[#8B5CF6]"
      >
        <Smile className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onInsertEmoji("🛍️")}
        className="hover:bg-[#8B5CF6]/10 border-[#8B5CF6]/20 text-[#8B5CF6]"
      >
        <ShoppingBag className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onInsertEmoji("👍")}
        className="hover:bg-[#8B5CF6]/10 border-[#8B5CF6]/20 text-[#8B5CF6]"
      >
        <ThumbsUp className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onInsertEmoji("❤️")}
        className="hover:bg-[#8B5CF6]/10 border-[#8B5CF6]/20 text-[#8B5CF6]"
      >
        <Heart className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onInsertEmoji("⭐")}
        className="hover:bg-[#8B5CF6]/10 border-[#8B5CF6]/20 text-[#8B5CF6]"
      >
        <Star className="h-4 w-4" />
      </Button>
    </div>
  );
};