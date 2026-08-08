import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const servicesOptions = [
  'Electrical Repair',
  'Electrical Panel Repair',
  'Electrical Panel Replacement',
  'EV Charger Installation',
  'Outlet / Switch Installation',
  'Lighting Installation',
  'Ceiling Fan Installation',
  'Electrical Troubleshooting',
  'Security System Installation',
  'Other',
];

function formatUSPhone(value: string, isDeleting = false): string {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length < 3) return `(${digits}`;
  if (digits.length === 3) return isDeleting ? `(${digits}` : `(${digits}) `;
  if (digits.length < 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  if (digits.length === 6) {
    return isDeleting
      ? `(${digits.slice(0, 3)}) ${digits.slice(3)}`
      : `(${digits.slice(0, 3)}) ${digits.slice(3)}-`;
  }
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  phone: z
    .string()
    .min(1, 'Phone is required')
    .regex(/^\(\d{3}\) \d{3}-\d{4}$/, 'Enter a valid 10-digit US phone number'),
  email: z
    .string()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      service: '',
      message: '',
    },
  });
  const { isSubmitting } = form.formState;

  const onSubmit = async (values: FormValues) => {
    setSubmitError(null);
    try {
      const response = await fetch(
        'https://n8n-stripe.localpackmonster.com/webhook/form-submission',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        },
      );

      const result: { success: 'true' | 'false' } = await response.json();

      if (result.success !== 'true') {
        throw new Error('Failed to send message');
      }

      toast({
        title: 'Message Sent!',
        description: 'Thank you for contacting us. We will be in touch shortly.',
      });
      form.reset();
      setSubmitted(true);
    } catch {
      setSubmitError('Something went wrong. Please try again or call us.');
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Need an Electrician?
          </h2>
          <p className="text-lg text-muted-foreground">
            Tell us what you need help with and we'll get back to you promptly.
          </p>
        </div>

        {submitted ? (
          <div className="bg-secondary/50 border border-border p-12 rounded-2xl text-center">
            <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-6" />
            <h3 className="text-2xl font-serif font-bold text-primary mb-3">
              Request Received!
            </h3>
            <p className="text-muted-foreground text-lg mb-8">
              Thank you for reaching out. A member of our team will contact you shortly to discuss your electrical needs.
            </p>
            <Button
              onClick={() => {
                setSubmitted(false);
                setSubmitError(null);
              }}
              variant="outline"
            >
              Submit Another Request
            </Button>
          </div>
        ) : (
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="bg-white shadow-xl shadow-primary/5 border border-border p-8 md:p-12 rounded-2xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-sm font-bold text-foreground">
                        Name <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="John Doe"
                          {...field}
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-sm font-bold text-foreground">
                        Phone Number <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          inputMode="tel"
                          placeholder="(123) 456-7890"
                          {...field}
                          onChange={(e) => {
                            const next = e.target.value;
                            const isDeleting = next.length < field.value.length;
                            field.onChange(formatUSPhone(next, isDeleting));
                          }}
                          data-testid="input-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-sm font-bold text-foreground">
                        Email Address (Optional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          {...field}
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-sm font-bold text-foreground">
                        Service Needed <span className="text-destructive">*</span>
                      </FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger
                            className="h-12"
                            data-testid="select-service"
                          >
                            <SelectValue placeholder="Select a service..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {servicesOptions.map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="space-y-2 mb-8">
                    <FormLabel className="text-sm font-bold text-foreground">
                      Additional Details (Optional)
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Please describe your electrical issue or project..."
                        className="min-h-[150px]"
                        {...field}
                        data-testid="input-message"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {submitError && (
                <p className="text-red-500 text-sm mb-4">{submitError}</p>
              )}

              <div className="flex justify-center">
                <Button
                  type="submit"
                  size="lg"
                  variant="amber"
                  className="text-lg h-14 cursor-pointer"
                  disabled={isSubmitting}
                  data-testid="button-submit"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    'Request Electrical Service'
                  )}
                </Button>
              </div>

              <div className="mt-8 text-center pt-8 border-t border-border">
                <p className="text-muted-foreground mb-3">Prefer to talk right now?</p>
                <a
                  href="tel:+16507279600"
                  className="inline-flex items-center justify-center gap-2 text-primary font-bold text-xl hover:text-accent transition-colors"
                >
                  <Phone className="w-6 h-6" />
                  Call us 24/7 at (650) 727-9600
                </a>
              </div>
            </form>
          </Form>
        )}
      </div>
    </section>
  );
}
