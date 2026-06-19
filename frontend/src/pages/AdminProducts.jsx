import { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import FloatingInput from '../components/FloatingInput';
import PageHeader from '../components/PageHeader';
import LuxuryCard from '../components/LuxuryCard';

const emptyProduct = {
  name: '',
  description: '',
  price: '',
  image: '',
  category: 'Electronics',
  stock: '',
};

const CATEGORIES = ['Electronics', 'Fashion', 'Home Decor', 'Accessories'];

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const fetchProducts = () => {
    productAPI
      .getAll()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const resetForm = () => {
    setForm(emptyProduct);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const productData = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    try {
      if (editingId) {
        await productAPI.update(editingId, productData);
        setMessage('Product updated');
      } else {
        await productAPI.create(productData);
        setMessage('Product created');
      }
      resetForm();
      fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      category: product.category,
      stock: product.stock,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await productAPI.delete(id);
      setMessage('Product deleted');
      fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="page-container flex justify-center py-24">
        <div className="w-8 h-8 border border-gray-200 border-t-charcoal rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="page-container">
      <PageHeader label="Administration" title="Manage Catalog" subtitle={`${products.length} products in collection`} />

      <LuxuryCard className="mb-12">
        <h2 className="text-[10px] tracking-[0.35em] uppercase text-gray-400 mb-10">
          {editingId ? 'Edit Product' : 'Add Product'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <FloatingInput id="name" label="Product Name" value={form.name} onChange={handleChange('name')} required />
            <div>
              <label className="block text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-3">Category</label>
              <select
                value={form.category}
                onChange={handleChange('category')}
                className="input-luxury cursor-pointer"
                required
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-3">Description</label>
            <textarea
              value={form.description}
              onChange={handleChange('description')}
              required
              rows={3}
              className="input-luxury resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <FloatingInput id="price" label="Price" type="number" value={String(form.price)} onChange={handleChange('price')} required />
            <FloatingInput id="stock" label="Stock" type="number" value={String(form.stock)} onChange={handleChange('stock')} required />
          </div>

          <FloatingInput id="image" label="Image URL" value={form.image} onChange={handleChange('image')} />

          {error && <p className="text-xs text-red-600/80">{error}</p>}
          {message && <p className="text-xs tracking-wide text-gold">{message}</p>}

          <div className="flex gap-4">
            <button type="submit" className="btn-luxury">
              {editingId ? 'Update' : 'Add Product'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="btn-luxury-outline">
                Cancel
              </button>
            )}
          </div>
        </form>
      </LuxuryCard>

      <div className="border-t border-gray-100">
        <div className="hidden sm:grid grid-cols-5 gap-4 py-4 text-[10px] tracking-[0.2em] uppercase text-gray-400">
          <span className="col-span-2">Product</span>
          <span>Category</span>
          <span>Price</span>
          <span>Actions</span>
        </div>

        {products.map((product) => (
          <div
            key={product._id}
            className="grid grid-cols-1 sm:grid-cols-5 gap-4 py-6 border-b border-gray-100 items-center"
          >
            <span className="col-span-2 font-serif text-lg text-gray-900">{product.name}</span>
            <span className="text-sm text-gray-500">{product.category}</span>
            <span className="font-serif">${product.price.toFixed(2)}</span>
            <div className="flex gap-3">
              <button type="button" onClick={() => handleEdit(product)} className="btn-luxury-outline !py-2 !px-4 !text-[10px]">
                Edit
              </button>
              <button type="button" onClick={() => handleDelete(product._id)} className="text-[10px] tracking-[0.2em] uppercase text-gray-400 hover:text-red-600 transition-colors duration-500">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProducts;
