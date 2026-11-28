import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { SITE_CONFIG } from '../data/siteConfig';

export function PrivacyPage() {
  usePageMeta({
    title: 'Privacy Policy — Carrot Bakes & Boba',
    description:
      'Privacy notice for the Carrot Bakes & Boba website, including browser theme storage, demonstration forms, external social links, and Google Maps Platform services.',
  });

  return (
    <div className="bg-[var(--bg-canvas)] min-h-[75vh]">
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium tracking-wide text-[var(--accent)]">
            Legal &amp; Transparency
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Applies to the {SITE_CONFIG.brandName} demonstration website.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
          <div className="space-y-2.5">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              1. Demonstration Status &amp; Forms
            </h2>
            <p>
              This website is presented as a design and functional demonstration for {SITE_CONFIG.brandName}. Forms on the Contact Us and Cakes &amp; Baked Goods pages validate entries locally inside your browser only. No personal data, inquiry messages, or payment credentials are transmitted to a remote database or third-party email service in demonstration mode.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              2. Browser Storage (Light &amp; Dark Theme)
            </h2>
            <p>
              To remember your preferred visual appearance across page refreshes, this site stores a single preference value (<code className="text-xs px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] text-[var(--text-primary)]">cbb-theme</code>) in your browser&apos;s local storage. No advertising cookies or cross-site tracking scripts are used.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              3. Google Maps Platform Integration
            </h2>
            <p>
              Our Visit Us, Contact Us, and Home pages integrate Google Maps Platform features to display our shop location, verified listing details, and directions. By using these map features, you are bound by the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[var(--accent)] hover:text-[var(--accent-hover)]"
              >
                Google Maps/Google Earth Additional Terms of Service
              </a>{' '}
              and the{' '}
              <a
                href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[var(--accent)] hover:text-[var(--accent-hover)]"
              >
                Google Privacy Policy
              </a>
              .
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              4. External Links
            </h2>
            <p>
              This website links to external services including Instagram, Facebook, and Google Maps. Those platforms operate independently under their own privacy policies and terms.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              5. Questions
            </h2>
            <p>
              If you have questions about {SITE_CONFIG.brandName} or wish to reach the business directly, please visit our{' '}
              <Link to="/contact" className="underline text-[var(--accent)] hover:text-[var(--accent-hover)]">
                Contact Us
              </Link>{' '}
              page or call{' '}
              <a href={SITE_CONFIG.contact.phoneHref} className="underline text-[var(--accent)]">
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
