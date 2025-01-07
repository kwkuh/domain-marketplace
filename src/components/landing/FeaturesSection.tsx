import { FC } from "react";
import { MessageCircle, Smartphone, BarChart } from "lucide-react";

export const FeaturesSection: FC = () => {
  return (
    <section className="bg-white/50 backdrop-blur-sm py-20 dark:bg-black/20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Fitur Unggulan ⭐</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <MessageCircle className="w-12 h-12 text-green-600" />,
              title: "WhatsApp Integration",
              description: "Hubungkan semua produk Anda ke satu nomor WhatsApp dengan template pesan yang dapat disesuaikan",
            },
            {
              icon: <Smartphone className="w-12 h-12 text-green-600" />,
              title: "Mobile Friendly",
              description: "Tampilan responsif yang optimal di semua perangkat untuk pengalaman berbelanja yang lebih baik",
            },
            {
              icon: <BarChart className="w-12 h-12 text-green-600" />,
              title: "Analytics Real-time",
              description: "Pantau performa toko dan interaksi pelanggan dengan dashboard analitik yang lengkap",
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