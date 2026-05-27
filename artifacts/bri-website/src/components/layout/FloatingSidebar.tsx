import { useState } from "react";
import { Link } from "wouter";
import { FileText, ChevronUp, X, ArrowRight } from "lucide-react";
import { technicalResources } from "@/data/technicalResources";
import { Button } from "@/components/ui/button";

export function FloatingSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {isOpen ? (
        <div className="bg-white rounded-t-xl rounded-br-xl shadow-2xl border border-gray-border w-[320px] max-h-[480px] flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
          <div className="bg-bri-primary text-white p-4 flex items-center justify-between">
            <span className="font-semibold font-sans">Technical Resources</span>
            <Button variant="ghost" size="icon" className="text-white hover:bg-bri-primary-dark rounded-full h-8 w-8" onClick={() => setIsOpen(false)} data-testid="sidebar-close">
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="overflow-y-auto flex-1">
            {technicalResources.map(res => (
              <Link 
                key={res.id} 
                href={`/technical-resources/${res.slug}`}
                className="flex items-center justify-between p-4 border-b border-gray-100 hover:bg-bri-sky transition-colors group cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-bri-primary-light" />
                  <span className="text-sm font-medium text-bri-navy group-hover:text-bri-primary">{res.title}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-bri-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-bri-primary text-white font-semibold text-[13px] font-sans h-11 px-5 rounded-full shadow-lg flex items-center gap-2 hover:bg-bri-primary-dark transition-all hover:-translate-y-1"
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
