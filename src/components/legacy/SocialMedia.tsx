"use client";

import { Facebook, Github, Instagram, Linkedin, Youtube } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface Props{
  className?: string;
  iconClassName?: string;
  tooltipClassName?: string;
}

type SocialItem = {
  title: string;
  href: string;
  icon: React.ElementType; // simpan tipe komponennya, bukan elemen JSX
};

const SOCIAL_MEDIA: SocialItem[] = [
  { title: "Youtube",  href: "https://github.com/ArviRizqi", icon: Youtube },
  { title: "Github",   href: "https://github.com/ArviRizqi", icon: Github },
  { title: "LinkedIn", href: "https://github.com/ArviRizqi", icon: Linkedin },
  { title: "Facebook", href: "https://github.com/ArviRizqi", icon: Facebook },
  { title: "Instagram",href: "https://github.com/ArviRizqi", icon: Instagram },
];

const SocialMedia = ({ className, iconClassName, tooltipClassName }: Props) => {
  return (
    <TooltipProvider>
      <div className={cn("flex items-center gap-3", className)}>
        {SOCIAL_MEDIA.map((item) => {
          const Icon = item.icon;
          return (
            <Tooltip key={item.title}>
              <TooltipTrigger asChild>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "p-2 border rounded-full hover:text-white hover:border-light-green hoverEffect",
                    // pastikan ada warna default agar ikon terlihat
                    "text-white/80", 
                    iconClassName
                  )}
                  aria-label={item.title}
                >
                  <Icon className="w-5 h-5" />
                </a>
              </TooltipTrigger>
              <TooltipContent
                className={cn(
                  "text-sm font-semibold text-dark-blue-color bg-white",
                  tooltipClassName
                )}
              >
                {item.title}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
};

export default SocialMedia;
