'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  FINAL_EXAM_TEAMS,
  PRODUCT_DISCLAIMER,
  PRODUCT_IMAGE_HEIGHT,
  PRODUCT_IMAGE_WIDTH,
  type FinalExamPair,
  type FinalExamProduct,
  type FinalExamTeam,
} from '@/lib/final-exam-products';

interface ActiveDomain {
  team: FinalExamTeam;
  pair: FinalExamPair;
}

const TRANSITION_MS = 300;
const SHEET_TITLE_ID = 'final-exam-team-sheet-title';

function EmphasizedText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={index} className="font-bold text-indigo-700 dark:text-indigo-300">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}

function ProductBlock({ product }: { product: FinalExamProduct }) {
  return (
    <article className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
      <Image
        src={product.image}
        alt={`${product.name} advertisement`}
        width={PRODUCT_IMAGE_WIDTH}
        height={PRODUCT_IMAGE_HEIGHT}
        loading="eager"
        className="h-auto w-full rounded-lg border border-gray-200 dark:border-gray-800"
      />
      <div className="min-w-0">
        <h4 className="mt-0 mb-3 text-xl font-semibold text-gray-950 dark:text-gray-50">{product.name}</h4>
        <dl className="m-0 space-y-3">
          {product.fields.map(field => (
            <div key={field.label}>
              <dt className="text-sm font-semibold text-gray-950 dark:text-gray-100">{field.label}</dt>
              <dd className="mt-0.5 text-sm leading-6 text-gray-700 dark:text-gray-300">
                <EmphasizedText text={field.text} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 mb-0 text-sm leading-6 text-gray-500 italic dark:text-gray-400">{PRODUCT_DISCLAIMER}</p>
      </div>
    </article>
  );
}

export default function FinalExamTeamCards() {
  const [activeDomain, setActiveDomain] = useState<ActiveDomain | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function openSheet(team: FinalExamTeam, pair: FinalExamPair, trigger: HTMLButtonElement) {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    triggerRef.current = trigger;
    setActiveDomain({ team, pair });
    requestAnimationFrame(() => setIsOpen(true));
  }

  function closeSheet() {
    setIsOpen(false);
    closeTimeoutRef.current = setTimeout(() => setActiveDomain(null), TRANSITION_MS);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') closeSheet();
    }
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  return (
    <div className="not-prose my-6 space-y-8">
      {FINAL_EXAM_TEAMS.map(team => (
        <section key={team.id}>
          <h3 className="mt-0 mb-4 text-lg font-semibold text-gray-950 dark:text-gray-50">{team.label}</h3>
          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
            {team.pairs.map(pair => (
              <button
                key={pair.id}
                type="button"
                onClick={event => openSheet(team, pair, event.currentTarget)}
                className="group flex h-full min-h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-gray-800 dark:bg-black dark:hover:border-indigo-700 dark:hover:bg-indigo-950/20"
              >
                <span className="text-lg font-semibold text-gray-950 group-hover:text-indigo-700 dark:text-gray-50 dark:group-hover:text-indigo-300">
                  {pair.domain}
                </span>
                <span className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {pair.products[0].name} and {pair.products[1].name}
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}

      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden="true"
        onClick={closeSheet}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={SHEET_TITLE_ID}
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 right-0 z-50 flex w-full flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ease-out dark:bg-gray-950 lg:w-3/4 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {activeDomain && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-indigo-200 bg-indigo-50 px-6 py-5 dark:border-indigo-900 dark:bg-indigo-950/30">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
                  {activeDomain.team.label}
                </p>
                <h2 id={SHEET_TITLE_ID} className="m-0 text-2xl font-semibold text-gray-950 dark:text-gray-50">
                  {activeDomain.pair.domain}
                </h2>
                <p className="mt-2 mb-0 max-w-3xl text-base leading-7 text-gray-700 dark:text-gray-300">
                  {activeDomain.pair.products[0].name} and {activeDomain.pair.products[1].name}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeSheet}
                className="shrink-0 cursor-pointer rounded-md p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
                aria-label="Close"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="flex-1 space-y-12 px-6 py-6">
              {activeDomain.pair.products.map(product => (
                <ProductBlock key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
