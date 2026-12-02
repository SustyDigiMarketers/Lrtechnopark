import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { productsData } from '../../data/productsData';
import { Product } from '../../types';

interface FeaturedProductsSectionProps {
  onNavigate: (view: string, param?: string) => void;
  onQuickOrder?: (product: Product) => void;
  onOpenEnquiry: (productName: string) => void;
}

export const FeaturedProductsSection: React.FC<FeaturedProductsSectionProps> = ({
  onNavigate,
  onOpenEnquiry
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filterTabs = [
    'All',
    'Laptops',
    'Desktops',
    'Switches',
    'Networking',
    'CCTV'
  ];

  // Representative 8 items for balanced 4x2 grid when "All" is selected
  const curatedAllIds = [
    'lap-03',
    'lap-01',
    'hw-01',
    'hw-02',
    'net-01',
    'net-02',
    'net-03',
    'cctv-01'
  ];

  const filteredProducts = productsData.filter((p) => {
    if (selectedCategory === 'All') return curatedAllIds.includes(p.id);
    if (selectedCategory === 'Laptops') return p.category === 'Laptops' || p.name.toLowerCase().includes('laptop');
    if (selectedCategory === 'Desktops') return p.category === 'Computer Hardware' || p.name.toLowerCase().includes('desktop');
    if (selectedCategory === 'Switches') return p.name.toLowerCase().includes('switch');
    if (selectedCategory === 'Networking') return p.category === 'Networking Hardware' || p.name.toLowerCase().includes('network') || p.name.toLowerCase().includes('wi-fi');
    if (selectedCategory === 'CCTV') return p.category === 'CCTV Cameras' || p.name.toLowerCase().includes('cctv') || p.name.toLowerCase().includes('camera');
    return true;
  });

  // Sort curated "All" items in balanced order
  const displayProducts =
    selectedCategory === 'All'
      ? [...filteredProducts].sort(
          (a, b) => curatedAllIds.indexOf(a.id) - curatedAllIds.indexOf(b.id)
        )
      : filteredProducts.slice(0, 8);

  return (
    <section id="products" className="lrtp-section text-[var(--text)]">
      <div className="lrtp-wrap">
        {/* Header + View All Catalog link */}
        <div className="flex flex-col min-[1001px]:flex-row min-[1001px]:items-end justify-between gap-6 mb-[38px]">
          <div className="lrtp-head !mb-0">
            <div className="lrtp-eyebrow">Products</div>
            <h2>IT &amp; networking products.</h2>
            <p>
              Customers can browse categories, see indicative prices and request a quotation. Prices should be updated by your team before publishing because market prices change.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="self-start min-[1001px]:self-auto lrtp-btn-ghost shrink-0 text-[13px]"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Bar */}
        <div className="flex gap-[10px] flex-wrap mb-[25px]">
          {filterTabs.map((tab) => {
            const isActive = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedCategory(tab)}
                className={`border rounded-full px-[14px] py-[9px] text-[13px] font-medium cursor-pointer transition-colors ${
                  isActive
                    ? 'border-[var(--gold)] text-[var(--gold2)] bg-[var(--surface-card)] font-bold'
                    : 'border-[var(--line)] bg-[var(--surface-card)] text-[var(--text-soft)] hover:border-[var(--gold)] hover:text-[var(--gold2)]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* 4-Column Desktop Product Grid (3 on tablet <=1000px, 1 on mobile <=650px) */}
        <div className="grid grid-cols-4 max-[1000px]:grid-cols-3 max-[650px]:grid-cols-1 gap-[15px]">
          {displayProducts.map((product) => {
            const indicativePrice = product.discountPrice || product.price;
            const specSummary = product.specs
              ? product.specs
                  .slice(1, 3)
                  .map((s) => s.value.split('(')[0].trim())
                  .join(' • ')
              : product.shortDescription;

            return (
              <div
                key={product.id}
                className="border border-[var(--line)] rounded-[20px] bg-[var(--surface)] overflow-hidden flex flex-col justify-between group hover:border-[var(--card-hover-border)] transition-colors"
              >
                <div className="flex-1 flex flex-col">
                  {/* Image Container (150px height matching reference) */}
                  <div className="relative h-[150px] bg-gradient-to-br from-[var(--surface2)] to-[var(--surface)] overflow-hidden border-b border-[var(--line)] shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-[var(--code-badge-bg)] border border-[var(--line)] text-[10px] font-mono text-[var(--gold2)] font-semibold backdrop-blur-xs">
                      {product.code}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-[18px] pb-0 flex-1 flex flex-col">
                    <h3 className="text-[17px] font-bold text-[var(--text)] group-hover:text-[var(--gold2)] transition-colors m-0 mb-[7px] leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-[var(--muted)] text-[13px] leading-[1.45] line-clamp-2 overflow-hidden m-0">
                      {specSummary}
                    </p>
                    <div className="mt-auto pt-[13px]">
                      <div className="text-[22px] font-black text-[var(--gold2)] mb-[4px]">
                        From ₹{indicativePrice.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[12px] text-[var(--muted)]">
                        Indicative starting price • final quote on request
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-[18px] pt-[12px]">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(product.name)}
                    className="lrtp-btn w-full"
                  >
                    Get Quote
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('product-detail', product.slug)}
                    className="w-full mt-2 text-center text-[12px] font-medium text-[var(--muted)] hover:text-[var(--gold2)] transition-colors cursor-pointer py-1"
                  >
                    View Specs &amp; Order →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
