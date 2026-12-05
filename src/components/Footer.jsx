import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Logo from "@/components/Logo";
import { SOCIALS } from "@/lib/constants";

const icon = "rounded-xl border border-white/20 p-2.5 text-white/80 transition hover:bg-white/10 hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-[#0d2a20] text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row">
        <div className="text-center md:text-left">
          <Logo light />
          <p className="mt-3 max-w-sm text-sm text-white/70">Raise money for ideas that matter. Back campaigns you believe in.</p>
        </div>
        <div className="flex items-center gap-3">
          <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className={icon} aria-label="GitHub"><FaGithub size={16} /></a>
          <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className={icon} aria-label="LinkedIn"><FaLinkedinIn size={16} /></a>
          <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" className={icon} aria-label="Facebook"><FaFacebookF size={16} /></a>
          <a href={SOCIALS.x} target="_blank" rel="noopener noreferrer" className={icon} aria-label="X"><FaXTwitter size={16} /></a>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} FundNest. All rights reserved.
      </div>
    </footer>
  );
}
