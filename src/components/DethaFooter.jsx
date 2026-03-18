import { Shield, ExternalLink } from 'lucide-react';

export default function DethaFooter() {
  return (
    <footer className="mt-24 border-t border-border/30 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-red-600/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-red-500" />
              <span className="font-oswald font-bold text-lg tracking-wider">
                THEORY<span className="text-red-500">CRAFT</span>
              </span>
            </div>
            <p className="font-mono-tech text-xs text-muted-foreground leading-relaxed mb-4">
              The internet's most unhinged conspiracy generator. Turn any topic into a classified intelligence brief in under 10 seconds.
            </p>
            <span className="font-mono-tech text-xs text-red-500/50 border border-red-500/20 px-2 py-1 rounded uppercase tracking-widest">
              🔴 ALWAYS ONLINE
            </span>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-oswald font-bold text-sm text-muted-foreground uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2 font-mono-tech text-xs text-muted-foreground">
              {['Generate a Theory', 'Trending Theories', 'History', 'Share a Brief'].map(link => (
                <li key={link}>
                  <span className="hover:text-red-400 cursor-pointer transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-red-600/50 group-hover:bg-red-500 transition-colors" />
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Detha branding */}
          <div>
            <h4 className="font-oswald font-bold text-sm text-muted-foreground uppercase tracking-wider mb-4">About</h4>
            <p className="font-mono-tech text-xs text-muted-foreground leading-relaxed mb-3">
              Theory Craft is a product by{' '}
              <a
                href="https://detha.pages.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-400 hover:text-red-300 underline underline-offset-2 font-bold transition-colors hover:drop-shadow-[0_0_8px_rgba(220,38,38,0.8)]"
              >
                Detha
              </a>
              {' '}— building fast, viral, zero-friction tools for the internet.
            </p>
            <p className="font-mono-tech text-xs text-muted-foreground/60">
              All theories are 100% fabricated absurdist fiction. For entertainment only.
            </p>
            <a
              href="https://detha.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-3 font-mono-tech text-xs text-red-500/70 hover:text-red-400 border border-red-500/20 hover:border-red-500/50 px-3 py-1.5 rounded-lg transition-all hover:bg-red-600/10 group"
            >
              <ExternalLink className="w-3 h-3 group-hover:scale-110 transition-transform" />
              Visit Detha
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono-tech text-xs text-muted-foreground/40 text-center sm:text-left">
            © 2026{' '}
            <a
              href="https://detha.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-500/60 hover:text-red-400 transition-colors font-bold"
            >
              Detha
            </a>
            . Theory Craft — All rights reserved.
          </p>
          <p className="font-mono-tech text-xs text-muted-foreground/30">
            Made with 🔥 — No conspiracies were harmed in the making of this site.
          </p>
        </div>
      </div>
    </footer>
  );
}