import { FC } from "react";
import { Card } from "@/components/ui/card";
import { MarketplaceIcon } from "./MarketplaceIcon";

interface LinkCardProps {
  platform: string;
  url: string;
  title: string;
}

export const LinkCard: FC<LinkCardProps> = ({ platform, url, title }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full transition-transform hover:scale-105"
    >
      <Card className="flex items-center p-4 space-x-3 bg-white shadow-md hover:shadow-lg transition-shadow">
        <MarketplaceIcon platform={platform} className="w-6 h-6 text-primary" />
        <div className="flex-1">
          <h3 className="font-medium text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500 capitalize">{platform}</p>
        </div>
      </Card>
    </a>
  );
};