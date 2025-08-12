import { ExternalLink } from "lucide-react";
import { ReactNode } from "react";

interface LinkCardProps {
  title: string;
  description?: string;
  href: string;
  icon: ReactNode;
  gradient?: boolean;
}

export const LinkCard = ({ title, description, href, icon, gradient = false }: LinkCardProps) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`link-card group block p-6 transition-all duration-300 ${
        gradient 
          ? 'bg-gradient-to-r from-primary to-primary-glow text-white border-primary/20' 
          : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-lg transition-colors ${
            gradient 
              ? 'bg-white/20 text-white' 
              : 'bg-accent text-accent-foreground group-hover:bg-primary group-hover:text-white'
          }`}>
            {icon}
          </div>
          
          <div className="flex-1">
            <h3 className={`font-semibold text-lg transition-colors ${
              gradient 
                ? 'text-white' 
                : 'group-hover:text-primary'
            }`}>
              {title}
            </h3>
            {description && (
              <p className={`text-sm mt-1 ${
                gradient 
                  ? 'text-white/80' 
                  : 'text-muted-foreground'
              }`}>
                {description}
              </p>
            )}
          </div>
        </div>
        
        <ExternalLink 
          className={`w-5 h-5 transition-all group-hover:translate-x-1 ${
            gradient 
              ? 'text-white/80' 
              : 'text-muted-foreground group-hover:text-primary'
          }`} 
        />
      </div>
    </a>
  );
};