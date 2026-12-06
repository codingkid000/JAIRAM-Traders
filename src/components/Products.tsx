<<<<<<< HEAD
import { useEffect, useState } from 'react';
import { MessageCircle, Loader2, Package, AlertCircle, Pencil, X, Check, Plus, Trash2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { BUSINESS } from '@/lib/business';
import type { Product } from '@/types';

function buildWhatsAppLink(productName: string) {
  const text = encodeURIComponent(
    `Hello ${BUSINESS.name}, I am interested in your ${productName}. Please share more details.`
  );
  return `https://wa.me/${BUSINESS.whatsapp}?text=${text}`;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from('products')
      .select('id, name, description, image_url, display_order, is_active')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    if (error) {
      setError('We could not load products right now. Please try again later.');
    } else {
      setProducts(data ?? []);
    }
    setLoading(false);
  }

  return (
    <section id="products" className="bg-cream-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-4 py-1.5 text-sm font-semibold text-forest-700">
            <Package className="h-4 w-4" />
            Our Products
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-forest-800 sm:text-4xl">
            A wide range of quality edible seeds
          </h2>
          <p className="mt-4 text-base leading-relaxed text-forest-700/75 sm:text-lg">
            Explore our selection of carefully sourced edible seeds. Enquire
            about any product via WhatsApp and we'll get back to you.
          </p>
        </div>

        {/* Edit toggle */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setEditMode((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-forest-200 bg-white px-4 py-2 text-sm font-medium text-forest-700 transition-colors hover:bg-forest-50"
          >
            <Pencil className="h-4 w-4" />
            {editMode ? 'Exit edit mode' : 'Manage products'}
          </button>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="mt-16 flex items-center justify-center gap-3 text-forest-600">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span className="text-base">Loading products…</span>
          </div>
        ) : error ? (
          <div className="mx-auto mt-16 flex max-w-md flex-col items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <p className="text-sm font-medium text-red-700">{error}</p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                editMode={editMode}
                onChanged={loadProducts}
              />
            ))}
            {editMode && <AddProductCard onAdded={loadProducts} />}
          </div>
        )}
=======
import { Sprout } from 'lucide-react';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function Products() {
  return (
    <section id="products" className="bg-gradient-to-b from-cream-100 to-cream-50 py-20 lg:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="reveal section-eyebrow justify-center">
            <Sprout className="h-4 w-4" />
            Our Products
          </span>
          <h2 className="reveal mt-4 section-title">
            Explore Our Edible Seeds
          </h2>
          <p className="reveal mt-4 text-base leading-relaxed text-brand-800/75">
            A curated range of quality edible seeds — cleaned, graded and ready
            for homes, retailers and bulk buyers.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <div key={p.id} className="reveal">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
      </div>
    </section>
  );
}
<<<<<<< HEAD

function ProductCard({
  product,
  editMode,
  onChanged,
}: {
  product: Product;
  editMode: boolean;
  onChanged: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(product.name);
  const [description, setDescription] = useState(product.description);
  const [imageUrl, setImageUrl] = useState(product.image_url);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function save() {
    setSaving(true);
    await supabase
      .from('products')
      .update({ name, description, image_url: imageUrl })
      .eq('id', product.id);
    setSaving(false);
    setEditing(false);
    onChanged();
  }

  async function remove() {
    setDeleting(true);
    await supabase.from('products').update({ is_active: false }).eq('id', product.id);
    setDeleting(false);
    onChanged();
  }

  if (editing) {
    return (
      <div className="rounded-2xl border-2 border-forest-300 bg-white p-5 shadow-lg">
        <div className="space-y-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-forest-200 px-3 py-2 text-sm font-semibold text-forest-800 focus:border-forest-500 focus:outline-none"
            placeholder="Product name"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-forest-200 px-3 py-2 text-sm text-forest-700 focus:border-forest-500 focus:outline-none"
            placeholder="Short description"
          />
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full rounded-lg border border-forest-200 px-3 py-2 text-xs text-forest-700 focus:border-forest-500 focus:outline-none"
            placeholder="Image URL"
          />
          <div className="flex gap-2 pt-1">
            <button
              onClick={save}
              disabled={saving}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-forest-600 px-3 py-2 text-sm font-semibold text-white hover:bg-forest-700 disabled:opacity-60"
            >
              <Check className="h-4 w-4" /> Save
            </button>
            <button
              onClick={() => setEditing(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-forest-200 px-3 py-2 text-sm font-medium text-forest-700 hover:bg-forest-50"
            >
              <X className="h-4 w-4" /> Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-forest-900/10 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        {editMode && (
          <div className="absolute right-3 top-3 flex gap-2">
            <button
              onClick={() => setEditing(true)}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-forest-700 shadow-md transition hover:bg-white"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              onClick={remove}
              disabled={deleting}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-red-600 shadow-md transition hover:bg-white"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold text-forest-800">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-700/75">
          {product.description}
        </p>
        <a
          href={buildWhatsAppLink(product.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-forest-50 px-4 py-2.5 text-sm font-semibold text-forest-700 transition-all hover:bg-forest-600 hover:text-white"
        >
          <MessageCircle className="h-4 w-4" />
          Enquire Now
        </a>
      </div>
    </div>
  );
}

function AddProductCard({ onAdded }: { onAdded: () => void }) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [saving, setSaving] = useState(false);

  async function add() {
    if (!name || !description || !imageUrl) return;
    setSaving(true);
    const { data } = await supabase
      .from('products')
      .insert({ name, description, image_url: imageUrl, display_order: 100 })
      .select('id')
      .single();
    setSaving(false);
    if (data) {
      setName('');
      setDescription('');
      setImageUrl('');
      setAdding(false);
      onAdded();
    }
  }

  if (!adding) {
    return (
      <button
        onClick={() => setAdding(true)}
        className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-forest-300 bg-white/50 text-forest-600 transition-colors hover:border-forest-500 hover:bg-forest-50"
      >
        <Plus className="h-10 w-10" />
        <span className="font-semibold">Add new product</span>
      </button>
    );
  }

  return (
    <div className="rounded-2xl border-2 border-forest-300 bg-white p-5 shadow-lg">
      <div className="space-y-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-forest-200 px-3 py-2 text-sm font-semibold text-forest-800 focus:border-forest-500 focus:outline-none"
          placeholder="Product name"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-forest-200 px-3 py-2 text-sm text-forest-700 focus:border-forest-500 focus:outline-none"
          placeholder="Short description"
        />
        <input
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="w-full rounded-lg border border-forest-200 px-3 py-2 text-xs text-forest-700 focus:border-forest-500 focus:outline-none"
          placeholder="Image URL"
        />
        <div className="flex gap-2 pt-1">
          <button
            onClick={add}
            disabled={saving || !name || !description || !imageUrl}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-forest-600 px-3 py-2 text-sm font-semibold text-white hover:bg-forest-700 disabled:opacity-60"
          >
            <Check className="h-4 w-4" /> Add
          </button>
          <button
            onClick={() => setAdding(false)}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-forest-200 px-3 py-2 text-sm font-medium text-forest-700 hover:bg-forest-50"
          >
            <X className="h-4 w-4" /> Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
=======
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
