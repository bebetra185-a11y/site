import { Send } from "lucide-react";

export const LinksSection = () => {
  return (
    <div className="space-y-6">
      {/* Telegram Button */}
      <div className="animate-fade-in">
        <a
          href="https://t.me/seuusuario"
          target="_blank"
          rel="noopener noreferrer"
          className="link-card group block p-8 bg-gradient-to-r from-primary to-primary-glow text-white border-primary/20 hover:scale-105 transition-all duration-300"
        >
          <div className="flex items-center justify-center space-x-4">
            <div className="p-4 rounded-full bg-white/20 text-white group-hover:scale-110 transition-transform">
              <Send className="w-8 h-8" />
            </div>
            
            <div className="text-center">
              <h3 className="font-bold text-2xl text-white mb-2">
                Fale Comigo no Telegram
              </h3>
              <p className="text-white/90 text-lg">
                Clique aqui para conversar
              </p>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
};