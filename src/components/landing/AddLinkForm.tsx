import { FC, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

interface AddLinkFormProps {
  onSubmit: (linkData: any) => Promise<boolean>;
}

export const AddLinkForm: FC<AddLinkFormProps> = ({ onSubmit }) => {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [messageTemplate, setMessageTemplate] = useState("Halo, saya tertarik dengan {product}");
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

  return (
    <section className="bg-white/50 backdrop-blur-sm py-20 dark:bg-black/20">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6 text-center">Tambah Link Produk 🔗</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="title">Nama Produk</Label>
              <Input
                id="title"
                placeholder="Contoh: Sepatu Nike Air Max"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="url">Link Produk</Label>
              <Input
                id="url"
                type="url"
                placeholder="https://..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="whatsapp">Nomor WhatsApp</Label>
              <Input
                id="whatsapp"
                placeholder="628123456789"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="template">Template Pesan</Label>
              <Textarea
                id="template"
                placeholder="Gunakan {product} untuk nama produk"
                value={messageTemplate}
                onChange={(e) => setMessageTemplate(e.target.value)}
              />
            </div>
            <Button type="submit" disabled={isLoading} className="w-full bg-green-600 hover:bg-green-700">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Memproses
                </>
              ) : (
                "Tambah Link"
              )}
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
};