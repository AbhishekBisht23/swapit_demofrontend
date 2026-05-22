import { useEffect, useState } from 'react';
import { getMySwap, acceptSwap, rejectSwap, cancelSwap } from '../services/api';
import { StatusBadge, Btn, PageLoader, EmptyState, Toast } from '../components/ui/index.jsx';
import { Link } from 'react-router-dom';

function SwapCard({ swap, type, onAccept, onReject, onCancel }) {
  const [loading, setLoading] = useState(null);

  const action = async (fn, label) => {
    setLoading(label);
    await fn(swap._id);
    setLoading(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-cream-200 hover:border-forest-200 transition-all p-5 animate-fade-up" style={{ animationFillMode: 'forwards', opacity: 0 }}>
      <div className="flex items-center justify-between mb-4">
        <StatusBadge status={swap.requestStatus} />
        <span className="text-xs text-forest-300">#{swap._id.slice(-6).toUpperCase()}</span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Requested item */}
        <div className="bg-cream-50 rounded-xl p-3 border border-cream-200">
          <p className="text-xs text-forest-400 mb-1 uppercase tracking-wide font-medium">They want</p>
          <p className="font-semibold text-forest-800 text-sm line-clamp-2">{swap.requestedItem?.itemName || 'Item'}</p>
        </div>
        {/* Offered item */}
        <div className="bg-amber-50 rounded-xl p-3 border border-amber-100">
          <p className="text-xs text-amber-600 mb-1 uppercase tracking-wide font-medium">Offered</p>
          <p className="font-semibold text-forest-800 text-sm line-clamp-2">{swap.offeredItem?.itemName || 'Item'}</p>
        </div>
      </div>

      {/* Actions */}
      {swap.requestStatus === 'pending' && (
        <div className="flex gap-2">
          {type === 'received' ? (
            <>
              <Btn variant="primary" className="flex-1 text-xs" loading={loading === 'accept'} onClick={() => action(onAccept, 'accept')}>
                ✓ Accept
              </Btn>
              <Btn variant="danger" className="flex-1 text-xs" loading={loading === 'reject'} onClick={() => action(onReject, 'reject')}>
                ✕ Reject
              </Btn>
            </>
          ) : (
            <Btn variant="ghost" className="flex-1 text-xs" loading={loading === 'cancel'} onClick={() => action(onCancel, 'cancel')}>
              Cancel Request
            </Btn>
          )}
        </div>
      )}
    </div>
  );
}

export default function SwapsPage() {
  const [received, setReceived] = useState([]);
  const [sent, setSent]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [tab, setTab]           = useState('received');
  const [toast, setToast]       = useState(null);

  const fetchSwaps = async () => {
    setLoading(true);
    try {
      const res = await getMySwap();
      setReceived(res.data.data.swapReqReceived || []);
      setSent(res.data.data.swapReqMade || []);
    } catch {
      setToast({ message: 'Failed to load swaps.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSwaps(); }, []);

  const makeAction = (fn, updateFn) => async (id) => {
    try {
      const res = await fn(id);
      updateFn(id, res.data.data.requestStatus);
      setToast({ message: 'Updated successfully!', type: 'success' });
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Action failed.', type: 'error' });
    }
  };

  const updateStatus = (list, setList) => (id, status) => {
    setList(prev => prev.map(s => s._id === id ? { ...s, requestStatus: status } : s));
  };

  const handleAccept = makeAction(
    (id) => acceptSwap(id),
    updateStatus(received, setReceived)
  );
  const handleReject = makeAction(
    (id) => rejectSwap(id),
    updateStatus(received, setReceived)
  );
  const handleCancel = makeAction(
    (id) => cancelSwap(id),
    (id) => setSent(prev => prev.filter(s => s._id !== id))
  );

  const tabs = [
    { key: 'received', label: 'Received', count: received.length },
    { key: 'sent',     label: 'Sent',     count: sent.length },
  ];

  const currentList = tab === 'received' ? received : sent;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <h1 className="font-display font-black text-4xl text-forest-900 mb-8">My Swaps</h1>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-cream-100 rounded-xl p-1 border border-cream-200">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
              tab === t.key
                ? 'bg-white text-forest-800 shadow-sm border border-cream-200'
                : 'text-forest-500 hover:text-forest-700'
            }`}
          >
            {t.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${tab === t.key ? 'bg-forest-100 text-forest-700' : 'bg-cream-200 text-forest-400'}`}>
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {loading ? <PageLoader /> : currentList.length === 0 ? (
        <EmptyState
          icon={tab === 'received' ? '📬' : '📤'}
          title={tab === 'received' ? 'No swap requests yet' : 'You haven\'t requested any swaps'}
          description={tab === 'received' ? 'When someone wants to swap with you, it appears here.' : 'Browse items and propose a swap!'}
          action={
            tab === 'sent' ? (
              <Link to="/browse" className="inline-flex items-center gap-2 bg-forest-700 text-cream-100 px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-forest-600 transition-colors">
                Browse Items
              </Link>
            ) : null
          }
        />
      ) : (
        <div className="grid gap-4">
          {currentList.map(swap => (
            <SwapCard
              key={swap._id}
              swap={swap}
              type={tab}
              onAccept={handleAccept}
              onReject={handleReject}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
}
