import { FC } from "react";
import { MessageCircle, Link as LinkIcon, Zap } from "lucide-react";

export const FeaturesSection: FC = () => {
  return (
    <section className="bg-white/50 backdrop-blur-sm py-20 dark:bg-black/20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Fitur Unggulan ⭐</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <MessageCircle className="w-12 h-12 text-green-600" />,
              title: "Template Pesan",
              description: "Buat template pesan WhatsApp yang dapat disesuaikan untuk setiap produk Anda",
            },
            {
              icon: <LinkIcon className="w-12 h-12 text-green-600" />,
              title: "Link Produk",
              description: "Dapatkan link produk yang dapat dibagikan ke pelanggan Anda dengan mudah",
            },
            {
              icon: <Zap className="w-12 h-12 text-green-600" />,
              title: "Tanpa Login",
              description: "Langsung buat link produk tanpa perlu login atau registrasi. Gratis!",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border border-green-100 dark:border-green-900"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};