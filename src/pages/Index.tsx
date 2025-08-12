import { ProfileCard } from "@/components/ProfileCard";
import { LinksSection } from "@/components/LinksSection";
import { FooterSection } from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-primary-glow/5 rounded-full blur-3xl"></div>
      </div>
      
      {/* Main content */}
      <div className="relative z-10">
        <div className="max-w-md mx-auto px-4 py-12 space-y-8">
          <ProfileCard />
          <LinksSection />
          <FooterSection />
        </div>
      </div>
    </div>
  );
};

export default Index;
