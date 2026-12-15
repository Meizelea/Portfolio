import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectMockupKind } from '../data/portfolio';

const COMPETS_SLIDES = [
  { src: '/images/compets-home.jpg', label: 'Home', url: 'compets/index.html' },
  { src: '/images/compets-about.jpg', label: 'About', url: 'compets/about.html' },
  { src: '/images/compets-breed.jpg', label: 'Listings', url: 'compets/breed.php' },
  { src: '/images/compets-chat.jpg', label: 'Chat', url: 'compets/message.php' },
  { src: '/images/compets-admin.jpg', label: 'Admin', url: 'compets/admin_dashboard.php' },
];

function CompetsGalleryMockup({
  BrowserWrapper,
}: {
  BrowserWrapper: React.ComponentType<{ url: string; children: React.ReactNode }>;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const current = COMPETS_SLIDES[slideIdx];

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((i) => (i - 1 + COMPETS_SLIDES.length) % COMPETS_SLIDES.length);
  };

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((i) => (i + 1) % COMPETS_SLIDES.length);
  };

  return (
    <BrowserWrapper url={current.url}>
      <div className="relative bg-[#0f1014]">
        <img
          src={current.src}
          alt={`ComPets ${current.label} view`}
          className="aspect-[16/9] w-full object-cover object-top"
        />

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous ComPets screenshot"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/65 p-1.5 text-white backdrop-blur-md transition-colors hover:bg-black/90"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next ComPets screenshot"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/65 p-1.5 text-white backdrop-blur-md transition-colors hover:bg-black/90"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        {/* Bottom Screenshot Switcher Tabs */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex flex-wrap items-center justify-center gap-1.5 border-t border-white/10 bg-[#16171a] px-3 py-2"
        >
          {COMPETS_SLIDES.map((slide, idx) => (
            <button
              key={slide.label}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSlideIdx(idx);
              }}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors ${
                idx === slideIdx
                  ? 'bg-white text-[#101010]'
                  : 'bg-white/[0.06] text-neutral-400 hover:text-white'
              }`}
            >
              {slide.label}
            </button>
          ))}
        </div>
      </div>
    </BrowserWrapper>
  );
}

function BrowserFrame({
  url,
  children,
}: {
  url: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[760px] overflow-hidden rounded-xl border border-white/12 bg-[#16171a] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85)]">
      <div className="flex items-center gap-3 border-b border-white/10 bg-[#1e1f23] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex-1 max-w-xs rounded-md bg-black/35 px-3 py-1 text-center font-mono text-[10px] text-[#8e8e93]">
          {url}
        </div>
        <div className="w-10" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}

export function ProjectMockup({ kind }: { kind: ProjectMockupKind }) {
  if (kind === 'aksyon') {
    return (
      <BrowserFrame url="aksyon-dispatch.local/admin">
        <div className="grid gap-3 bg-[#111318] p-4 text-xs sm:grid-cols-12">
          {/* Left incident stream */}
          <div className="space-y-2.5 rounded-lg border border-white/8 bg-[#171a21] p-3 sm:col-span-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-rose-400">
                ● Live Dispatch
              </span>
              <span className="font-mono text-[10px] text-neutral-500">Django API</span>
            </div>
            {[
              { id: 'INC-104', area: 'Pandacaqui, Mexico', status: 'En Route', tone: 'text-amber-300' },
              { id: 'INC-103', area: 'Sto. Rosario, Angeles', status: 'Assigned', tone: 'text-sky-300' },
              { id: 'INC-102', area: 'Balibago Sector 2', status: 'Resolved', tone: 'text-emerald-300' },
            ].map((item) => (
              <div
                key={item.id}
                className="rounded-md border border-white/6 bg-[#111318] px-2.5 py-2"
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-neutral-300">{item.id}</span>
                  <span className={item.tone}>{item.status}</span>
                </div>
                <p className="mt-1 text-[11px] text-neutral-400">{item.area}</p>
              </div>
            ))}
          </div>

          {/* Right metrics & telemetry */}
          <div className="space-y-3 sm:col-span-8">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-lg border border-white/8 bg-[#171a21] p-3">
                <p className="text-[10px] text-neutral-500">Active Units</p>
                <p className="mt-1 text-lg font-semibold text-white">14</p>
              </div>
              <div className="rounded-lg border border-white/8 bg-[#171a21] p-3">
                <p className="text-[10px] text-neutral-500">Avg Response</p>
                <p className="mt-1 text-lg font-semibold text-emerald-400">4.2m</p>
              </div>
              <div className="rounded-lg border border-white/8 bg-[#171a21] p-3">
                <p className="text-[10px] text-neutral-500">Role Access</p>
                <p className="mt-1 text-lg font-semibold text-sky-300">RBAC</p>
              </div>
            </div>

            <div className="rounded-lg border border-white/8 bg-[#171a21] p-3.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-medium text-neutral-200">
                  Response Volume (24h)
                </span>
                <span className="rounded bg-white/8 px-2 py-0.5 font-mono text-[10px] text-neutral-300">
                  React + Django
                </span>
              </div>
              <div className="flex h-20 items-end gap-1.5 pt-2">
                {[38, 52, 44, 70, 62, 88, 74, 58, 82, 92, 66, 48].map((h, idx) => (
                  <div
                    key={idx}
                    style={{ height: `${h}%` }}
                    className="flex-1 rounded-t bg-gradient-to-t from-sky-500/30 to-sky-400/75"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </BrowserFrame>
    );
  }

  if (kind === 'compets') {
    return <CompetsGalleryMockup BrowserWrapper={BrowserFrame} />;
  }

  if (kind === 'rpg') {
    return (
      <BrowserFrame url="gcc rpg_engine.c -o rpg && ./rpg">
        <div className="bg-[#0d0e11] p-5 font-mono text-[11px] leading-relaxed text-neutral-300">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-neutral-500">
            <span>TURN 04 // STRUCT PLAYER *HERO</span>
            <span className="text-emerald-400">HP 84/100 · POTIONS x2</span>
          </div>
          <div className="space-y-1.5">
            <p className="text-neutral-400">&gt; Enemy [Iron Golem] prepares Heavy Strike (AI state: AGGRO)</p>
            <p className="text-amber-300">&gt; Hero uses Slash() -&gt; 28 DMG dealt via pointer *target!</p>
            <p className="text-emerald-300">&gt; Loot added to inventory-&gt;slots[2]: [Steel Shard]</p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px]">
            <div className="rounded border border-white/15 bg-white/8 py-1.5 text-white">[1] Attack</div>
            <div className="rounded border border-white/10 bg-white/[0.03] py-1.5 text-neutral-400">[2] Inventory</div>
            <div className="rounded border border-white/10 bg-white/[0.03] py-1.5 text-neutral-400">[3] Guard</div>
          </div>
        </div>
      </BrowserFrame>
    );
  }

  if (kind === 'ecommerce') {
    return (
      <BrowserFrame url="storefront.prototype.local/shop">
        <div className="grid gap-3 bg-[#141518] p-4 text-xs sm:grid-cols-12">
          <div className="space-y-3 sm:col-span-8">
            <div className="flex items-center justify-between">
              <span className="font-medium text-white">Catalog</span>
              <div className="flex gap-1.5 text-[10px]">
                <span className="rounded bg-white text-black px-2 py-0.5 font-medium">All</span>
                <span className="rounded bg-white/8 text-neutral-400 px-2 py-0.5">Tech</span>
                <span className="rounded bg-white/8 text-neutral-400 px-2 py-0.5">Apparel</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { title: 'Mechanical Keycap Set', price: '₱1,450' },
                { title: 'Minimal Desk Mat', price: '₱790' },
              ].map((item) => (
                <div key={item.title} className="rounded-lg border border-white/8 bg-[#1b1c20] p-3">
                  <div className="h-14 rounded bg-white/[0.05]" />
                  <p className="mt-2 font-medium text-white">{item.title}</p>
                  <div className="mt-1 flex items-center justify-between text-[11px]">
                    <span className="text-neutral-400">{item.price}</span>
                    <span className="text-sky-300">+ Cart</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-white/8 bg-[#1b1c20] p-3 sm:col-span-4">
            <div>
              <p className="font-medium text-white">Virtual Cart (2)</p>
              <div className="mt-2.5 space-y-1.5 text-[11px] text-neutral-400">
                <div className="flex justify-between">
                  <span>Keycap Set</span>
                  <span>₱1,450</span>
                </div>
                <div className="flex justify-between">
                  <span>Desk Mat</span>
                  <span>₱790</span>
                </div>
              </div>
            </div>
            <div className="mt-4 border-t border-white/10 pt-2.5">
              <div className="flex justify-between text-xs font-medium text-white">
                <span>Total</span>
                <span>₱2,240</span>
              </div>
              <div className="mt-2 rounded bg-white py-1.5 text-center text-[11px] font-medium text-black">
                Checkout
              </div>
            </div>
          </div>
        </div>
      </BrowserFrame>
    );
  }

  // Mobile Food Ordering UI
  return (
    <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-[28px] border border-white/15 bg-[#151619] p-3 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.9)]">
      <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-white/15" aria-hidden="true" />
      <div className="space-y-3 rounded-2xl bg-[#101114] p-3.5 text-xs">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] text-neutral-500">Deliver to Pampanga</p>
            <p className="font-semibold text-white">Order Menu</p>
          </div>
          <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] text-amber-300">
            Validated
          </span>
        </div>

        <div className="space-y-2">
          {[
            { name: 'Sisig Rice Bowl', note: 'Extra egg · Spicy', price: '₱135' },
            { name: 'Iced Caramel Brew', note: 'Large · 50% sugar', price: '₱95' },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-xl border border-white/8 bg-[#18191e] p-2.5"
            >
              <div>
                <p className="font-medium text-white">{item.name}</p>
                <p className="text-[10px] text-neutral-400">{item.note}</p>
              </div>
              <span className="font-mono text-[11px] text-neutral-200">{item.price}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-white py-2 text-center text-[11px] font-semibold text-black">
          Place Order · ₱230
        </div>
      </div>
    </div>
  );
}
