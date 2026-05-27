import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, MessageCircle, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().min(2, "Company name is required"),
  emailPhone: z.string().min(5, "Contact info is required"),
  requirement: z.string().min(10, "Please describe your requirement"),
  quantity: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function Contact() {
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      company: "",
      emailPhone: "",
      requirement: "",
      quantity: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log("RFQ Submitted:", data);
    toast({
      title: "Quote Request Sent Successfully!",
      description: "Our team will get back to you within 24 hours.",
    });
    form.reset();
  };

  return (
    <div className="flex flex-col w-full bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="w-full bg-gradient-to-br from-bri-dark to-bri-primary py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold font-sans mb-4">Get Your Quote in 24 Hours</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">
            Provide your specifications below, and our technical sales team will prepare a precise quotation tailored to your requirements.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 -mt-8">
        <div className="max-w-[1040px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-8">
            
            {/* Left Col - Contact Info */}
            <div className="flex flex-col gap-4">
              <div className="bg-white rounded-xl p-6 border border-gray-border shadow-sm flex items-start gap-4">
                <div className="bg-bri-sky p-3 rounded-full text-bri-primary shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-bri-navy mb-1">Email Us</h3>
                  <a href="mailto:sales@boronrubbersindia.com" className="text-sm text-gray-600 hover:text-bri-primary transition-colors">
                    sales@boronrubbersindia.com
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-border shadow-sm flex items-start gap-4">
                <div className="bg-bri-sky p-3 rounded-full text-bri-primary shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-bri-navy mb-1">Call Us</h3>
                  <a href="tel:+912782445049" className="text-sm text-gray-600 block hover:text-bri-primary transition-colors">
                    +91 278 2445049
                  </a>
                  <span className="text-xs text-gray-500 mt-1 block">Mon-Sat 9AM-6PM IST</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-border shadow-sm flex items-start gap-4">
                <div className="bg-[#E8F8F5] p-3 rounded-full text-[#128C7E] shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-bri-navy mb-1">WhatsApp</h3>
                  <p className="text-sm text-gray-600 mb-3">Quick answers for urgent requirements.</p>
                  <Button size="sm" className="bg-[#25D366] hover:bg-[#128C7E] text-white" data-testid="contact-whatsapp">
                    Chat Now
                  </Button>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-border shadow-sm flex items-start gap-4">
                <div className="bg-bri-sky p-3 rounded-full text-bri-primary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-bri-navy mb-1">Visit Factory</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Plot No. 45, GIDC Industrial Estate,<br/>
                    Bhavnagar, Gujarat,<br/>
                    India 364002
                  </p>
                </div>
              </div>
            </div>

            {/* Right Col - Form */}
            <div className="bg-white rounded-2xl border border-gray-border shadow-lg p-6 md:p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-bri-primary" />
              
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-bri-teal bg-bri-teal-light px-3 py-1.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 24hr Response
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-bri-navy bg-gray-100 px-3 py-1.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" /> ISO Certified
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-bri-navy bg-gray-100 px-3 py-1.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 30+ Years
                </span>
              </div>

              <h2 className="text-2xl font-bold text-bri-navy mb-6">Request for Quotation</h2>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-bri-navy font-semibold">Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} className="bg-gray-50 focus-visible:ring-bri-primary" data-testid="input-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-bri-navy font-semibold">Company Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Acme Manufacturing" {...field} className="bg-gray-50 focus-visible:ring-bri-primary" data-testid="input-company" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="emailPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-bri-navy font-semibold">Email or Phone *</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com or +1 234..." {...field} className="bg-gray-50 focus-visible:ring-bri-primary" data-testid="input-contact" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="requirement"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-bri-navy font-semibold">Product Requirement *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Please specify grade (e.g. FKM, EPDM), thickness, application, and any required certifications..." 
                            className="min-h-[120px] bg-gray-50 focus-visible:ring-bri-primary"
                            {...field}
                            data-testid="input-requirement"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-bri-navy font-semibold">Estimated Quantity (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. 500 kgs, 100 meters" {...field} className="bg-gray-50 focus-visible:ring-bri-primary" data-testid="input-quantity" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full bg-bri-primary hover:bg-bri-primary-dark text-white h-12 text-base font-semibold" data-testid="btn-submit-rfq">
                    Submit Request
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bottom */}
      <section className="py-12 bg-white border-t border-gray-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <span className="block text-3xl font-bold text-bri-primary mb-1">30+</span>
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Years Exp</span>
          </div>
          <div className="text-center">
            <span className="block text-3xl font-bold text-bri-primary mb-1">8</span>
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Industries</span>
          </div>
          <div className="text-center">
            <span className="block text-3xl font-bold text-bri-primary mb-1">500+</span>
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Clients</span>
          </div>
          <div className="text-center">
            <span className="block text-3xl font-bold text-bri-primary mb-1">100%</span>
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Quality</span>
          </div>
        </div>
      </section>
    </div>
  );
}
