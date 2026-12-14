import {useState} from 'react';
import {PASSIONS, PassionItem} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

function PassionGraphic({id}: {id: PassionItem['id']}) {
  if (id === 'mma') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#F4F4F5] p-8 text-[#111111]">
        <svg
          viewBox="0 0 240 180"
          className="h-full w-full max-w-[220px]"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="70,15 170,15 220,65 220,115 170,165 70,165 20,115 20,65"
            stroke="#D4D4D8"
            strokeWidth="1.5"
          />
          <polygon
            points="84,35 156,35 196,75 196,105 156,145 84,145 44,105 44,75"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <line x1="120" y1="15" x2="120" y2="165" stroke="#E4E4E7" strokeWidth="1" />
          <line x1="20" y1="90" x2="220" y2="90" stroke="#E4E4E7" strokeWidth="1" />
          <circle cx="120" cy="90" r="14" stroke="#111111" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#F4F4F5] p-8 text-[#111111]">
      <svg
        viewBox="0 0 240 160"
        className="h-full w-full max-w-[230px]"
        fill="none"
        aria-hidden="true"
      >
        {[24, 52, 86, 44, 110, 74, 128, 60, 96, 40, 78, 30].map((height, idx) => {
          const x = 18 + idx * 18;
          const y = (160 - height) / 2;
          const isAccent = idx === 4 || idx === 6;
          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width="6"
              height={height}
              rx="3"
              fill={isAccent ? '#111111' : '#A1A1AA'}
              fillOpacity={isAccent ? 1 : 0.72}
            />
          );
        })}
      </svg>
    </div>
  );
}

export function PassionsSection() {
  const [activeId, setActiveId] = useState<string>(PASSIONS[0].id);
  const activePassion = PASSIONS.find((p) => p.id === activeId) ?? PASSIONS[0];

  return (
    <section id="passions" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 lg:py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wide text-neutral-500">Passions</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl text-balance">
            Ce qui forge ma discipline et mon regard.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Sélectionner une passion"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-neutral-200 bg-white p-1"
        >
          {PASSIONS.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                id={`passion-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="passion-tabpanel"
                onClick={() => setActiveId(item.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#111111] text-white'
                    : 'text-neutral-600 hover:text-[#111111]'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured spotlight for the selected passion */}
      <div
        id="passion-tabpanel"
        role="tabpanel"
        aria-labelledby={`passion-tab-${activePassion.id}`}
        className="mt-10 grid items-stretch gap-6 rounded-2xl border border-neutral-200 bg-white p-4 sm:p-6 lg:grid-cols-12"
      >
        <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#F4F4F5] lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
          {activePassion.image ? (
            <ResilientImage
              key={activePassion.image}
              src={activePassion.image}
              alt={activePassion.imageAlt ?? activePassion.title}
              fallbackLabel={activePassion.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <PassionGraphic id={activePassion.id} />
          )}
        </div>

        <div className="flex flex-col justify-between p-2 sm:p-4 lg:col-span-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <span className="font-mono tabular-nums font-medium text-[#111111]">
                {activePassion.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activePassion.discipline}</span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#111111]">
              {activePassion.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-neutral-700">
              {activePassion.description}
            </p>
          </div>

          <div className="mt-8 border-t border-neutral-200 pt-5">
            <p className="text-xs font-medium text-neutral-500">Apport quotidien</p>
            <p className="mt-1 text-sm font-semibold text-[#111111]">{activePassion.takeaway}</p>
          </div>
        </div>
      </div>

      {/* Quick 4-column index below for instant scanning */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PASSIONS.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-150 ${
                isSelected
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-neutral-200 bg-white text-[#111111] hover:border-neutral-400'
              }`}
            >
              <div>
                <div
                  className={`flex items-center justify-between text-xs ${
                    isSelected ? 'text-neutral-300' : 'text-neutral-500'
                  }`}
                >
                  <span className="font-mono tabular-nums">{item.index}</span>
                  <span>{item.title}</span>
                </div>
                <p
                  className={`mt-3 text-sm leading-relaxed line-clamp-3 ${
                    isSelected ? 'text-neutral-200' : 'text-neutral-600'
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
