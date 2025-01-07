import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 flex flex-col items-center text-center animate-fade-up">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          One Link for All Your Online Shops
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl">
          Share all your marketplace links in one beautiful page. Connect with customers across Shopee, TikTok Shop, Tokopedia, and more.
        </p>
        <Button size="lg" asChild>
          <Link to="/register">Create Your Shop Page</Link>
        </Button>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose jual.in?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "All Your Shops in One Link",
                description: "Combine all your marketplace links in one easy-to-share page",
              },
              {
                title: "Professional Profile",
                description: "Create a beautiful, branded page that represents your business",
              },
              {
                title: "Track Performance",
                description: "Get insights on how your customers interact with your links",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;