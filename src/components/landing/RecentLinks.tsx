import { FC, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { LinkCard } from "@/components/LinkCard";
import { Clock } from "lucide-react";

export const RecentLinks: FC = () => {
  const [links, setLinks] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRecentLinks = async () => {
      const { data, error } = await supabase
        .from("marketplace_links")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5);

      if (!error && data) {
        setLinks(data);
      }
      setIsLoading(false);
    };

    fetchRecentLinks();
  }, []);

  if (isLoading) return null;
  if (links.length === 0) return null;

  return (
    <section className="py-8 container mx-auto px-4">
      <div className="flex items-center justify-center space-x-2 mb-4">
        <Clock className="w-5 h-5 text-green-500" />
        <h2 className="text-xl font-bold bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
          Link Terbaru
        </h2>
        <Clock className="w-5 h-5 text-green-500" />
      </div>
      <div className="grid gap-4 max-w-xl mx-auto">
        {links.map((link, index) => {
          // Remove https:// or http:// from display URL
          const displayUrl = link.url.replace(/^https?:\/\//, '');
          
          return (
            <div
              key={index}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <LinkCard
                title={link.title}
                url={link.url}
                displayUrl={displayUrl}
                whatsapp_number={link.whatsapp_number}
                message_template={link.message_template}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};