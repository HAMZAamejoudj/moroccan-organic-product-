'use client';

import { useState, type ReactNode } from 'react';
import { Search } from 'lucide-react';

export interface CatalogItem {
  id: string;
  category: string;
  /** Lower-case text used by the search box. */
  search: string;
  node: ReactNode;
}

export interface CatalogCategory {
  id: string;
  label: string;
}

export interface CatalogLabels {
  searchPlaceholder: string;
  searchLabel: string;
  categories: string;
  all: string;
  noResults: string;
  reset: string;
  productsWord: string;
}

function normalize(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

export default function CatalogBrowser({
  items,
  categories,
  labels,
}: {
  items: CatalogItem[];
  categories: CatalogCategory[];
  labels: CatalogLabels;
}) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<string>('all');

  const q = normalize(query);
  const matchesQuery = (item: CatalogItem) => !q || normalize(item.search).includes(q);

  const visible = items.filter((item) => matchesQuery(item) && (active === 'all' || item.category === active));

  return (
    <div className="mop-catalog">
      <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
        <defs>
          <clipPath id="catalog-card-arch" clipPathUnits="objectBoundingBox">
            <path d="M 0,1 L 0,0.08 C 0,0.04 0.03,0.04 0.06,0.04 L 0.35,0.04 C 0.42,0.04 0.46,0.01 0.50,0 C 0.54,0.01 0.58,0.04 0.65,0.04 L 0.94,0.04 C 0.97,0.04 1,0.04 1,0.08 L 1,1 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="mop-catalog__heading-wrap">
        <span className="mop-catalog__heading-line" aria-hidden="true" />
        <span className="mop-catalog__heading-dot" aria-hidden="true" />
        <h2 className="mop-h2 mop-catalog__heading">Our Products</h2>
        <span className="mop-catalog__heading-dot" aria-hidden="true" />
        <span className="mop-catalog__heading-line" aria-hidden="true" />
      </div>

      <aside className="mop-catalog__side" aria-label={labels.categories}>
        <div className="mop-catalog__search">
          <label className="mop-sr-only" htmlFor="mop-catalog-search">
            {labels.searchLabel}
          </label>
          <div className="mop-catalog__search-wrap">
            <Search className="mop-catalog__search-icon" size={17} strokeWidth={1.75} aria-hidden="true" />
            <input
              id="mop-catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              autoComplete="off"
            />
          </div>
        </div>

        <div className="mop-catalog__filters">
        <p className="mop-catalog__label">{labels.categories}</p>
        <ul className="mop-catalog__cats">
          {[{ id: 'all', label: labels.all }, ...categories].map((cat) => (
            <li key={cat.id}>
              <button
                type="button"
                className={`mop-catalog__cat${active === cat.id ? ' is-active' : ''}`}
                aria-pressed={active === cat.id}
                onClick={() => setActive(cat.id)}
              >
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
        </div>
      </aside>

      <div className="mop-catalog__main">
        <p className="mop-catalog__total" aria-live="polite">
          {visible.length} {labels.productsWord}
        </p>
        {visible.length > 0 ? (
          <div className="mop-catalog__grid">
            {visible.map((item) => (
              <div className="mop-catalog__cell" key={item.id}>
                <svg
                  className="mop-catalog__crest"
                  viewBox="0 0 300 32"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0.5 32 L0.5 28 C0.5 19 6.5 14 16 14 L106 14 C122 14 132 11 140 6.5 C145 3.5 148 1.5 150 1 C152 1.5 155 3.5 160 6.5 C168 11 178 14 194 14 L284 14 C293.5 14 299.5 19 299.5 28 L299.5 32 Z"
                    fill="#124636"
                  />
                  <path
                    d="M0.5 32 L0.5 28 C0.5 19 6.5 14 16 14 L106 14 C122 14 132 11 140 6.5 C145 3.5 148 1.5 150 1 C152 1.5 155 3.5 160 6.5 C168 11 178 14 194 14 L284 14 C293.5 14 299.5 19 299.5 28 L299.5 32"
                    stroke="#C9B16C"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d="M3.5 32 L3.5 28 C3.5 21 8.5 17 16 17 L106 17 C122 17 132 14 140 9.5 C145 6.5 148 4.5 150 4 C152 4.5 155 6.5 160 9.5 C168 14 178 17 194 17 L284 17 C291.5 17 296.5 21 296.5 28 L296.5 32"
                    stroke="rgba(201, 177, 108, 0.55)"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                {item.node}
              </div>
            ))}
          </div>
        ) : (
          <p className="mop-catalog__empty">{labels.noResults}</p>
        )}
      </div>
    </div>
  );
}
