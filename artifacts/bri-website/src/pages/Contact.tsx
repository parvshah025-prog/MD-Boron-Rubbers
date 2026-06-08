import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { Mail, Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().min(2, "Company name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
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
      email: "",
      phone: "",
      requirement: "",
      quantity: "",
    },
  });

  const onSubmit = (_data: FormValues) => {
    toast({
      title: "Quote Request Submitted!",
      description: "Our technical team will respond within 24 hours.",
    });
    form.reset();
  };

  return (
    <div className="flex flex-col w-full bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="w-full py-16" style={{ background: '#07090f' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: '#1A7FC1' }}>24-Hour Response Guarantee</p>
          <h1 className="text-4xl md:text-5xl font-bold font-sans mb-4">Get Your Quote in 24 Hours</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Provide your specifications and our technical sales team will prepare a precise quotation tailored to your requirements.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-[1040px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-8">

            {/* Left — Contact Cards */}
            <div className="flex flex-col gap-4">
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex items-start gap-4">
                <div className="p-3 rounded-xl shrink-0" style={{ background: '#E8F4FD' }}>
                  <Mail className="w-5 h-5" style={{ color: '#1A7FC1' }} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Email Us</h3>
                  <a href="mailto:sales@boronrubbersindia.com" className="text-sm text-gray-600 hover:text-[#1A7FC1] transition-colors font-medium">
                    sales@boronrubbersindia.com
                  </a>
                  <p className="text-xs text-gray-400 mt-1">Primary channel for RFQs</p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex items-start gap-4">
                <div className="p-3 rounded-xl shrink-0" style={{ background: '#E8F4FD' }}>
                  <Phone className="w-5 h-5" style={{ color: '#1A7FC1' }} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Call Us</h3>
                  <a href="tel:+912782445049" className="text-sm font-semibold text-gray-800 block hover:text-[#1A7FC1] transition-colors">
                    +91 278 2445049
                  </a>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-400">Mon–Sat, 9:00 AM – 6:00 PM IST</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex items-start gap-4">
                <div className="p-3 rounded-xl shrink-0" style={{ background: '#E8F5E9' }}>
                  <MessageCircle className="w-5 h-5" style={{ color: '#25D366' }} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">WhatsApp</h3>
                  <p className="text-sm text-gray-500 mb-3">Fastest response for urgent requirements.</p>
                  <a href="https://wa.me/912782445049" target="_blank" rel="noopener noreferrer">
                    <Button size="sm" className="text-white font-semibold" style={{ background: '#25D366' }} data-testid="contact-whatsapp">
                      Chat Now
                    </Button>
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex items-start gap-4">
                <div className="p-3 rounded-xl shrink-0" style={{ background: '#E8F4FD' }}>
                  <MapPin className="w-5 h-5" style={{ color: '#1A7FC1' }} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Visit Us</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Boron Rubbers India<br />
                    E-36, Road 31/A,<br />
                    BOL GIDC Estate, Sanand – II<br />
                    Ahmedabad – 382170<br />
                    Gujarat, India
                  </p>
                </div>
              </div>
            </div>

            {/* Right — RFQ Form */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 md:p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1" style={{ background: '#1A7FC1' }} />

              <div className="flex flex-wrap gap-2 mb-8">
                {['24hr Response', 'ISO 9001 Certified', 'NABL Accredited', '30+ Years'].map(t => (
                  <span key={t} className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-gray-100 text-gray-600">
                    {t}
                  </span>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-2">Request for Quotation</h2>
              <p className="text-sm text-gray-500 mb-8">Fill in your requirements and we'll get back within 24 hours.</p>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700 font-semibold">Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} className="bg-gray-50" data-testid="input-name" />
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
                          <FormLabel className="text-gray-700 font-semibold">Company Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Acme Manufacturing" {...field} className="bg-gray-50" data-testid="input-company" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700 font-semibold">Email Address *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@company.com" {...field} className="bg-gray-50" data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700 font-semibold">Phone Number <span className="font-normal text-gray-400">(Optional)</span></FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="+91 98765 43210" {...field} className="bg-gray-50" data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="requirement"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 font-semibold">Product Requirement *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Specify grade (e.g. FKM, EPDM, NBR), thickness, application, quantity, and any certifications required (FDA, WRAS, IS 15652)..."
                            className="min-h-[130px] bg-gray-50"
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
                        <FormLabel className="text-gray-700 font-semibold">Estimated Quantity <span className="font-normal text-gray-400">(Optional)</span></FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. 500 kg, 100 metres, 50 sheets" {...field} className="bg-gray-50" data-testid="input-quantity" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full text-white h-12 text-base font-semibold rounded-xl"
                    style={{ background: '#1A7FC1' }}
                    data-testid="btn-submit-rfq"
                  >
                    Submit Quote Request
                  </Button>
                  <p className="text-center text-xs text-gray-400">By submitting you agree to be contacted by our technical sales team.</p>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { stat: '30+', label: 'Years in Business', sub: 'Since 1994' },
            { stat: '11', label: 'Industry Verticals', sub: 'Specialized solutions' },
            { stat: '500+', label: 'Active Clients', sub: 'Pan India & Export' },
            { stat: '24hr', label: 'Quote Response', sub: 'Guaranteed' },
          ].map(s => (
            <div key={s.stat} className="text-center">
              <span className="block text-3xl font-bold mb-1" style={{ color: '#1A7FC1' }}>{s.stat}</span>
              <span className="block text-sm font-semibold text-gray-700">{s.label}</span>
              <span className="block text-xs text-gray-400 mt-0.5">{s.sub}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
