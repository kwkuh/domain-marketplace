import { FC, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Loader2,
  Sparkles,
  Link as LinkIcon,
  Bold,
  Italic,
  Smile,
  ShoppingBag,
  ThumbsUp,
  Heart,
  Star,
} from "lucide-react";

interface AddLinkFormProps {
  onSubmit: (linkData: any) => Promise<boolean>;
}

const MESSAGE_TEMPLATES = {
  default: "Halo, saya tertarik dengan {product}",
  formal: "Selamat pagi/siang/malam, saya ingin menanyakan tentang {product}",
  promo: "Halo, apakah {product} masih tersedia? Saya tertarik dengan promonya",
  detail: "Halo, bisa info detail dan harga untuk {product}?",
  nego: "Halo, apakah harga {product} bisa nego?",
};

export const AddLinkForm: FC<AddLinkFormProps> = ({ onSubmit }) => {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [messageTemplate, setMessageTemplate] = useState(MESSAGE_TEMPLATES.default);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url || !title || !whatsappNumber) return;

    setIsLoading(true);
    const success = await onSubmit({
      url,
      platform: "whatsapp",
      title,
      whatsapp_number: whatsappNumber,
      message_template: messageTemplate,
    });

    if (success) {
      setUrl("");
      setTitle("");
    }
    setIsLoading(false);
  };

  const insertEmoji = (emoji: string) => {
    setMessageTemplate((prev) => prev + emoji);
  };

  const formatText = (format: "bold" | "italic") => {
    const formats = {
      bold: "*",
      italic: "_",
    };
    const marker = formats[format];
    setMessageTemplate((prev) => `${prev}${marker}text${marker}`);
  };

  return (
    <section className="bg-gradient-to-b from-green-50/50 to-white/50 dark:from-green-900/20 dark:to-black/20 backdrop-blur-lg py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="p-6 md:p-8 shadow-xl border-2 border-green-100 dark:border-green-800 hover:border-green-200 dark:hover:border-green-700 transition-all">
          <div className="flex items-center justify-center mb-6 space-x-2">
            <Sparkles className="w-8 h-8 text-green-500" />
            <h2 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
              Buat Link Produk
            </h2>
            <LinkIcon className="w-8 h-8 text-green-500" />
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-lg font-bold text-green-700 dark:text-green-300">
                Produk Kamu
              </Label>
              <Input
                id="title"
                placeholder="Masukkan nama produk"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-lg border-2 border-green-100 dark:border-green-800 focus:border-green-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="url" className="text-lg font-bold text-green-700 dark:text-green-300">
                Link Produk
              </Label>
              <Input
                id="url"
                type="url"
                placeholder="https://..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="text-lg border-2 border-green-100 dark:border-green-800 focus:border-green-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsapp" className="text-lg font-bold text-green-700 dark:text-green-300">
                Nomor WhatsApp
              </Label>
              <Input
                id="whatsapp"
                placeholder="628123456789"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="text-lg border-2 border-green-100 dark:border-green-800 focus:border-green-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="template" className="text-lg font-bold text-green-700 dark:text-green-300">
                Template Pesan
              </Label>
              <Select
                value={messageTemplate}
                onValueChange={setMessageTemplate}
              >
                <SelectTrigger className="w-full text-lg border-2 border-green-100 dark:border-green-800 focus:border-green-500">
                  <SelectValue placeholder="Pilih template pesan" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(MESSAGE_TEMPLATES).map(([key, value]) => (
                    <SelectItem key={key} value={value}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex gap-2 mt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => formatText("bold")}
                  className="hover:bg-green-100"
                >
                  <Bold className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => formatText("italic")}
                  className="hover:bg-green-100"
                >
                  <Italic className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => insertEmoji("👋")}
                  className="hover:bg-green-100"
                >
                  <Smile className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => insertEmoji("🛍️")}
                  className="hover:bg-green-100"
                >
                  <ShoppingBag className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => insertEmoji("👍")}
                  className="hover:bg-green-100"
                >
                  <ThumbsUp className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => insertEmoji("❤️")}
                  className="hover:bg-green-100"
                >
                  <Heart className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => insertEmoji("⭐")}
                  className="hover:bg-green-100"
                >
                  <Star className="h-4 w-4" />
                </Button>
              </div>
              <Textarea
                id="template"
                value={messageTemplate}
                onChange={(e) => setMessageTemplate(e.target.value)}
                className="text-lg border-2 border-green-100 dark:border-green-800 focus:border-green-500 min-h-[120px]"
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-14 text-lg font-bold bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                  Memproses
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-6 w-6" />
                  Buat Link
                </>
              )}
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
};