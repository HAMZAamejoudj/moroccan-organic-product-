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
