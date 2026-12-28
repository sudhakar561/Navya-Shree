import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from 'react-icons/fa'
import { SiVercel } from 'react-icons/si'

const linkStyle =
  'w-fit text-sm text-[#d3bfc0] transition-colors duration-200 hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e9a6a4]'

const socialLinks = [
  { label: 'Facebook page', Icon: FaFacebookF },
  { label: 'Instagram', Icon: FaInstagram },
  { label: 'GitHub account', Icon: FaGithub },
  { label: 'Vercel', Icon: SiVercel },
  { label: 'LinkedIn', Icon: FaLinkedinIn },
]

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#241619] text-white">
      <div className="h-1 w-full bg-gradient-to-r from-[#bf353e] via-[#f0b5ad] to-[#bf353e]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#bf353e]/10 blur-3xl"
      />

      <div className="mx-auto max-w-screen-xl px-5 sm:px-8">
        <div className="grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20">
          <div className="max-w-xl">
            <a
              href="./"
              className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e9a6a4]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]">
                <img
                  src="/images/pen-logo.png"
                  className="h-8 w-8 object-contain"
                  alt="Navya Logo"
                />
              </span>
              <span className="font-heading text-2xl font-bold tracking-tight">
                Navya<span className="text-[#e9a6a4]">.</span>
              </span>
            </a>

            <p className="mt-8 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e9a6a4]">
              <span className="h-px w-7 bg-[#e9a6a4]/70" />
              Author · Poet · Storyteller
            </p>
            <h2 className="mt-4 font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Stories for the heart,
              <br />
              <span className="font-medium italic text-[#e9a6a4]">
                words for the soul.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#bba7a8]">
              A world of heartfelt stories, thoughtful poetry, and the little
              moments that stay with us.
            </p>

            <div className="mt-8">
              <p className="mb-3 text-xs font-medium text-[#bba7a8]">
                Find Navya around the web
              </p>
              <nav aria-label="Social media" className="flex flex-wrap gap-2">
                {socialLinks.map(({ label, Icon }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    title={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#d3bfc0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#e9a6a4]/60 hover:bg-[#bf353e]/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9a6a4]"
                  >
                    <Icon aria-hidden="true" size={15} />
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <div className="relative mx-auto flex min-h-72 w-full max-w-md items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-5 rotate-3 rounded-[2rem] border border-[#e9a6a4]/15 bg-[#e9a6a4]/[0.04]"
            />
            <div className="relative w-full max-w-sm -rotate-2 rounded-[1.75rem] border border-[#fff8f0]/70 bg-[#f2e5dc] p-7 text-[#382327] shadow-[0_24px_70px_rgba(0,0,0,0.28)] transition-transform duration-500 hover:rotate-0 sm:p-9">
              <div className="flex items-center justify-between border-b border-[#382327]/15 pb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#91545a]">
                  The writer&apos;s note
                </span>
                <span className="font-heading text-lg italic text-[#bf353e]">
                  No. 01
                </span>
              </div>
              <div className="py-8">
                <span aria-hidden="true" className="font-heading text-5xl leading-none text-[#bf353e]/65">
                  “
                </span>
                <p className="mt-1 font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Every page
                  <br />
                  holds a feeling.
                </p>
              </div>
              <div className="flex items-end justify-between border-t border-[#382327]/15 pt-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#806b6c]">
                  Stories · Poetry · Wonder
                </span>
                <span aria-hidden="true" className="text-2xl text-[#bf353e]">✳</span>
              </div>
            </div>
            <span
              aria-hidden="true"
              className="absolute -right-1 top-4 font-heading text-5xl text-[#e9a6a4]/70"
            >
              ✦
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-9 border-t border-white/10 py-9 sm:grid-cols-3 sm:gap-8">
          <nav aria-label="Resources">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.17em] text-[#e9a6a4]">
              Resources
            </h3>
            <ul className="flex flex-col gap-3.5">
              <li><a href="#" className={linkStyle}>React.Js</a></li>
              <li><a href="#" className={linkStyle}>Tailwind CSS</a></li>
              <li>
                <a href="https://sudhakarnayak.com/" className={linkStyle}>
                  Sudhakar
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Follow us">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.17em] text-[#e9a6a4]">
              Follow us
            </h3>
            <ul className="flex flex-col gap-3.5">
              <li>
                <a href="https://github.com/sudhakar561/" className={linkStyle}>
                  Github
                </a>
              </li>
              <li>
                <a href="https://vercel.com/sudha21" className={linkStyle}>
                  Vercel
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/sudhakar-nayak-438223249/"
                  className={linkStyle}
                >
                  Linkedin
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal" className="col-span-2 sm:col-span-1">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.17em] text-[#e9a6a4]">
              Legal
            </h3>
            <ul className="flex flex-col gap-3.5">
              <li><a href="#" className={linkStyle}>Privacy Policy</a></li>
              <li>
                <a href="#" className={linkStyle}>
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="relative overflow-hidden border-t border-white/10 pt-5">
          <p className="relative z-10 text-xs text-[#b19a9c]">
            © 2027{' '}
            <a
              href="./"
              className="font-semibold text-[#f0e2e1] transition-colors hover:text-white"
            >
              Navya™
            </a>
            . All Rights Reserved.
          </p>
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap text-center font-heading text-[18vw] font-bold leading-[0.78] tracking-[-0.09em] text-white/[0.035]"
          >
            NAVYA
          </p>
        </div>
      </div>

      <a
        href="https://wa.me/919114603905"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Navya on WhatsApp"
        className="group fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-[#25D366] text-[#123821] shadow-[0_8px_30px_rgba(37,211,102,0.35)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#20c35b] hover:shadow-[0_12px_34px_rgba(37,211,102,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] motion-reduce:transition-none sm:bottom-7 sm:right-7"
      >
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-white/30 motion-safe:animate-ping motion-reduce:animate-none"
          />
          <FaWhatsapp aria-hidden="true" className="relative" size={23} />
        </span>
      </a>
    </footer>
  )
}
