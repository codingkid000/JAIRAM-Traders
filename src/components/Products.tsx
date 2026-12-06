
import { useState } from 'react';
import {
  MessageCircle,
  Sprout,
  Pencil,
  X,
  Check,
  Plus,
  Trash2,
  Package,
  Truck,
} from 'lucide-react';

import { BUSINESS } from '@/lib/business';

type Product = {
  id: number;
  name: string;
  description: string;
  image_url: string;
  category: string;
};

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'White Sesame Seeds',
    description: 'Natural white sesame seeds for food processing, bakery and wholesale distribution.',
    image_url: 'https://chefadora-production.s3.ap-southeast-2.amazonaws.com/medium_ingredient_sesame_seed_3391789169.png',
    category: 'Oil Seeds',
  },
  {
    id: 2,
    name: 'Sunflower Seeds',
    description: 'Sunflower seed kernels for snacks, bakery products and food manufacturing.',
    image_url: 'https://images.pexels.com/photos/4198015/pexels-photo-4198015.jpeg',
    category: 'Oil Seeds',
  },
  {
    id: 3,
    name: 'Pumpkin Seeds',
    description: 'Green pumpkin seed kernels for bakery, snacks and food ingredient supply.',
    image_url: 'https://roughandreadywholefoods.co.uk/cdn/shop/files/pumpkin_seeds_new.png?v=1777397569&width=1214',
    category: 'Edible Seeds',
  },
  {
    id: 4,
    name: 'Watermelon Seeds',
    description: 'Watermelon seed kernels for sweets, bakery, snacks and food processing.',
    image_url: 'https://i.ebayimg.com/images/g/EVEAAOSwlWNkKuCz/s-l500.jpg',
    category: 'Edible Seeds',
  },
 {
  id: 5,
  name: 'Brown Flax Seeds',
  description: 'Premium brown flax seeds for wholesale, bakery and food processing.',
  image_url: 'https://p3.hippopx.com/preview/621/379/brown-seeds-close-up-shot-high-resolution-flax-seeds-decorative-plate-brown-flax-seeds-close-up-photography-seed-photography-food-photography-healthy-seeds.jpg',
  category: 'Oil Seeds',
},
  {
    id: 6,
    name: 'Chia Seeds',
    description: 'Black and white chia seeds for health food, bakery and food ingredient markets.',
    image_url: 'https://cpimg.tistatic.com/6554321/b/4/chia-seed-drink-of-thailand-liquid-natural-dried-chia-seeds.png',
    category: 'Edible Seeds',
  },
  {
    id: 7,
    name: 'Mustard Seeds',
    description: 'Yellow and black mustard seeds for spice wholesalers and food manufacturers.',
    image_url: 'https://epicesdecru.com/upload/products/transform/_992x992_crop_center-center_82_line/moutarde.jpg',
    category: 'Spice Seeds',
  },
  {
    id: 8,
    name: 'Fenugreek Seeds',
    description: 'Whole methi seeds for spice traders, masala manufacturers and food processing.',
    image_url: 'https://crazynuts.co.uk/cdn/shop/files/methi-seeds.jpg?v=1731253688&width=1100',
    category: 'Spice Seeds',
  },
{
  id: 9,
  name: 'Fennel Seeds',
  description: 'Quality whole fennel seeds for spice wholesalers and food manufacturers.',
  image_url: 'https://p1.hippopx.com/preview/794/699/741/fennel-seeds-spice-spill.jpg',
  category: 'Spice Seeds',
},
  {
    id: 10,
    name: 'Cumin Seeds',
    description: 'Whole jeera seeds for spice wholesalers, seasoning and food manufacturers.',
    image_url: 'https://www.lunaroma.com/cdn/shop/products/Cumin_Cuminumcyminum_Egypt_800x.jpg?v=1595616877',
    category: 'Spice Seeds',
  },
  {
    id: 11,
    name: 'Coriander Seeds',
    description: 'Whole dhania seeds for spice processing, grinding and wholesale supply.',
    image_url: 'https://mangoes.ae/cdn/shop/files/Coriander-Seeds-Dhania-UAE-6.jpg?v=1772666272',
    category: 'Spice Seeds',
  },
  {
    id: 12,
    name: 'Nigella Seeds',
    description: 'Black kalonji seeds for bakery, spice blends and food ingredient markets.',
    image_url: 'https://chefshop.com/cdn/shop/files/Nigella_Seeds_from_Essential_Pantry_macro.jpg?v=1750457386&width=1920',
    category: 'Spice Seeds',
  },
  {
    id: 13,
    name: 'Ajwain Seeds',
    description: 'Whole carom seeds for spice wholesalers and traditional food manufacturers.',
    image_url: 'https://aliveherbals.com/cdn/shop/files/ajwain-seeds-pure-aromatic-spice.jpg?v=1770791480',
    category: 'Spice Seeds',
  },
  {
    id: 14,
    name: 'Poppy Seeds',
    description: 'Khus khus seeds for bakery, sweets and food ingredient wholesalers.',
    image_url: 'https://gonefarmers.com/cdn/shop/products/image_7ff40e5c-f3e6-4a32-ac50-b3cc2845e452_1200x1200.jpg?v=1598889627',
    category: 'Edible Seeds',
  },
  {
    id: 15,
    name: 'Raw Peanuts',
    description: 'Raw shelled groundnuts for food processing, roasting and bulk distribution.',
    image_url: 'https://makeshop-multi-images.akamaized.net/gmosp028/itemimages/029000000002.jpg',
    category: 'Oil Seeds',
  },

{
  id: 16,
  name: 'Green Cardamom',
  description: 'Premium green cardamom pods from India for spice wholesalers, exporters and food manufacturers.',
  image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Green_Cardamom_Pods.jpg?width=800',
  category: 'Spice Seeds',
},
{
  id: 17,
  name: 'Black Pepper',
  description: 'Premium whole black peppercorns from India for wholesale distribution, spice traders and food processing.',
  image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tellicherry_Black_Peppercorns.jpg?width=800',
  category: 'Spice Seeds',
},

];

function buildWhatsAppLink(productName: string) {
  const message = encodeURIComponent(
    `Hello ${BUSINESS.name}, I am interested in wholesale supply of ${productName}. Please share your bulk price, available grades, packing sizes, minimum order quantity and delivery details.`
  );

  return `https://wa.me/${BUSINESS.whatsapp}?text=${message}`;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [editMode, setEditMode] = useState(false);
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('Edible Seeds');

  function resetForm() {
    setName('');
    setDescription('');
    setImageUrl('');
    setCategory('Edible Seeds');
    setAdding(false);
    setEditingId(null);
  }

  function addProduct() {
    if (!name.trim() || !description.trim() || !imageUrl.trim()) {
      alert('Please fill all fields');
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name: name.trim(),
      description: description.trim(),
      image_url: imageUrl.trim(),
      category,
    };

    setProducts((current) => [...current, newProduct]);
    resetForm();
  }

  function editProduct(product: Product) {
    setName(product.name);
    setDescription(product.description);
    setImageUrl(product.image_url);
    setCategory(product.category);
    setEditingId(product.id);
    setAdding(false);
  }

  function updateProduct() {
    if (!name.trim() || !description.trim() || !imageUrl.trim()) {
      alert('Please fill all fields');
      return;
    }

    setProducts((current) =>
      current.map((product) =>
        product.id === editingId
          ? {
              ...product,
              name: name.trim(),
              description: description.trim(),
              image_url: imageUrl.trim(),
              category,
            }
          : product
      )
    );

    resetForm();
  }

  function deleteProduct(id: number) {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    setProducts((current) =>
      current.filter((product) => product.id !== id)
    );
  }

  return (
    <section id="products" className="bg-cream-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Wholesale Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-4 py-1.5 text-sm font-semibold text-forest-700">
            <Sprout className="h-4 w-4" />
            Wholesale Seed Supplier
          </span>

          <h2 className="mt-5 font-display text-3xl font-extrabold text-forest-800 sm:text-4xl lg:text-5xl">
            Our Wholesale Seed Collection
          </h2>

          <p className="mt-4 text-base leading-relaxed text-forest-700/75 sm:text-lg">
            Quality edible seeds and food ingredients for wholesalers,
            retailers, distributors, bakeries and food manufacturers.
            Contact us for bulk orders and wholesale quotations.
          </p>

          {/* Wholesale Benefits */}
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
              <Package className="h-5 w-5 text-forest-600" />
              <span className="text-sm font-semibold text-forest-800">
                Bulk Enquiries
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
              <Truck className="h-5 w-5 text-forest-600" />
              <span className="text-sm font-semibold text-forest-800">
                Wholesale Supply
              </span>
            </div>
          </div>
        </div>

        {/* Manage Products */}
        <div className="mt-9 flex justify-center">
          <button
            onClick={() => {
              setEditMode((value) => !value);
              resetForm();
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-forest-200 bg-white px-4 py-2 text-sm font-medium text-forest-700 hover:bg-forest-50"
          >
            <Pencil className="h-4 w-4" />
            {editMode ? 'Exit edit mode' : 'Manage products'}
          </button>
        </div>

        {/* Add / Edit Form */}
        {editMode && (adding || editingId !== null) && (
          <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-forest-200 bg-white p-6 shadow-lg">
            <h3 className="mb-4 font-display text-xl font-bold text-forest-800">
              {editingId !== null ? 'Edit Product' : 'Add New Product'}
            </h3>

            <div className="space-y-3">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Product name"
                className="w-full rounded-lg border border-forest-200 px-3 py-3 text-sm"
              />

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Product description"
                rows={3}
                className="w-full rounded-lg border border-forest-200 px-3 py-3 text-sm"
              />

              <input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Direct product image URL"
                className="w-full rounded-lg border border-forest-200 px-3 py-3 text-sm"
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-forest-200 bg-white px-3 py-3 text-sm"
              >
                <option>Edible Seeds</option>
                <option>Oil Seeds</option>
                <option>Spice Seeds</option>
                <option>Superfood Seeds</option>
                <option>Other Products</option>
              </select>

              <div className="flex gap-2">
                <button
                  onClick={editingId !== null ? updateProduct : addProduct}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-forest-600 px-4 py-3 text-sm font-semibold text-white hover:bg-forest-700"
                >
                  <Check className="h-4 w-4" />
                  {editingId !== null ? 'Update Product' : 'Add Product'}
                </button>

                <button
                  onClick={resetForm}
                  className="flex items-center gap-2 rounded-lg border border-forest-200 px-4 py-3 text-sm text-forest-700"
                >
                  <X className="h-4 w-4" />
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Product Image */}
              <div className="relative h-52 overflow-hidden bg-forest-50">
                <img
                  src={product.image_url}
                  alt={`${product.name} wholesale product`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest-700 shadow">
                  {product.category}
                </span>

                {editMode && (
                  <div className="absolute right-3 top-3 flex gap-2">
                    <button
                      onClick={() => editProduct(product)}
                      aria-label="Edit product"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-forest-700 shadow"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => deleteProduct(product.id)}
                      aria-label="Delete product"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-red-600 shadow"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-forest-800">
                  {product.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-700/75">
                  {product.description}
                </p>

                <div className="mt-4 border-t border-forest-100 pt-4">
                  <p className="mb-3 text-xs font-medium text-forest-600">
                    Wholesale price available on enquiry
                  </p>

                  <a
                    href={buildWhatsAppLink(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-forest-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Request Wholesale Price
                  </a>
                </div>
              </div>
            </div>
          ))}

          {/* Add Product Card */}
          {editMode && (
            <button
              onClick={() => {
                resetForm();
                setAdding(true);
              }}
              className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-forest-300 bg-white/50 text-forest-600 hover:bg-forest-50"
            >
              <Plus className="h-10 w-10" />
              <span className="font-semibold">Add New Product</span>
            </button>
          )}
        </div>

        {/* Wholesale CTA */}
        <div className="mt-16 rounded-3xl bg-forest-800 px-6 py-10 text-center sm:px-12">
          <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Looking for Bulk Seed Supply?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-cream-100/80 sm:text-base">
            Contact our team for wholesale enquiries, available varieties,
            bulk pricing, packaging options and order details.
          </p>

          <a
            href={buildWhatsAppLink('bulk edible seeds')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-forest-800 transition hover:bg-cream-100"
          >
            <MessageCircle className="h-5 w-5" />
            Contact for Bulk Orders
          </a>
        </div>

      </div>
    </section>
  );
}
