import React, { useState } from 'react';
import { productsData } from '../data/productsData';
import { Product } from '../types';
import { Package, Search, Check, ArrowRight, Cpu, Shield, Laptop, Network } from 'lucide-react';
import { PageTransition } from '../components/motion/PageTransition';
import { SectionHeader } from '../components/ui/SectionHeader';
import { TechBadge } from '../components/ui/TechBadge';
import { StaggerContainer, StaggerItem } from '../components/motion/StaggerContainer';

interface ProductsPageProps {
  onNavigate: (view: string, param?: string) => void;
  onQuickOrder: (product: Product) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigate,
  onQuickOrder
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories: string[] = [
    'ALL',
    'Computer Hardware',
    'CCTV Cameras',
    'Networking Hardware',
    'Laptops'
  ];

  const filteredProducts = productsData.filter((p) => {
    const matchesCategory =
      selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Computer Hardware':
        return <Cpu className="w-3.5 h-3.5" />;
      case 'CCTV Cameras':
        return <Shield className="w-3.5 h-3.5" />;
      case 'Networking Hardware':
        return <Network className="w-3.5 h-3.5" />;
      case 'Laptops':
        return <Laptop className="w-3.5 h-3.5" />;
      default:
        return <Package className="w-3.5 h-3.5" />;
    }
  };

  return (
    <PageTransition className="pt-32 pb-24 bg-[var(--bg)] min-h-screen text-[var(--text)]">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[var(--line)]">
          <SectionHeader
            indexTag="[ CATALOG // 2026 ]"
            badge="CERTIFIED IT PRODUCTS"
            title="Hardware & Equipment Catalog."
            highlightText=""
            description="Commercial workstations, 4K CCTV surveillance, network switches, and laptops with GST billing and on-site warranty."
            align="left"
          />

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="lrtp-btn !px-6 !py-3 !text-xs shrink-0 self-start md:self-auto"
          >
            <span>Request Bulk Enterprise Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 text-xs scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedCategory === cat
                    ? 'bg-[var(--gold)] text-[var(--btn-text)] font-bold shadow-md shadow-[var(--gold)]/20'
                    : 'bg-[var(--surface2)] text-[var(--muted)] hover:text-[var(--text)] border border-[var(--line)] hover:border-[var(--gold)]/40'
                }`}
              >
                {cat !== 'ALL' && getCategoryIcon(cat)}
                <span>{cat}</span>
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by hardware name, code, brand..."
              className="w-full bg-[var(--surface)] border border-[var(--line)] rounded-full pl-11 pr-4 py-2.5 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)] shadow-xs"
            />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <StaggerItem key={product.id}>
              <div className="flex flex-col justify-between h-full rounded-3xl bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--gold)]/50 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 group overflow-hidden">
                <div>
                  {/* Product Image Box */}
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-5 bg-[var(--surface2)] border border-[var(--line)]">
                    <img
                      src={product.image || product.images?.[0] || 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80'}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <TechBadge variant="amber" size="sm">
                        {product.category}
                      </TechBadge>
                    </div>
                    <div className="absolute top-3 right-3 bg-[var(--code-badge-bg)] backdrop-blur-xs text-[var(--gold2)] border border-[var(--line)] text-[10px] font-mono font-bold px-2 py-0.5 rounded-md">
                      {product.code}
                    </div>
                  </div>

                  {/* Brand & Name */}
                  <div className="text-[11px] font-semibold text-[var(--gold2)] tracking-wider uppercase mb-1">
                    {product.brand}
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text)] group-hover:text-[var(--gold2)] transition-colors leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-2 line-clamp-2 leading-relaxed">
                    {product.shortDescription}
                  </p>

                  {/* Key Feature Bullets */}
                  <div className="space-y-2 py-3.5 my-4 border-y border-[var(--line)] text-xs">
                    {product.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[var(--gold2)] shrink-0 mt-0.5" />
                        <div className="line-clamp-1">
                          <strong className="text-[var(--text-soft)] font-semibold">
                            {feat.title}:
                          </strong>{' '}
                          <span className="text-[var(--muted)]">{feat.metricHighlight || feat.description}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Specs & Availability */}
                  <div className="space-y-1.5 mb-5 text-[11px] text-[var(--muted)]">
                    <div className="flex justify-between items-center">
                      <span>Availability:</span>
                      <span className="font-semibold text-[var(--badge-emerald-text)] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--badge-emerald-text)] inline-block"></span>
                        {product.availability}
                      </span>
                    </div>
                    {product.warranty && (
                      <div className="flex justify-between items-center">
                        <span>Warranty:</span>
                        <span className="font-medium text-[var(--text-soft)]">
                          {product.warranty}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Pricing & Actions */}
                <div className="pt-4 border-t border-[var(--line)]">
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <div className="flex items-baseline">
                        <span className="text-2xl font-black text-[var(--gold2)] font-mono">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-[var(--muted)] ml-1">
                          / {product.unit || 'Unit'}
                        </span>
                      </div>
                      <div className="text-[10px] text-[var(--muted)] font-medium">
                        + 18% GST ({product.discountPrice ? `Bulk from ₹${product.discountPrice.toLocaleString('en-IN')}` : 'GST Input Credit Eligible'})
                      </div>
                    </div>
                    <TechBadge variant="emerald" size="sm" dot>
                      In Stock
                    </TechBadge>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigate('product-detail', product.slug)}
                      className="py-2.5 px-3 rounded-full bg-[var(--surface2)] hover:bg-[var(--surface-hover)] border border-[var(--line)] hover:border-[var(--gold)]/40 text-xs font-bold text-[var(--text-soft)] hover:text-[var(--text)] transition-colors cursor-pointer text-center"
                    >
                      Specifications
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickOrder(product)}
                      className="lrtp-btn !py-2.5 !px-3 !text-xs"
                    >
                      <span>Order Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </PageTransition>
  );
};
