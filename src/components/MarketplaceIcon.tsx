import { FC } from "react";
import { ShoppingBag, Store, Video } from "lucide-react";

interface MarketplaceIconProps {
  platform: string;
  className?: string;
}

export const MarketplaceIcon: FC<MarketplaceIconProps> = ({ platform, className = "" }) => {
  switch (platform.toLowerCase()) {
    case "shopee":
      return <ShoppingBag className={className} />;
    case "tokopedia":
      return <Store className={className} />;
    case "tiktokshop":
      return <Video className={className} />;
    default:
      return <Store className={className} />;
  }
};