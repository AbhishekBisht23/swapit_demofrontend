import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllItems } from '../services/api';
import ItemCard from '../components/ItemCard';
import { PageLoader, EmptyState } from '../components/ui/index.jsx';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = ['all', 'books', 'clothes', 'electronics', 'others'];

export default function BrowsePage() {
  const { user } = useAuth();
  const [items, setItems]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [category, setCategory] = useState('all');
  const [search, setSearch]     = useState('');

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await getAllItems();
        // Backend returns single item in data field due to allItems[0] — wrap in array if needed
        const raw = res.data.data;
        setItems(Array.isArray(raw) ? raw : raw ? [raw] : []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load items.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    return items.filter(item => {
      const matchCat  = category === 'all' || item.category === category;
      const matchSrch = !search || item.itemName.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSrch;
    });
  }, [items, category, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Hero header */}
      <div className="mb-10">
        <h1 className="font-display font-black text-4xl sm:text-5xl text-forest-900 mb-2">
          Browse Items
        </h1>
        <p className="text-forest-400 text-lg">
          {items.length > 0 ? `${items.length} items available for swap` : 'Find something you love'}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-forest-400 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search items…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-cream-300 bg-white text-forest-900 placeholder-forest-300 text-sm focus:border-forest-500 transition-all"
          />
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                category === cat
                  ? 'bg-forest-700 text-cream-100 shadow-sm'
                  : 'bg-white text-forest-500 border border-cream-200 hover:border-forest-300 hover:text-forest-700'
              }`}
            >
              {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <PageLoader />
      ) : error ? (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">{error}</div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No items found"
          description={search ? `No results for "${search}"` : 'No items in this category yet.'}
          action={
            <Link to="/my-items/new" className="inline-flex items-center gap-2 bg-forest-700 text-cream-100 px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-forest-600 transition-colors">
              + List your first item
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((item, i) => (
            <ItemCard key={item._id} item={item} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
