import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, updateItem, updateItemImages, getSingleItem } from '../services/api';
import { Input, Select, Btn, Toast } from '../components/ui/index.jsx';

const EMPTY = { itemName: '', description: '', condition: 'good', category: 'others', itemStatus: 'available' };

export default function ItemFormPage() {
  const { itemId } = useParams();
  const navigate   = useNavigate();
  const isEdit     = Boolean(itemId);

  const [form, setForm]       = useState(EMPTY);
  const [files, setFiles]     = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const [toast, setToast]     = useState(null);
  const [errors, setErrors]   = useState({});

  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const res = await getSingleItem(itemId);
        const d = res.data.data;
        setForm({
          itemName: d.itemName,
          description: d.description || '',
          condition: d.condition,
          category: d.category,
          itemStatus: d.itemStatus,
        });
        setPreviews(d.images || []);
      } catch {
        setToast({ message: 'Failed to load item.', type: 'error' });
      } finally {
        setFetching(false);
      }
    })();
  }, [itemId, isEdit]);

  const set = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    setErrors(e => ({ ...e, [field]: '' }));
  };

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files);
    if (selected.length > 5) { setToast({ message: 'Max 5 images.', type: 'error' }); return; }
    setFiles(selected);
    setPreviews(selected.map(f => URL.createObjectURL(f)));
  };

  const validate = () => {
    const errs = {};
    if (!form.itemName.trim()) errs.itemName = 'Item name is required';
    if (!isEdit && files.length === 0) errs.images = 'At least one image is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
      if (isEdit) {
        await updateItem(itemId, form);
        if (files.length > 0) {
          const fd = new FormData();
          files.forEach(f => fd.append('images', f));
          await updateItemImages(itemId, fd);
        }
        setToast({ message: 'Item updated!', type: 'success' });
        setTimeout(() => navigate('/my-items'), 1200);
      } else {
        const fd = new FormData();
        Object.entries(form).forEach(([k, v]) => fd.append(k, v));
        files.forEach(f => fd.append('images', f));
        await createItem(fd);
        setToast({ message: 'Item listed!', type: 'success' });
        setTimeout(() => navigate('/my-items'), 1200);
      }
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Failed to save item.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-forest-200 border-t-forest-600 rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="mb-8">
        <Btn variant="ghost" onClick={() => navigate(-1)} className="mb-4 text-sm">← Back</Btn>
        <h1 className="font-display font-black text-4xl text-forest-900">
          {isEdit ? 'Edit Item' : 'List an Item'}
        </h1>
        <p className="text-forest-400 text-sm mt-1">
          {isEdit ? 'Update your listing details' : 'Share what you want to swap'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white rounded-2xl border border-cream-200 p-6 shadow-sm">
        {/* Images */}
        <div>
          <label className="block text-sm font-medium text-forest-700 mb-2">
            Photos {!isEdit && <span className="text-red-500">*</span>}
            <span className="text-forest-400 font-normal"> (up to 5)</span>
          </label>
          <label className="relative flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-cream-300 rounded-2xl cursor-pointer bg-cream-50 hover:border-forest-400 hover:bg-cream-100 transition-all">
            <svg className="w-8 h-8 text-forest-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            <span className="text-sm text-forest-400">{isEdit ? 'Upload new images (optional)' : 'Click to upload photos'}</span>
            <input type="file" multiple accept="image/*" onChange={handleFiles} className="absolute inset-0 opacity-0 cursor-pointer" />
          </label>
          {errors.images && <p className="text-xs text-red-500 mt-1">{errors.images}</p>}

          {previews.length > 0 && (
            <div className="flex gap-2 mt-3 overflow-x-auto">
              {previews.map((src, i) => (
                <img key={i} src={src} alt="" className="w-16 h-16 rounded-xl object-cover flex-shrink-0 border-2 border-cream-200" />
              ))}
            </div>
          )}
        </div>

        <Input
          label={<>Item Name <span className="text-red-500">*</span></>}
          value={form.itemName}
          onChange={e => set('itemName', e.target.value)}
          placeholder="e.g. iPhone 12 Pro, Harry Potter Set…"
          error={errors.itemName}
        />

        <div>
          <label className="block text-sm font-medium text-forest-700 mb-1.5">Description</label>
          <textarea
            value={form.description}
            onChange={e => set('description', e.target.value)}
            placeholder="Describe the item — age, brand, any defects…"
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl border border-cream-300 bg-white text-forest-900 placeholder-forest-300 text-sm resize-none focus:border-forest-500 transition-all"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Select label="Condition" value={form.condition} onChange={e => set('condition', e.target.value)}>
            <option value="new">New</option>
            <option value="good">Good</option>
            <option value="used">Used</option>
          </Select>

          <Select label="Category" value={form.category} onChange={e => set('category', e.target.value)}>
            <option value="books">📚 Books</option>
            <option value="clothes">👕 Clothes</option>
            <option value="electronics">💻 Electronics</option>
            <option value="others">🎁 Others</option>
          </Select>
        </div>

        {isEdit && (
          <Select label="Status" value={form.itemStatus} onChange={e => set('itemStatus', e.target.value)}>
            <option value="available">Available</option>
            <option value="requested">Requested</option>
            <option value="swapped">Swapped</option>
          </Select>
        )}

        <Btn type="submit" loading={loading} className="w-full py-3 text-base">
          {isEdit ? 'Save Changes' : 'List Item for Swap'}
        </Btn>
      </form>
    </div>
  );
}
