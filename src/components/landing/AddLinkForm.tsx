import { FC } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, Link as LinkIcon } from "lucide-react";
import { TemplateMessageSection } from "./form/TemplateMessageSection";
import { useAddLinkForm } from "@/hooks/useAddLinkForm";

interface AddLinkFormProps {
  onSubmit: (linkData: any) => Promise<boolean>;
}

export const AddLinkForm: FC<AddLinkFormProps> = ({ onSubmit }) => {
  const {
    title,
    setTitle,
    description,
    setDescription,
    whatsappNumber,
    setWhatsappNumber,
    messageTemplate,
    setMessageTemplate,
    isLoading,
    isSuccess,
    handleSubmit,
  } = useAddLinkForm(onSubmit);

  const formatText = (format: "bold" | "italic") => {
    const formats = {
      bold: "*",
      italic: "_",
    };
    const marker = formats[format];
    setMessageTemplate((prev) => `${prev}${marker}text${marker}`);
  };

  const insertEmoji = (emoji: string) => {
    setMessageTemplate((prev) => prev + emoji);
  };

  return (
    <section className="bg-gradient-to-b from-[#8B5CF6]/5 to-transparent backdrop-blur-lg py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className={`p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(139,92,246,0.3)] border-4 border-[#8B5CF6] hover:border-[#D946EF] transition-all ${isSuccess ? 'animate-wiggle' : ''}`}>
          <div className="flex items-center justify-center mb-6 space-x-2">
            <Sparkles className={`w-8 h-8 text-[#8B5CF6] ${isSuccess ? 'animate-spin' : ''}`} />
            <h2 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-[#8B5CF6] to-[#D946EF] bg-clip-text text-transparent">
              Buat Link Produk
            </h2>
            <LinkIcon className={`w-8 h-8 text-[#8B5CF6] ${isSuccess ? 'animate-bounce' : ''}`} />
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="whatsapp" className="text-lg font-black text-[#8B5CF6]">
                Nomor WhatsApp
              </Label>
              <Input
                id="whatsapp"
                placeholder="628123456789"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="text-lg border-4 border-black focus:border-[#8B5CF6] shadow-[4px_4px_0px_0px_rgba(0,0,0)] focus:shadow-[4px_4px_0px_0px_rgba(139,92,246,0.3)]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title" className="text-lg font-black text-[#8B5CF6]">
                Nama Produk (minimal 5 karakter)
              </Label>
              <Input
                id="title"
                placeholder="nama-produk-kamu"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-lg border-4 border-black focus:border-[#8B5CF6] shadow-[4px_4px_0px_0px_rgba(0,0,0)] focus:shadow-[4px_4px_0px_0px_rgba(139,92,246,0.3)]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description" className="text-lg font-black text-[#8B5CF6]">
                Deskripsi Produk
              </Label>
              <Textarea
                id="description"
                placeholder="Deskripsi lengkap produk Anda"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="text-lg border-4 border-black focus:border-[#8B5CF6] shadow-[4px_4px_0px_0px_rgba(0,0,0)] focus:shadow-[4px_4px_0px_0px_rgba(139,92,246,0.3)] min-h-[100px]"
              />
            </div>
            <TemplateMessageSection
              messageTemplate={messageTemplate}
              onMessageTemplateChange={setMessageTemplate}
              onFormatText={formatText}
              onInsertEmoji={insertEmoji}
            />
            <Button
              type="submit"
              disabled={isLoading}
              className={`w-full h-14 text-lg font-black bg-[#8B5CF6] hover:bg-[#D946EF] transform hover:scale-105 transition-all duration-200 shadow-[8px_8px_0px_0px_rgba(0,0,0)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] border-4 border-black ${isSuccess ? 'animate-pulse' : ''}`}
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