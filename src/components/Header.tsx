import { FC } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

export const Header: FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b-4 border-[#8B5CF6]">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl md:text-2xl font-black text-[#8B5CF6] flex items-center gap-2 hover:text-[#D946EF] transition-colors">
          <ShoppingBag className="w-6 h-6 md:w-8 md:h-8" />
          jual.in
        </Link>
      </div>
    </header>
  );
};