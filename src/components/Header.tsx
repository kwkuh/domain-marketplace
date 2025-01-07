import { FC } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const Header: FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
          🛍️ jual.in
        </Link>
        <div className="space-x-4">
          <Button variant="ghost" asChild>
            <Link to="/login">Masuk</Link>
          </Button>
          <Button asChild>
            <Link to="/register">Mulai Sekarang</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};