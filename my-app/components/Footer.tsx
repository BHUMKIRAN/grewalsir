import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";


const footerImages = [
  { src: "/galllery1.jpeg", alt: "Harry at a local campaign event" },
  { src: "/gallery3.jpeg", alt: "Harry meeting a community member" },
  { src: "/gallery4.jpeg", alt: "Harry with a local supporter" },
  { src: "/gallery5.jpeg", alt: "Harry speaking with residents" },
  { src: "/gallery6.jpeg", alt: "Harry at a campaign event" },
  { src: "/blog.jpeg", alt: "Residents gathered at a campaign event" },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#d4b20b] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,rgb(255_220_45_/_0.65),transparent_58%),repeating-conic-gradient(from_8deg_at_50%_48%,rgb(255_255_255_/_0.055)_0deg_8deg,transparent_8deg_18deg)]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-9 px-5 pt-12 pb-10 sm:px-8 md:grid-cols-[0.9fr_1fr_1fr] md:items-center md:gap-10 md:py-14 lg:px-10">
        <div>
          <p className="font-serif text-xl font-bold">Harry Grewal</p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/90">
            Candidate for Wolverhampton City Council. Listening locally and working for our
            community.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex rounded-full border border-white/80 px-4 py-2 text-sm font-semibold transition-colors hover:bg-white hover:text-[#786500]"
          >
            Back to home
          </Link>
        </div>

        <div className="md:text-center">
          <h2 className="font-serif text-lg font-bold">Get in touch</h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/90">
            Have a local issue to raise? Contact the Wolverhampton Green Party and share what
            matters in your neighbourhood.
          </p>
          <a
            href="mailto:hardev655@gmail.com"
            className="mt-4 inline-flex items-center gap-2 font-semibold underline decoration-white/70 underline-offset-4 hover:decoration-white"
          >
            <Mail size={17} strokeWidth={1.8} aria-hidden="true" />
            hardev655@gmail.com
          </a>
          <a
            href="https://wolverhampton.greenparty.org.uk/contact/"
            target="_blank"
            rel="noreferrer"
            className="mt-2 block text-sm underline underline-offset-4 hover:text-white/80"
          >
            <span className="inline-flex items-center gap-1.5">
              Send a message online <ExternalLink size={13} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </a>
        </div>

        <div>
          <h2 className="mb-3 font-serif text-lg font-bold">Social media</h2>
          <p className="mb-3 text-sm text-white/90">Wolverhampton campaign and Green Party channels:</p>
          <div className="flex items-center gap-3">
            <a
              href="https://www.facebook.com/wolverhamptongreenparty/"
              target="_blank"
              rel="noreferrer"
              aria-label="Wolverhampton Green Party on Facebook"
              title="Facebook"
              className="grid size-10 place-items-center rounded-full border border-white/75 transition-colors hover:bg-white hover:text-[#786500]"
            >
              <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                <path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.4H7.2v3.2H10V21h3.4Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/thegreenparty/"
              target="_blank"
              rel="noreferrer"
              aria-label="Green Party of England and Wales on Instagram"
              title="Instagram"
              className="grid size-10 place-items-center rounded-full border border-white/75 transition-colors hover:bg-white hover:text-[#786500]"
            >
              <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
                <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.8" cy="6.5" r="1" className="fill-current stroke-none" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@thegreenparty"
              target="_blank"
              rel="noreferrer"
              aria-label="Green Party of England and Wales on TikTok"
              title="TikTok"
              className="grid size-10 place-items-center rounded-full border border-white/75 transition-colors hover:bg-white hover:text-[#786500]"
            >
              <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                <path d="M19.3 8.2a7.1 7.1 0 0 1-4.2-1.4v7.1a5.8 5.8 0 1 1-5-5.7v3.6a2.4 2.4 0 1 0 1.5 2.2V2.5h3.5c.2 2.2 1.7 4 4.2 4.5v1.2Z" />
              </svg>
            </a>
          </div>
          <h3 className="mt-5 mb-3 font-serif text-base font-bold">Campaign moments</h3>
          <div className="grid max-w-[270px] grid-cols-3 gap-1.5">
            {footerImages.map((image) => (
              <Link
                key={image.src}
                href="/#gallery-heading"
                aria-label="View the campaign gallery"
                className="relative aspect-square overflow-hidden border border-white/50 bg-white/20"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="90px"
                  className="object-cover transition-transform duration-300 hover:scale-110"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/25">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-xs text-white/90 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>© 2026 Harry Grewal. All rights reserved.</p>
          <p>Working for a fairer, greener Wolverhampton.</p>
        </div>
      </div>
    </footer>
  );
}
