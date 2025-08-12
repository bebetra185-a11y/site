import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import profileImage from "@/assets/profile-avatar.jpg";

export const ProfileCard = () => {
  return (
    <div className="text-center space-y-6 animate-fade-in">
      {/* Profile Avatar */}
      <div className="relative">
        <Avatar className="w-32 h-32 mx-auto profile-glow animate-float">
          <AvatarImage 
            src={profileImage} 
            alt="Perfil" 
            className="object-cover"
          />
          <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-primary to-primary-glow text-white">
            JP
          </AvatarFallback>
        </Avatar>
        
        {/* Decorative rings */}
        <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping"></div>
        <div className="absolute inset-0 rounded-full border border-primary/10"></div>
      </div>

      {/* Simple greeting */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold gradient-text">
          Olá! 👋
        </h1>
      </div>
    </div>
  );
};