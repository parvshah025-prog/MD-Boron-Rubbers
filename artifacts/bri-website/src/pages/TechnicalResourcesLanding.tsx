import { Link } from "wouter";
import { technicalResources } from "@/data/technicalResources";
import { FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TechnicalResourcesLanding() {
  return (
    <div className="flex flex-col w-full bg-gray-50 min-h-screen">
      <section className="w-full bg-bri-navy py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-[48px] font-bold font-sans text-white mb-6">Technical Resources</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Comprehensive guides, compatibility charts, and engineering data to help you select the optimal rubber material for your specific application.
          </p>
        </div>
      </section>

      <section className="py-20 flex-1">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalResources.map(res => (
              <div key={res.id} className="bg-white rounded-xl border border-gray-border p-6 shadow-sm hover:shadow-lg transition-all flex flex-col h-full group">
                <div className="w-12 h-12 rounded-lg bg-bri-sky text-bri-primary flex items-center justify-center mb-6">
                  <FileText className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-bri-navy mb-3 group-hover:text-bri-primary transition-colors">
                  {res.title}
                </h2>
                <p className="text-gray-600 text-sm mb-8 flex-1">
                  {res.description}
                </p>
                <div className="mt-auto">
                  <Link href={`/technical-resources/${res.slug}`}>
                    <Button variant="ghost" className="p-0 text-bri-primary hover:bg-transparent hover:text-bri-primary-dark font-semibold gap-2 group-hover:gap-3 transition-all" data-testid={`resource-link-${res.id}`}>
                      Read Document <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
