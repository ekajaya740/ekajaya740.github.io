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

const email = 'contact@workofekajaya.com';

const primaryButton =
  'inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-foreground text-background rounded-md font-mono text-sm font-medium whitespace-nowrap active:scale-[0.96] transition-transform w-fit';
const secondaryButton =
  'inline-flex items-center gap-2 px-6 py-3 min-h-[44px] border border-border rounded-md font-mono text-sm font-medium whitespace-nowrap hover:bg-secondary hover:border-foreground active:scale-[0.96] transition-colors w-fit';

export function ContactSection() {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast('Email copied', { description: email });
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
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Based in Bali, Indonesia — available worldwide.
        </p>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
          <Button render={<a href={`mailto:${email}`} />} className={primaryButton}>
            <Mail size={16} />
            Email me
          </Button>

          <Button onClick={copyEmail} className={secondaryButton}>
            <Copy size={16} />
            Copy email
          </Button>

          <Button
            render={
              <a
                href="https://github.com/ekajaya740"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className={secondaryButton}
          >
            <BrandIcon name="github" />
            GitHub
          </Button>

          <Button
            render={
              <a
                href="https://profill.link/ekajaya740"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className={secondaryButton}
          >
            <Link2 size={16} />
            Profill
          </Button>

          <Button
            render={
              <a
                href="https://www.linkedin.com/in/ekajaya740"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className={secondaryButton}
          >
            <BrandIcon name="linkedin" />
            LinkedIn
          </Button>
        </div>

        <ToastRegion className="fixed inset-x-4 bottom-4 z-50 flex flex-col gap-2 sm:left-auto sm:right-6 sm:w-96">
          {() => (
            <Toast className="rounded-lg border border-border bg-card p-4 shadow-lg">
              <ToastTitle className="font-mono text-sm font-bold text-foreground" />
              <ToastDescription className="mt-1 text-xs text-muted-foreground" />
            </Toast>
          )}
        </ToastRegion>
      </div>
    </section>
  );
}
