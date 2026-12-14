import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Check, Copy, Mail, MessageCircle} from 'lucide-react';
import {CONTACT_CHANNELS} from '../data/portfolioData';

const PROJECT_TOPICS = [
  'Choufli Cité · Site web & Automatisation IA',
  'Boutique e-commerce · tap.tn',
  'Collaboration ou opportunité',
] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState<string>(PROJECT_TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_CHANNELS.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = CONTACT_CHANNELS.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2200);
    }
  };

  const formattedBody = [
    senderName.trim() ? `Bonjour Youssef, je suis ${senderName.trim()}.` : 'Bonjour Youssef,',
    `Sujet : ${topic}`,
    message.trim() ? `\n${message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:${CONTACT_CHANNELS.email}?subject=${encodeURIComponent(
    `[Contact Portfolio] ${topic}`,
  )}&body=${encodeURIComponent(formattedBody)}`;

  const whatsappHref = `${CONTACT_CHANNELS.whatsappUrl}?text=${encodeURIComponent(formattedBody)}`;

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-neutral-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-neutral-500">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl text-balance">
              Parlons de votre projet.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Un site pour votre entreprise, une automatisation IA, une boutique sur tap.tn ou une
              collaboration : écrivez-moi directement.
            </p>

            <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs text-neutral-500">Email direct</p>
                  <a
                    href={`mailto:${CONTACT_CHANNELS.email}`}
                    className="mt-0.5 block truncate text-sm font-semibold text-[#111111] transition-colors hover:text-neutral-600"
                  >
                    {CONTACT_CHANNELS.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-2 text-xs font-medium text-neutral-700 whitespace-nowrap shrink-0 transition-colors hover:border-neutral-400 hover:text-[#111111]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      <span>Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copier</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={CONTACT_CHANNELS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-neutral-600"
              >
                <div>
                  <p className="text-xs text-neutral-500">WhatsApp</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#111111]">
                    {CONTACT_CHANNELS.whatsappDisplay}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400" />
              </a>

              <a
                href={CONTACT_CHANNELS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-neutral-600"
              >
                <div>
                  <p className="text-xs text-neutral-500">Réseau professionnel</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#111111]">LinkedIn</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold tracking-tight text-[#111111]">
              Préparer un message rapide
            </h3>
            <p className="mt-1 text-sm text-neutral-600">
              Sélectionnez votre besoin et envoyez-le en un clic par WhatsApp ou par email.
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold text-neutral-600">Objet de l’échange</p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {PROJECT_TOPICS.map((item, idx) => {
                  const selected = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors duration-150 ${
                        idx === 0 ? 'sm:col-span-2' : ''
                      } ${
                        selected
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-neutral-600">
                  Votre nom ou entreprise
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Ex. Amine · Société Atlas"
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-neutral-400 focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-neutral-600"
                >
                  Détails de votre projet
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez brièvement votre besoin, vos délais ou votre idée..."
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-neutral-400 focus:border-[#111111] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Envoyer via WhatsApp</span>
              </a>

              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#111111] whitespace-nowrap shrink-0 transition-colors hover:border-[#111111]"
              >
                <Mail className="h-4 w-4" />
                <span>Ouvrir dans mon email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
