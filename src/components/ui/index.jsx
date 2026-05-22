// ─── Toast ─────────────────────────────────────────────────────
export function Toast({ message, type = 'success', onClose }) {
  const colors = {
    success: 'bg-forest-700 text-cream-100',
    error:   'bg-red-700 text-white',
    info:    'bg-blue-700 text-white',
  };
  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-xl animate-fade-up ${colors[type]}`}>
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100 transition-opacity text-lg leading-none">×</button>
    </div>
  );
}

// ─── Spinner ───────────────────────────────────────────────────
export function Spinner({ size = 'md' }) {
  const s = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }[size];
  return (
    <div className={`${s} border-4 border-forest-200 border-t-forest-600 rounded-full animate-spin`} />
  );
}

export function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <Spinner size="lg" />
      <p className="text-forest-400 text-sm font-body tracking-wide animate-pulse-soft">Loading…</p>
    </div>
  );
}

// ─── Badge ─────────────────────────────────────────────────────
export function StatusBadge({ status }) {
  const map = {
    available: { label: 'Available', cls: 'bg-forest-100 text-forest-700 border-forest-200' },
    requested: { label: 'Requested', cls: 'bg-amber-100 text-amber-700 border-amber-200' },
    swapped:   { label: 'Swapped',   cls: 'bg-gray-100 text-gray-500 border-gray-200' },
    pending:   { label: 'Pending',   cls: 'bg-amber-100 text-amber-700 border-amber-200' },
    accepted:  { label: 'Accepted',  cls: 'bg-forest-100 text-forest-700 border-forest-200' },
    rejected:  { label: 'Rejected',  cls: 'bg-red-100 text-red-600 border-red-200' },
    cancelled: { label: 'Cancelled', cls: 'bg-gray-100 text-gray-500 border-gray-200' },
  };
  const { label, cls } = map[status] || { label: status, cls: 'bg-gray-100 text-gray-500 border-gray-200' };
  return (
    <span className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full border ${cls}`}>
      {label}
    </span>
  );
}

export function ConditionBadge({ condition }) {
  const map = {
    new:  { label: 'New',  cls: 'bg-emerald-100 text-emerald-700' },
    good: { label: 'Good', cls: 'bg-blue-100 text-blue-700' },
    used: { label: 'Used', cls: 'bg-orange-100 text-orange-700' },
  };
  const { label, cls } = map[condition] || { label: condition, cls: 'bg-gray-100 text-gray-600' };
  return (
    <span className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${cls}`}>
      {label}
    </span>
  );
}

export function CategoryBadge({ category }) {
  const icons = { books: '📚', clothes: '👕', electronics: '💻', others: '🎁' };
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-cream-200 text-forest-600">
      <span>{icons[category] || '📦'}</span> {category}
    </span>
  );
}

// ─── Empty State ───────────────────────────────────────────────
export function EmptyState({ icon = '📭', title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="font-display text-xl font-bold text-forest-800 mb-2">{title}</h3>
      <p className="text-forest-400 text-sm max-w-xs mb-6">{description}</p>
      {action}
    </div>
  );
}

// ─── Modal ─────────────────────────────────────────────────────
export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-cream-50 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fade-up">
        <div className="flex items-center justify-between p-6 border-b border-cream-200">
          <h2 className="font-display text-xl font-bold text-forest-900">{title}</h2>
          <button onClick={onClose} className="text-forest-400 hover:text-forest-700 transition-colors text-2xl leading-none">×</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// ─── Button ────────────────────────────────────────────────────
export function Btn({ children, variant = 'primary', loading, className = '', ...props }) {
  const variants = {
    primary:  'bg-forest-700 text-cream-100 hover:bg-forest-600 shadow-sm',
    secondary:'bg-cream-200 text-forest-800 hover:bg-cream-300',
    danger:   'bg-red-600 text-white hover:bg-red-700',
    ghost:    'border border-forest-300 text-forest-600 hover:bg-forest-50',
    amber:    'bg-amber-500 text-white hover:bg-amber-600 shadow-sm',
  };
  return (
    <button
      disabled={loading || props.disabled}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {loading && <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />}
      {children}
    </button>
  );
}

// ─── Input ─────────────────────────────────────────────────────
export function Input({ label, error, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-forest-700">{label}</label>}
      <input
        className={`w-full px-4 py-2.5 rounded-xl border border-cream-300 bg-white text-forest-900 placeholder-forest-300 text-sm transition-all ${error ? 'border-red-400' : 'hover:border-forest-300 focus:border-forest-500'} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function Select({ label, error, children, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-forest-700">{label}</label>}
      <select
        className={`w-full px-4 py-2.5 rounded-xl border border-cream-300 bg-white text-forest-900 text-sm transition-all ${error ? 'border-red-400' : 'hover:border-forest-300 focus:border-forest-500'} ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
