import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { servicesConfig, type ServiceSlug } from '../../config/services.config';
import { leadApiClient } from '../../services/api.service';
import { analyticsService } from '../../services/analytics.service';
import { WhatsAppButton } from '../ui/WhatsAppButton';
import { AnimatedHeading } from '../ui/AnimatedHeading';

interface ServiceRequestFormProps {
  preselectedService: ServiceSlug | null;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export function ServiceRequestForm({
  preselectedService,
  utmSource,
  utmMedium,
  utmCampaign,
}: ServiceRequestFormProps) {
  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [requiredService, setRequiredService] = useState<string>(
    preselectedService || servicesConfig[0].slug
  );
  const [estimatedBudget, setEstimatedBudget] = useState('');
  const [projectRequirements, setProjectRequirements] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formStarted, setFormStarted] = useState(false);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setRequiredService(preselectedService);
    }
  }, [preselectedService]);

  const handleFirstInteraction = () => {
    if (!formStarted) {
      setFormStarted(true);
      analyticsService.track('FormStart', { service: requiredService });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await leadApiClient.submitServiceRequest({
        fullName,
        whatsappNumber,
        email: email || undefined,
        requiredService,
        estimatedBudget: estimatedBudget || undefined,
        projectRequirements,
        honeypot,
        utmSource,
        utmMedium,
        utmCampaign,
      });

      setStatus('success');
      setFeedback(response.message);
      analyticsService.track('SuccessfulLeadSubmission', { service: requiredService });

      setFullName('');
      setWhatsappNumber('');
      setEmail('');
      setEstimatedBudget('');
      setProjectRequirements('');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Could not submit your request. Please try WhatsApp below.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-[var(--primary)] text-white"
    >
      <div className="container-studio grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-lime)]">
            [ 04 — START A PROJECT ]
          </span>
          <AnimatedHeading
            as="h2"
            lines={['Have Something', 'Big in Mind?']}
            className="section-headline font-bold mt-4"
          />
          <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed">
            Tell me about your idea. Let&apos;s turn it into something extraordinary.
          </p>

          <div className="mt-8">
            <WhatsAppButton
              label="Let's Talk on WhatsApp"
              variant="solid"
              source="contact_section"
              className="px-7 py-4"
            />
          </div>
        </div>

        <div className="lg:col-span-7 bg-white text-[var(--text-primary)] rounded-[var(--radius-xl)] p-6 sm:p-10 shadow-2xl">
          {status === 'success' ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="w-12 h-12 text-[var(--whatsapp)] mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold">Request Received</h3>
              <p className="mt-2 text-[var(--text-secondary)]">{feedback}</p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-6 rounded-full bg-[var(--primary)] text-white px-6 py-3 text-sm font-semibold"
              >
                Send Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} onFocus={handleFirstInteraction} className="space-y-5">
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="website_url"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    minLength={2}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-[var(--radius-small)] border border-[var(--border)] px-4 py-3 text-sm focus:border-[var(--primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="whatsappNumber" className="block text-sm font-semibold mb-1.5">
                    WhatsApp Number *
                  </label>
                  <input
                    id="whatsappNumber"
                    type="tel"
                    required
                    minLength={7}
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="+94 77 000 0000"
                    className="w-full rounded-[var(--radius-small)] border border-[var(--border)] px-4 py-3 text-sm focus:border-[var(--primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-[var(--radius-small)] border border-[var(--border)] px-4 py-3 text-sm focus:border-[var(--primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="requiredService" className="block text-sm font-semibold mb-1.5">
                    Required Service *
                  </label>
                  <select
                    id="requiredService"
                    value={requiredService}
                    onChange={(e) => setRequiredService(e.target.value)}
                    className="w-full rounded-[var(--radius-small)] border border-[var(--border)] px-4 py-3 text-sm bg-white focus:border-[var(--primary)] focus:outline-none"
                  >
                    {servicesConfig.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.number} — {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="estimatedBudget" className="block text-sm font-semibold mb-1.5">
                  Estimated Budget (Optional)
                </label>
                <input
                  id="estimatedBudget"
                  type="text"
                  value={estimatedBudget}
                  onChange={(e) => setEstimatedBudget(e.target.value)}
                  placeholder="e.g. $1,000 – $5,000 or Flexible"
                  className="w-full rounded-[var(--radius-small)] border border-[var(--border)] px-4 py-3 text-sm focus:border-[var(--primary)] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="projectRequirements" className="block text-sm font-semibold mb-1.5">
                  Project Requirements *
                </label>
                <textarea
                  id="projectRequirements"
                  required
                  minLength={10}
                  rows={4}
                  value={projectRequirements}
                  onChange={(e) => setProjectRequirements(e.target.value)}
                  placeholder="Briefly describe your goals, timeline, and what you want to build..."
                  className="w-full rounded-[var(--radius-small)] border border-[var(--border)] px-4 py-3 text-sm focus:border-[var(--primary)] focus:outline-none"
                />
              </div>

              {status === 'error' && (
                <p role="alert" className="text-sm text-[var(--error)] font-medium">
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] disabled:opacity-60 text-white py-4 px-7 text-sm font-semibold transition-colors"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Request...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Project Request</span>
                  </>
                )}
              </button>

              <p className="text-xs text-[var(--text-secondary)] text-center">
                Your details are kept confidential and used only to respond to your project inquiry.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
