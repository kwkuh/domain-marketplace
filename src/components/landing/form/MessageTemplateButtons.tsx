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
        className="hover:bg-green-100"
      >
        <Bold className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onFormatText("italic")}
        className="hover:bg-green-100"
      >
        <Italic className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onInsertEmoji("👋")}
        className="hover:bg-green-100"
      >
        <Smile className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onInsertEmoji("🛍️")}
        className="hover:bg-green-100"
      >
        <ShoppingBag className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onInsertEmoji("👍")}
        className="hover:bg-green-100"
      >
        <ThumbsUp className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onInsertEmoji("❤️")}
        className="hover:bg-green-100"
      >
        <Heart className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => onInsertEmoji("⭐")}
        className="hover:bg-green-100"
      >
        <Star className="h-4 w-4" />
      </Button>
    </div>
  );
};