import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSingleItem, getUserItems, createSwapRequest } from '../services/api';
import { StatusBadge, ConditionBadge, CategoryBadge, Btn, Modal, Select, PageLoader, Toast } from '../components/ui/index.jsx';
import { useAuth } from '../context/AuthContext';

export default function ItemDetailPage() {
  const { itemId } = useParams();
  const { user }   = useAuth();
  const navigate   = useNavigate();

  const [item, setItem]           = useState(null);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [imgIdx, setImgIdx]       = useState(0);

  // Swap modal
  const [swapOpen, setSwapOpen]   = useState(false);
  const [myItems, setMyItems]     = useState([]);
  const [offeredId, setOfferedId] = useState('');
  const [swapping, setSwapping]   = useState(false);
  const [toast, setToast]         = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await getSingleItem(itemId);
        setItem(res.data.data);
      } catch {
        setError('Item not found.');
      } finally {
        setLoading(false);
      }
    })();
  }, [itemId]);

  const openSwapModal = async () => {
    setSwapOpen(true);
    if (myItems.length === 0) {
      try {
        const res = await getUserItems();
        // Only show available items
        setMyItems((res.data.data || []).filter(i => i.itemStatus === 'available'));
      } catch {
        setToast({ message: 'Failed to load your items.', type: 'error' });
      }
    }
  };

  const handleSwapRequest = async () => {
    if (!offeredId) return;
    setSwapping(true);
    try {
      await createSwapRequest({ requestedItemId: itemId, offeredItemId: offeredId });
      setSwapOpen(false);
      setToast({ message: 'Swap request sent!', type: 'success' });
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Failed to send swap request.', type: 'error' });
    } finally {
      setSwapping(false);
    }
  };

  const isOwnItem = item && user && item.ownerfield?.username === user.username;

  if (loading) return <PageLoader />;
  if (error || !item) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <p className="text-5xl mb-4">😕</p>
      <h2 className="font-display text-2xl font-bold text-forest-900 mb-2">Item not found</h2>
      <Btn onClick={() => navigate('/browse')} variant="ghost">← Back to Browse</Btn>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <Btn variant="ghost" onClick={() => navigate(-1)} className="mb-6 text-sm">← Back</Btn>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Images */}
        <div className="animate-fade-up">
          <div className="rounded-2xl overflow-hidden aspect-square bg-cream-100 mb-3">
            {item.images && item.images.length > 0 ? (
              <img
                src={item.images[imgIdx]}
                alt={item.itemName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl">📦</div>
            )}
          </div>
          {item.images?.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {item.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${i === imgIdx ? 'border-forest-600 shadow-md' : 'border-cream-200 hover:border-forest-300'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="animate-fade-up stagger-2" style={{ animationFillMode: 'forwards', opacity: 0 }}>
          {/* Badges */}
          <div className="flex items-center gap-2 flex-wrap mb-4">
            <StatusBadge status={item.itemStatus} />
            <ConditionBadge condition={item.condition} />
            <CategoryBadge category={item.category} />
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl text-forest-900 leading-tight mb-4">
            {item.itemName}
          </h1>

          {item.description && (
            <p className="text-forest-500 leading-relaxed mb-6 text-base">{item.description}</p>
          )}

          {/* Owner card */}
          {item.ownerfield && (
            <div className="flex items-center gap-3 p-4 bg-cream-100 rounded-2xl mb-6 border border-cream-200">
              <img
                src={item.ownerfield.avatar}
                alt={item.ownerfield.username}
                className="w-12 h-12 rounded-full object-cover border-2 border-cream-300"
                onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${item.ownerfield.username}&background=437f43&color=fff`; }}
              />
              <div>
                <p className="text-xs text-forest-400 mb-0.5">Listed by</p>
                <p className="font-semibold text-forest-800">@{item.ownerfield.username}</p>
              </div>
            </div>
          )}

          {/* Action */}
          {!isOwnItem && item.itemStatus === 'available' && (
            <Btn
              onClick={openSwapModal}
              className="w-full py-3 text-base"
              variant="amber"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 16V4m0 0L3 8m4-4l4 4"/><path d="M17 8v12m0 0l4-4m-4 4l-4-4"/>
              </svg>
              Propose a Swap
            </Btn>
          )}

          {isOwnItem && (
            <Btn onClick={() => navigate(`/my-items/${itemId}/edit`)} className="w-full py-3 text-base" variant="ghost">
              ✏️ Edit This Item
            </Btn>
          )}

          {item.itemStatus !== 'available' && !isOwnItem && (
            <div className="p-4 bg-cream-100 rounded-2xl border border-cream-200 text-center text-forest-500 text-sm">
              This item is no longer available for swap.
            </div>
          )}
        </div>
      </div>

      {/* Swap Modal */}
      <Modal isOpen={swapOpen} onClose={() => setSwapOpen(false)} title="Propose a Swap">
        <p className="text-forest-500 text-sm mb-4">
          Choose one of your available items to offer in exchange for <strong>{item.itemName}</strong>.
        </p>

        {myItems.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-forest-400 text-sm mb-4">You don't have any available items to offer.</p>
            <Btn onClick={() => { setSwapOpen(false); navigate('/my-items/new'); }} variant="primary">
              + Add an Item First
            </Btn>
          </div>
        ) : (
          <>
            <div className="space-y-2 max-h-64 overflow-y-auto mb-6">
              {myItems.map(myItem => (
                <label
                  key={myItem._id}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                    offeredId === myItem._id
                      ? 'border-forest-500 bg-forest-50'
                      : 'border-cream-200 hover:border-forest-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="offeredItem"
                    value={myItem._id}
                    checked={offeredId === myItem._id}
                    onChange={() => setOfferedId(myItem._id)}
                    className="accent-forest-600"
                  />
                  <img
                    src={myItem.images?.[0]}
                    alt={myItem.itemName}
                    className="w-12 h-12 rounded-lg object-cover bg-cream-100"
                    onError={e => { e.target.style.display = 'none'; }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-forest-900 text-sm truncate">{myItem.itemName}</p>
                    <p className="text-xs text-forest-400 capitalize">{myItem.condition} · {myItem.category}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="flex gap-3">
              <Btn variant="ghost" className="flex-1" onClick={() => setSwapOpen(false)}>Cancel</Btn>
              <Btn
                variant="amber"
                className="flex-1"
                loading={swapping}
                disabled={!offeredId}
                onClick={handleSwapRequest}
              >
                Send Swap Request
              </Btn>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
