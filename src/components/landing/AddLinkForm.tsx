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
import { Loader2, Sparkles, Link as LinkIcon } from "lucide-react";
import { MessageTemplateButtons } from "./form/MessageTemplateButtons";
import { MESSAGE_TEMPLATES } from "./form/MessageTemplates";
import { useToast } from "@/hooks/use-toast";

interface AddLinkFormProps {
  onSubmit: (linkData: any) => Promise<boolean>;
}

export const AddLinkForm: FC<AddLinkFormProps> = ({ onSubmit }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [messageTemplate, setMessageTemplate] = useState(MESSAGE_TEMPLATES.default);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !whatsappNumber) return;

    if (title.length < 5) {
      toast({
        variant: "destructive",
        title: "Link terlalu pendek",
        description: "Link harus minimal 5 karakter",
      });
      return;
    }

    setIsLoading(true);
    try {
      const success = await onSubmit({
        url: "",
        platform: "whatsapp",
        title,
        description,
        whatsapp_number: whatsappNumber,
        message_template: messageTemplate,
      });

      if (success) {
        setIsSuccess(true);
        setTimeout(() => setIsSuccess(false), 1000);
        setTitle("");
        setDescription("");
        setWhatsappNumber("");
        setMessageTemplate(MESSAGE_TEMPLATES.default);
        toast({
          title: "✨ Berhasil!",
          description: "Link produk berhasil dibuat",
        });
      }
    } catch (error: any) {
      const errorBody = error.body ? JSON.parse(error.body) : {};
      if (errorBody.code === "23505" || error.message?.includes("unique_title")) {
        toast({
          variant: "destructive",
          title: "Nama produk sudah digunakan",
          description: "Silakan gunakan nama produk yang lain",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Terjadi kesalahan. Silakan coba lagi.",
        });
      }
    } finally {
      setIsLoading(false);
    }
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
        <Card className={`p-6 md:p-8 shadow-xl border-2 border-green-100 dark:border-green-800 hover:border-green-200 dark:hover:border-green-700 transition-all ${isSuccess ? 'animate-wiggle' : ''}`}>
          <div className="flex items-center justify-center mb-6 space-x-2">
            <Sparkles className={`w-8 h-8 text-green-500 ${isSuccess ? 'animate-spin' : ''}`} />
            <h2 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
              Buat Link Produk
            </h2>
            <LinkIcon className={`w-8 h-8 text-green-500 ${isSuccess ? 'animate-bounce' : ''}`} />
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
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
              <Label htmlFor="title" className="text-lg font-bold text-green-700 dark:text-green-300">
                Nama Produk (minimal 5 karakter)
              </Label>
              <Input
                id="title"
                placeholder="nama-produk-kamu"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-lg border-2 border-green-100 dark:border-green-800 focus:border-green-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description" className="text-lg font-bold text-green-700 dark:text-green-300">
                Deskripsi Produk
              </Label>
              <Textarea
                id="description"
                placeholder="Deskripsi lengkap produk Anda"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="text-lg border-2 border-green-100 dark:border-green-800 focus:border-green-500 min-h-[100px]"
              />
            </div>
            <div className="space-y-2 bg-[#DCF8C6] dark:bg-[#025C4C] rounded-lg p-4">
              <Label htmlFor="template" className="text-lg font-bold text-[#075E54] dark:text-[#E9EDF0]">
                Template Pesan
              </Label>
              <Select
                value={messageTemplate}
                onValueChange={setMessageTemplate}
              >
                <SelectTrigger className="w-full text-lg bg-white dark:bg-[#1F2C34] border-2 border-[#25D366] dark:border-[#00A884] focus:border-[#128C7E]">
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
              <MessageTemplateButtons
                onFormatText={formatText}
                onInsertEmoji={insertEmoji}
              />
              <Textarea
                id="template"
                value={messageTemplate}
                onChange={(e) => setMessageTemplate(e.target.value)}
                className="text-lg bg-white dark:bg-[#1F2C34] border-2 border-[#25D366] dark:border-[#00A884] focus:border-[#128C7E] min-h-[120px]"
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className={`w-full h-14 text-lg font-bold bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg ${isSuccess ? 'animate-pulse' : ''}`}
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