import { Button } from '@ui-sdk/react/button';
import {
  Toast,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  toast,
} from '@ui-sdk/react/toast';
import { Copy, Link2, Mail } from 'lucide-react';
import { BrandIcon } from '@/components/react/BrandIcons';
import { cv } from '@/data/cv';
import { profileLinks } from '@/lib/profile-links';
import { campaignUrl } from '@/lib/utm';

const primaryButton =
  'inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-foreground text-background rounded-md font-mono text-sm font-medium whitespace-nowrap active:scale-[0.96] transition-transform duration-150 ease-out w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground';
const secondaryButton =
  'inline-flex items-center gap-2 px-6 py-3 min-h-[44px] border border-border rounded-md font-mono text-sm font-medium whitespace-nowrap hover:bg-secondary hover:border-foreground active:scale-[0.96] transition-[scale,background-color,border-color,color] duration-150 ease-out w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground';

export function ContactSection() {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(cv.email);
      toast('Email copied', { description: cv.email });
    } catch {
      toast.error("Couldn't copy", {
        description: 'Use the Email me link instead.',
      });
    }
  };

  return (
    <section id="contact" className="relative z-20 bg-background border-t border-border">
      <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <header className="mb-12">
          <p className="font-mono text-xs tracking-[0.3em] text-accent mb-3">CONTACT</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-bold text-foreground text-balance">
            Let's build something.
          </h2>
        </header>

        <p className="text-muted-foreground mb-8 max-w-lg leading-relaxed text-pretty">
          {cv.availability}
        </p>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
          <Button render={<a href={`mailto:${cv.email}`} />} className={primaryButton}>
            <Mail size={16} />
            Email me
          </Button>

          <Button onClick={copyEmail} className={secondaryButton}>
            <Copy size={16} />
            Copy email
          </Button>

          {profileLinks.map((link) => (
            <Button
              key={link.href}
              render={
                <a
                  href={link.kind === 'profill' ? campaignUrl(link.href, 'contact', 'profill') : link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              className={secondaryButton}
            >
              {link.kind === 'github' || link.kind === 'linkedin' ? (
                <BrandIcon name={link.kind} />
              ) : (
                <Link2 size={16} />
              )}
              {link.kind === 'profill' ? 'Profill' : link.label}
            </Button>
          ))}
        </div>

        <ToastRegion className="fixed inset-x-4 bottom-4 z-50 flex flex-col gap-2 sm:left-auto sm:right-6 sm:w-96">
          {() => (
            <Toast className="rounded-lg border border-border bg-background/95 p-4 backdrop-blur-md">
              <ToastTitle className="font-mono text-sm font-bold text-foreground" />
              <ToastDescription className="mt-1 text-xs text-muted-foreground" />
            </Toast>
          )}
        </ToastRegion>
      </div>
    </section>
  );
}
