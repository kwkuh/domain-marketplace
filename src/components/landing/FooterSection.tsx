import { FC } from "react";

export const FooterSection: FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">💬 WhatsApp Shop</h3>
            <p className="text-gray-400">
              Platform terbaik untuk mengelola toko WhatsApp Anda dengan profesional.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Layanan</h4>
            <ul className="space-y-2 text-gray-400">
              <li>WhatsApp Shop</li>
              <li>Analytics</li>
              <li>Custom Domain</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Perusahaan</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Tentang Kami</li>
              <li>Blog</li>
              <li>Kontak</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Syarat & Ketentuan</li>
              <li>Kebijakan Privasi</li>
              <li>FAQ</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} WhatsApp Shop Builder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};