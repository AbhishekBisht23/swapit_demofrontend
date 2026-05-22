import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUserItems, deleteItem } from '../services/api';
import { StatusBadge, ConditionBadge, CategoryBadge, Btn, EmptyState, PageLoader, Toast, Modal } from '../components/ui/index.jsx';

export default function MyItemsPage() {
  const navigate = useNavigate();
  const [items, setItems]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [toast, setToast]       = useState(null);
  const [delTarget, setDelTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await getUserItems();
      setItems(res.data.data || []);
    } catch {
      setToast({ message: 'Failed to load your items.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteItem(delTarget._id);
      setItems(prev => prev.filter(i => i._id !== delTarget._id));
      setToast({ message: 'Item deleted.', type: 'success' });
      setDelTarget(null);
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Delete failed.', type: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-black text-4xl text-forest-900 mb-1">My Items</h1>
          <p className="text-forest-400 text-sm">{items.length} item{items.length !== 1 ? 's' : ''} listed</p>
        </div>
        <Btn onClick={() => navigate('/my-items/new')} className="shadow-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
          New Item
        </Btn>
      </div>

      {loading ? <PageLoader /> : items.length === 0 ? (
        <EmptyState
          icon="📦"
          title="No items yet"
          description="Start listing items you'd like to swap with the community."
          action={
            <Btn onClick={() => navigate('/my-items/new')}>+ List your first item</Btn>
          }
        />
      ) : (
        <div className="space-y-4">
          {items.map((item, i) => (
            <div
              key={item._id}
              className={`flex gap-4 bg-white rounded-2xl border border-cream-200 hover:border-forest-200 hover:shadow-md transition-all duration-200 p-4 opacity-0 animate-fade-up stagger-${Math.min(i+1,6)}`}
              style={{ animationFillMode: 'forwards' }}
            >
              {/* Image */}
              <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden bg-cream-100">
                {item.images?.[0] ? (
                  <img src={item.images[0]} alt={item.itemName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl">📦</div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <Link to={`/items/${item._id}`} className="font-display font-bold text-forest-900 text-lg hover:text-forest-700 transition-colors truncate">
                    {item.itemName}
                  </Link>
                  <div className="flex-shrink-0">
                    <StatusBadge status={item.itemStatus} />
                  </div>
                </div>
                {item.description && (
                  <p className="text-forest-400 text-xs mb-2 line-clamp-1">{item.description}</p>
                )}
                <div className="flex items-center gap-2 flex-wrap">
                  <CategoryBadge category={item.category} />
                  <ConditionBadge condition={item.condition} />
                </div>
              </div>

              {/* Actions */}
              <div className="flex-shrink-0 flex flex-col gap-2">
                <Btn variant="ghost" className="text-xs px-3 py-1.5" onClick={() => navigate(`/my-items/${item._id}/edit`)}>
                  Edit
                </Btn>
                <Btn variant="danger" className="text-xs px-3 py-1.5" onClick={() => setDelTarget(item)}>
                  Delete
                </Btn>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete confirm modal */}
      <Modal isOpen={!!delTarget} onClose={() => setDelTarget(null)} title="Delete Item?">
        <p className="text-forest-600 mb-6">
          Are you sure you want to delete <strong>{delTarget?.itemName}</strong>? This cannot be undone.
        </p>
        <div className="flex gap-3">
          <Btn variant="ghost" className="flex-1" onClick={() => setDelTarget(null)}>Cancel</Btn>
          <Btn variant="danger" className="flex-1" loading={deleting} onClick={handleDelete}>Delete</Btn>
        </div>
      </Modal>
    </div>
  );
}
