import { motion } from "framer-motion";
import { Link } from "wouter";
import { LucideIcon } from "lucide-react";

interface SectionCardProps {
  title: string;
  icon: LucideIcon;
  color: string; // Tailwind color class like "bg-orange-100"
  href: string;
  delay?: number;
  description?: string;
}

export default function SectionCard({ title, icon: Icon, color, href, delay = 0, description }: SectionCardProps) {
  return (
    <Link href={href}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: delay }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`relative overflow-hidden rounded-3xl p-5 ${color} cursor-pointer shadow-sm hover:shadow-md transition-shadow h-full min-h-[140px] flex flex-col justify-between`}
      >
        <div className="absolute -right-4 -bottom-4 opacity-10">
          <Icon className="w-24 h-24" />
        </div>
        
        <div className="bg-white/40 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Icon className="w-5 h-5 text-foreground/80" />
        </div>

        <div>
          <h3 className="font-display font-semibold text-lg leading-tight mt-3 text-foreground/90">
            {title}
          </h3>
          {description && (
            <p className="text-xs text-foreground/60 mt-1 font-medium">{description}</p>
          )}
        </div>
      </motion.div>
    </Link>
  );
}
