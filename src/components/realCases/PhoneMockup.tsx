import type { ReactNode } from 'react';

export default function PhoneMockup({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[360px]">
      <div className="rounded-[2.2rem] p-[10px] bg-slate-900 border border-cyan-400/25 shadow-[0_0_60px_rgba(0,217,255,0.12)]">
        <div className="relative overflow-hidden rounded-[1.8rem] border border-cyan-300/15 bg-[#0A0E1E] min-h-[620px]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 rounded-b-2xl bg-black/40 border-x border-b border-cyan-300/15" />
          <div className="pt-8 px-4 pb-4 h-full">{children}</div>
        </div>
      </div>
    </div>
  );
}
