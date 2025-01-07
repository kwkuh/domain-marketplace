import { useParams } from "react-router-dom";
import { LinkCard } from "@/components/LinkCard";

const Shop = () => {
  const { username } = useParams();

  // This would normally come from your backend
  const mockShopData = {
    username,
    name: "Sample Shop",
    bio: "Welcome to our multi-platform shop!",
    links: [
      {
        platform: "Shopee",
        url: "https://shopee.com/sampleshop",
        title: "Visit our Shopee Store",
        whatsapp_number: "628123456789",
        message_template: "Halo, saya tertarik dengan {product}",
      },
      {
        platform: "TikTokShop",
        url: "https://tiktok.com/@sampleshop",
        title: "Shop on TikTok",
        whatsapp_number: "628123456789",
        message_template: "Halo, saya tertarik dengan {product}",
      },
      {
        platform: "Tokopedia",
        url: "https://tokopedia.com/sampleshop",
        title: "Find us on Tokopedia",
        whatsapp_number: "628123456789",
        message_template: "Halo, saya tertarik dengan {product}",
      },
    ],
  };

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <div className="text-center mb-8 animate-fade-down">
          <div className="w-24 h-24 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
            {mockShopData.name[0]}
          </div>
          <h1 className="text-2xl font-bold mb-2">{mockShopData.name}</h1>
          <p className="text-gray-600">{mockShopData.bio}</p>
        </div>

        <div className="space-y-4 animate-fade-up">
          {mockShopData.links.map((link, index) => (
            <LinkCard key={index} {...link} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;