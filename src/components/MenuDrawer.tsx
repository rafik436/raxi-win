import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import {
  DEFAULT_PORTAL_LINKS,
  type PortalLinks,
  validatePortalUrl,
} from '../config/links';

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
  links: PortalLinks;
  onSaveLinks: (next: PortalLinks) => void;
  onResetLinks: () => void;
}

export function MenuDrawer({
  open,
  onClose,
  links,
  onSaveLinks,
  onResetLinks,
}: MenuDrawerProps) {
  const [regInput, setRegInput] = useState(links.registrationUrl);
  const [loginInput, setLoginInput] = useState(links.loginUrl);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [openPolicy, setOpenPolicy] = useState<'terms' | 'responsible' | null>(
    null
  );

  useEffect(() => {
    if (open) {
      setRegInput(links.registrationUrl);
      setLoginInput(links.loginUrl);
      setErrorMsg(null);
      setSavedNotice(false);
    }
  }, [open, links.registrationUrl, links.loginUrl]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const validReg = validatePortalUrl(regInput);
    const validLogin = validatePortalUrl(loginInput);

    if (!validReg || !validLogin) {
      setErrorMsg(
        'Please enter valid full URLs starting with https:// or http://'
      );
      setSavedNotice(false);
      return;
    }

    onSaveLinks({
      registrationUrl: validReg,
      loginUrl: validLogin,
    });
    setErrorMsg(null);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleReset = () => {
    onResetLinks();
    setRegInput(DEFAULT_PORTAL_LINKS.registrationUrl);
    setLoginInput(DEFAULT_PORTAL_LINKS.loginUrl);
    setErrorMsg(null);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 transition-opacity duration-200 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Backdrop scrim */}
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-black/72 backdrop-blur-sm"
      />

      {/* Drawer panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Platform menu"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[400px] flex-col border-l border-[#e7b54c]/25 bg-[#120405] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Subtle crimson top accent gradient inside drawer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44"
          style={{
            background:
              'radial-gradient(ellipse at 80% 0%, rgba(160, 26, 18, 0.34), transparent 70%)',
          }}
        />

        {/* Drawer header */}
        <div className="relative flex items-center justify-between border-b border-[#e7b54c]/18 px-6 py-5">
          <BrandMark compact />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e7b54c]/28 bg-[#1f0607] text-[#fcf7ee] transition-colors hover:border-[#e7b54c]/70 hover:text-[#fde9aa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b54c]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable drawer content */}
        <div className="relative flex-1 overflow-y-auto px-6 py-6">
          {/* Quick direct access */}
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.18em] text-[#e7b54c]">
              ACCOUNT ACCESS
            </p>
            <a
              href={links.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-btn gold-shimmer flex w-full items-center justify-between rounded-xl px-5 py-3.5 text-sm font-semibold tracking-[0.06em] text-[#160405] transition-transform duration-150 active:scale-[0.99]"
            >
              <span>REGISTER NOW</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={links.loginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-outline-btn flex w-full items-center justify-between rounded-xl px-5 py-3.5 text-sm font-semibold tracking-[0.06em] text-[#fcf7ee] transition-transform duration-150 active:scale-[0.99]"
            >
              <span>LOGIN NOW</span>
              <ArrowUpRight className="h-4 w-4 text-[#f0c45d]" />
            </a>
          </div>

          {/* Editable destination URLs */}
          <div className="mt-8 border-t border-[#e7b54c]/15 pt-7">
            <div className="mb-4 flex items-center justify-between gap-2">
              <p className="text-xs font-medium tracking-[0.18em] text-[#e7b54c]">
                EDIT PORTAL LINKS
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs text-[#cbb8a4] transition-colors hover:text-[#fde9aa]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label
                  htmlFor="reg-url-input"
                  className="mb-1.5 block text-xs font-medium text-[#e9dcc9]"
                >
                  Registration URL
                </label>
                <input
                  id="reg-url-input"
                  type="url"
                  value={regInput}
                  onChange={(e) => setRegInput(e.target.value)}
                  placeholder="https://raxi22.info/#/register?invitationCode=707102258344"
                  className="w-full rounded-lg border border-[#e7b54c]/25 bg-[#1b0506] px-3.5 py-2.5 text-sm text-[#fcf7ee] placeholder:text-[#8f7a6d] transition-colors focus:border-[#e7b54c] focus:outline-none focus:ring-1 focus:ring-[#e7b54c]/50"
                />
              </div>

              <div>
                <label
                  htmlFor="login-url-input"
                  className="mb-1.5 block text-xs font-medium text-[#e9dcc9]"
                >
                  Login URL
                </label>
                <input
                  id="login-url-input"
                  type="url"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="https://raxi22.info/#/register?invitationCode=707102258344"
                  className="w-full rounded-lg border border-[#e7b54c]/25 bg-[#1b0506] px-3.5 py-2.5 text-sm text-[#fcf7ee] placeholder:text-[#8f7a6d] transition-colors focus:border-[#e7b54c] focus:outline-none focus:ring-1 focus:ring-[#e7b54c]/50"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#e04a2e]/45 bg-[#3f0b09]/70 px-3 py-2 text-xs text-[#ffd2c6]"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#e7b54c]/45 bg-[#2a0808] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#fde9aa] transition-colors hover:border-[#e7b54c] hover:bg-[#3a0b0b]"
              >
                {savedNotice ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>LINKS SAVED</span>
                  </>
                ) : (
                  <span>SAVE URLS</span>
                )}
              </button>
              <p className="text-[11px] leading-relaxed text-[#a89486]">
                Links update immediately on this browser. For permanent global
                defaults, edit{' '}
                <code className="text-[#f0c45d]">src/config/links.ts</code>.
              </p>
            </form>
          </div>

          {/* Transparent disclosures */}
          <div className="mt-8 border-t border-[#e7b54c]/15 pt-7">
            <p className="mb-3 text-xs font-medium tracking-[0.18em] text-[#e7b54c]">
              DISCLOSURES &amp; POLICIES
            </p>

            <div className="divide-y divide-[#e7b54c]/14 border-y border-[#e7b54c]/14">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenPolicy(openPolicy === 'terms' ? null : 'terms')
                  }
                  className="flex w-full items-center justify-between py-3.5 text-left text-sm font-medium text-[#fcf7ee] transition-colors hover:text-[#fde9aa]"
                >
                  <span>Terms &amp; Disclosures</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#e7b54c] transition-transform duration-200 ${
                      openPolicy === 'terms' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openPolicy === 'terms' && (
                  <p className="pb-4 text-xs leading-relaxed text-[#c9b7a6]">
                    Access to RAXI WIN is strictly limited to eligible adults
                    aged 18 or older, subject to applicable laws and local
                    jurisdiction requirements. All external registration and
                    login actions open directly in a new tab with no hidden
                    redirects.
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenPolicy(
                      openPolicy === 'responsible' ? null : 'responsible'
                    )
                  }
                  className="flex w-full items-center justify-between py-3.5 text-left text-sm font-medium text-[#fcf7ee] transition-colors hover:text-[#fde9aa]"
                >
                  <span>Responsible Use</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#e7b54c] transition-transform duration-200 ${
                      openPolicy === 'responsible' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openPolicy === 'responsible' && (
                  <p className="pb-4 text-xs leading-relaxed text-[#c9b7a6]">
                    Please verify that online digital platform access is
                    permitted in your location before registering or signing in.
                    Always review the governing terms and use accounts
                    responsibly.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Drawer footer */}
        <div className="relative flex items-center gap-2 border-t border-[#e7b54c]/18 px-6 py-4 text-[11px] text-[#baa694]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#e7b54c]" />
          <span>18+ Eligible Adults Only · Transparent Terms</span>
        </div>
      </aside>
    </div>
  );
}
