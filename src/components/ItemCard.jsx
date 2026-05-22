import { Link } from 'react-router-dom';
import { StatusBadge, ConditionBadge, CategoryBadge } from './ui/index.jsx';

export default function ItemCard({ item, index = 0 }) {
  const delays = ['stagger-1','stagger-2','stagger-3','stagger-4','stagger-5','stagger-6'];
  const delay = delays[index % delays.length];

  return (
    <Link
      to={`/items/${item._id}`}
      className={`group block bg-white rounded-2xl overflow-hidden border border-cream-200 hover:border-forest-300 hover:shadow-lg transition-all duration-300 opacity-0 animate-fade-up ${delay}`}
      style={{ animationFillMode: 'forwards' }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
        {item.images && item.images.length > 0 ? (
          <img
            src={item.images[0]}
            alt={item.itemName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl text-forest-200">📦</div>
        )}
        {/* Status overlay */}
        <div className="absolute top-3 left-3">
          <StatusBadge status={item.itemStatus} />
        </div>
        {/* Image count */}
        {item.images?.length > 1 && (
          <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-0.5 rounded-full">
            +{item.images.length - 1}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-bold text-forest-900 text-base leading-tight mb-2 group-hover:text-forest-700 line-clamp-2">
          {item.itemName}
        </h3>

        {item.description && (
          <p className="text-forest-400 text-xs mb-3 line-clamp-2 leading-relaxed">{item.description}</p>
        )}

        <div className="flex items-center gap-2 flex-wrap">
          <CategoryBadge category={item.category} />
          <ConditionBadge condition={item.condition} />
        </div>

        {/* Owner info */}
        {item.ownerfield && (
          <div className="mt-3 pt-3 border-t border-cream-100 flex items-center gap-2">
            <img
              src={item.ownerfield.avatar}
              alt={item.ownerfield.username}
              className="w-5 h-5 rounded-full object-cover"
              onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${item.ownerfield.username}&background=437f43&color=fff&size=20`; }}
            />
            <span className="text-xs text-forest-400">@{item.ownerfield.username}</span>
          </div>
        )}
      </div>
    </Link>
  );
}
