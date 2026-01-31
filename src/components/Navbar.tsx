import { CircleDashed } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-6 py-5 md:px-12 flex justify-between items-center bg-canvas/90 backdrop-blur-md border-b border-border/50">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-obsidian text-white flex items-center justify-center rounded-sm">
          <CircleDashed size={12} strokeWidth={3} />
        </div>
        <span className="font-sans text-sm font-bold tracking-tight text-obsidian">
          RankORank
        </span>
      </div>

      <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-subtle uppercase tracking-wider">
        <a href="#" className="hover:text-obsidian transition-colors">
          Product
        </a>
        <a href="#" className="hover:text-obsidian transition-colors">
          Solutions
        </a>
        <a href="#" className="hover:text-obsidian transition-colors">
          Research
        </a>
      </nav>

      <button className="group relative overflow-hidden bg-obsidian text-white text-xs font-semibold px-6 py-2.5 rounded shadow-sm ring-1 ring-white/10 transition-all hover:scale-105">
        <div className="absolute inset-0 -translate-x-full group-hover:animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <span className="relative z-10">Start Trial</span>
      </button>
    </header>
  );
}
