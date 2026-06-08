import { useState } from "react";
import { useLocation } from "wouter";
import { FileText, ChevronUp, X, ArrowRight } from "lucide-react";
import { technicalResources } from "@/data/technicalResources";
import { Button } from "@/components/ui/button";

export function FloatingSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [_location, navigate] = useLocation();

  const handleClick = (anchor: string) => {
    setIsOpen(false);
    const path = `/technical-resources#${anchor}`;
    navigate(path);
    setTimeout(() => {
      const el = document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {isOpen ? (
        <div className="rounded-xl shadow-2xl overflow-hidden w-[300px] animate-in slide-in-from-bottom-5"
          style={{ background: '#111318', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex items-center justify-between px-4 py-3" style={{ background: '#1A7FC1' }}>
            <span className="font-semibold text-white text-sm">Technical Resources</span>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full h-7 w-7" onClick={() => setIsOpen(false)} data-testid="sidebar-close">
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-col">
            {technicalResources.map(res => (
              <button
                key={res.id}
                onClick={() => handleClick(res.anchor)}
                className="flex items-center justify-between px-4 py-3.5 border-b text-left transition-colors group"
                style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(26,127,193,0.15)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                data-testid={`floating-res-${res.id}`}
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 shrink-0" style={{ color: '#1A7FC1' }} />
                  <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">{res.title}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-white/70 transition-all group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="text-white font-semibold text-[13px] h-11 px-5 rounded-full shadow-lg flex items-center gap-2 transition-all hover:-translate-y-1"
          style={{ background: '#1A7FC1' }}
          data-testid="sidebar-toggle"
        >
          <FileText className="w-4 h-4" />
          Technical Resources
          <ChevronUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
