import React, { useState } from 'react';
import { SearchBar } from '../../../shared/components/SearchBar.jsx';
import { useDebounce } from '../../../shared/hooks/useDebounce.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { matchesSearch } from '../../../core/utils/searchMatcher.js';
import { formatDisplayDate } from '../../../core/utils/dateFormatter.js';

export function LedgerSearchTable({ transactions = [] }) {
  const { t, numberLocale } = useTranslation();
  const { format } = useCurrency();
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 250);

  const filtered = transactions.filter((tx) =>
    matchesSearch(tx, debounced, ['note', 'scope', 'type', 'tags', 'date'])
  );

  return (
    <div className="card flex-col">
      <div className="flex-between">
        <h3 className="font-bold">🔍 {t('analytics.fullLedger')}</h3>
        <SearchBar value={query} onChange={setQuery} placeholder={t('common.search')} />
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t('common.date')}</th>
              <th>{t('common.note')}</th>
              <th>{t('common.status')}</th>
              <th className="text-right">{t('common.amount')}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 50).map((tx) => (
              <tr key={tx.id}>
                <td>{formatDisplayDate(tx.date, numberLocale)}</td>
                <td>{tx.note || tx.type}</td>
                <td>{tx.scope} / {tx.theoryStatus}</td>
                <td className="text-right font-bold">{format(tx.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
