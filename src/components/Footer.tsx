export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 12L8 4L13 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="8" cy="9" r="1.5" fill="white" />
                </svg>
              </div>
              <span className="font-semibold text-white tracking-tight">
                Movement<span className="text-blue-400 font-bold">OS</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
              The complete operating system for modern political movements. Built for leaders, trusted by thousands.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-8 text-sm">
            <div className="flex flex-col gap-2">
              <div className="text-white font-medium text-xs uppercase tracking-wider mb-1">Platform</div>
              {["Movement App", "Command Center", "Analytics", "Approvals"].map((l) => (
                <a key={l} href="#" className="hover:text-white transition-colors text-xs">{l}</a>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <div className="text-white font-medium text-xs uppercase tracking-wider mb-1">Company</div>
              {["About", "Contact", "Privacy Policy", "Terms"].map((l) => (
                <a key={l} href="#" className="hover:text-white transition-colors text-xs">{l}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">© 2025 Movement App. All rights reserved.</p>
          <p className="text-xs text-slate-600">Powered by Zoho Infrastructure · Built for India</p>
        </div>
      </div>
    </footer>
  );
}
