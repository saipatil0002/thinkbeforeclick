import { useMemo, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CircleAlert } from 'lucide-react';

export default function InstagramLoginUI({
  domain,
  onCredentialSubmit,
}: {
  domain?: string;
  onCredentialSubmit?: () => void;
}) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const canSubmit = useMemo(() => identifier.trim().length > 0 && password.trim().length > 0, [identifier, password]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit || isSubmitting || isSubmitted) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.setTimeout(() => {
        onCredentialSubmit?.();
      }, 1200);
    }, 900);
  };

  const stolenIdPreview = identifier.trim() ? identifier.trim() : 'your_username';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen rounded-none border-0 bg-[#fafafa] overflow-hidden"
    >
      <div className="px-3 py-2 border-b border-slate-300 bg-white flex items-center gap-2">
        <span className="text-[10px] text-slate-500">https://{domain || 'instagram-security-check.com'}/accounts/login</span>
      </div>

      <div className="min-h-[640px] px-4 py-8 md:py-10 bg-[#fafafa]">
        <div className="max-w-[350px] mx-auto">
          <div className="border border-[#dbdbdb] bg-white px-10 pt-7 pb-5">
            <h4
              className="text-center text-[44px] leading-none text-[#262626] mb-7"
              style={{ fontFamily: 'cursive' }}
            >
              Instagram
            </h4>

            <form className="space-y-1.5" onSubmit={onSubmit}>
              <input
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
                placeholder="Phone number, username, or email"
                className="w-full h-9 rounded-[3px] bg-[#fafafa] border border-[#dbdbdb] px-2.5 text-xs text-[#262626] placeholder:text-[#8e8e8e]"
              />
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
                type="password"
                className="w-full h-9 rounded-[3px] bg-[#fafafa] border border-[#dbdbdb] px-2.5 text-xs text-[#262626] placeholder:text-[#8e8e8e]"
              />
              <button
                type="submit"
                disabled={!canSubmit || isSubmitting || isSubmitted}
                className="w-full h-8 rounded text-[13px] font-semibold text-white bg-[#4cb5f9] mt-2 disabled:opacity-60"
              >
                {isSubmitting ? 'Logging in...' : 'Log in'}
              </button>
            </form>

            <div className="my-3.5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#dbdbdb]" />
              <span className="text-[12px] font-semibold text-[#737373]">OR</span>
              <div className="h-px flex-1 bg-[#dbdbdb]" />
            </div>

            <p className="text-center text-[13px] font-semibold text-[#385185]">Log in with Facebook</p>
            <p className="text-center text-[12px] text-[#00376b] mt-3">Forgot password?</p>
          </div>

          <div className="border border-[#dbdbdb] bg-white mt-2.5 py-5 text-center">
            <p className="text-[14px] text-[#262626]">
              Don't have an account? <span className="text-[#0095f6] font-semibold">Sign Up</span>
            </p>
          </div>

          <div className="text-center mt-4">
            <p className="text-[14px] text-[#262626]">Get the app.</p>
            <div className="flex items-center justify-center gap-2.5 mt-3">
              <div className="h-10 w-[136px] rounded bg-black text-white text-[10px] grid place-items-center">GET IT ON Google Play</div>
              <div className="h-10 w-[136px] rounded bg-black text-white text-[10px] grid place-items-center">Get from Microsoft</div>
            </div>
          </div>

          {isSubmitted && (
            <div className="mt-5 rounded-lg border border-red-300 bg-red-50 p-3.5">
              <div className="flex items-start gap-2.5">
                <CircleAlert className="w-4 h-4 text-red-600 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-red-700">Simulation: Account Takeover Started</p>
                  <p className="text-xs text-red-700/90 mt-1">
                    Credentials for {stolenIdPreview} were captured. Attacker attempts password reset and sends scam DMs from your account.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-7 text-[11px] text-[#8e8e8e]">
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-2">
              <span>About</span>
              <span>Blog</span>
              <span>Jobs</span>
              <span>Help</span>
              <span>API</span>
              <span>Privacy</span>
              <span>Terms</span>
              <span>Locations</span>
              <span>Instagram Lite</span>
              <span>Meta Verified</span>
            </div>
            <p className="text-center mt-3">English · 2024 Instagram from Meta</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
