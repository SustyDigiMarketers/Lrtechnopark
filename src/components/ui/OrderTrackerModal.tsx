import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, CheckCircle2, Clock, PackageCheck, AlertCircle, ShieldCheck, Printer, Truck } from 'lucide-react';
import { Order, OrderStatus } from '../../types';
import { useOrders } from '../../context/OrderContext';
import { TechBadge } from './TechBadge';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialOrderId?: string;
}

const ORDER_STEPS: { status: OrderStatus; label: string; description: string }[] = [
  { status: 'SUBMITTED', label: 'Order Transmitted', description: 'Procurement PO logged and validated by LR Operations Gateway.' },
  { status: 'UNDER_REVIEW', label: 'Engineering Sizing', description: 'Technical team validating hardware Bill of Materials (BOM) & compatibility.' },
  { status: 'APPROVED', label: 'Procurement Cleared', description: 'Commercial terms, GST invoice generation, and warehouse allocation confirmed.' },
  { status: 'PROCESSING', label: 'Staging & Burn-In Testing', description: 'Firmware flashing, optical telemetry staging, and 24-hour hardware burn-in.' },
  { status: 'COMPLETED', label: 'Dispatched & Commissioned', description: 'Insured freight dispatched with tracking ID and on-site warranty activated.' }
];

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({ isOpen, onClose, initialOrderId = '' }) => {
  const { fetchOrderById } = useOrders();
  const [searchId, setSearchId] = useState(initialOrderId);
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  React.useEffect(() => {
    if (initialOrderId) {
      setSearchId(initialOrderId);
      fetchOrderById(initialOrderId).then((o) => {
        if (o) setSearchedOrder(o);
      });
    }
  }, [initialOrderId, fetchOrderById]);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchId.trim()) return;

    setIsSearching(true);
    setErrorMsg('');
    try {
      const order = await fetchOrderById(searchId.trim());
      if (order) {
        setSearchedOrder(order);
      } else {
        setSearchedOrder(null);
        setErrorMsg(`No order found matching "${searchId.trim()}". Please verify your Order Reference ID (e.g. LRTP-2026-000101).`);
      }
    } catch {
      setErrorMsg('Failed to connect to tracking API.');
    } finally {
      setIsSearching(false);
    }
  };

  const getStepStatus = (stepStatus: OrderStatus, currentStatus: OrderStatus) => {
    const statusOrder: OrderStatus[] = ['SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'PROCESSING', 'COMPLETED'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const stepIndex = statusOrder.indexOf(stepStatus);

    if (currentStatus === 'CANCELLED' || currentStatus === 'REJECTED') {
      return 'error';
    }
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'pending';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--modal-backdrop)] backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            className="relative w-full max-w-3xl rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-2xl overflow-hidden z-10 my-8 text-[var(--text)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-7 py-5 border-b border-[var(--line)] bg-[var(--surface2)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--surface)] border border-[var(--line)] flex items-center justify-center text-[var(--gold2)]">
                  <PackageCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--text)]">Live Hardware Order &amp; Staging Tracking</h3>
                  <p className="text-xs text-[var(--muted)] mt-0.5">Real-time status synced with Google Sheets &amp; Logistics Dispatch</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-[var(--muted)] hover:text-[var(--text)] p-1.5 rounded-full hover:bg-[var(--surface)] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-7 space-y-6 max-h-[75vh] overflow-y-auto">
              {/* Search Form */}
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
                  <input
                    type="text"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    placeholder="Enter Order Reference ID (e.g. LRTP-2026-000101)..."
                    className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-full pl-10 pr-4 py-3 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)] font-mono"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSearching || !searchId.trim()}
                  className="lrtp-btn !py-3 !px-6 !text-xs disabled:opacity-50 shrink-0"
                >
                  {isSearching ? <Clock className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                  <span>Track Pipeline</span>
                </button>
              </form>

              {/* Sample Quick Lookup Pills */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)] font-medium">
                <span>Sample orders to test:</span>
                {['LRTP-2026-000101', 'LRTP-2026-000102', 'LRTP-2026-000103'].map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setSearchId(id);
                      fetchOrderById(id).then((o) => setSearchedOrder(o));
                    }}
                    className="px-3 py-1 rounded-full bg-[var(--surface2)] hover:bg-[var(--surface-hover)] text-[var(--gold2)] font-mono text-[11px] font-bold border border-[var(--line)] transition-colors cursor-pointer"
                  >
                    {id}
                  </button>
                ))}
              </div>

              {/* Error Message */}
              {errorMsg && (
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0 text-rose-500 mt-0.5" />
                  <div>
                    <p className="font-bold">Order Not Found</p>
                    <p className="text-xs mt-0.5">{errorMsg}</p>
                  </div>
                </div>
              )}

              {/* Order Result Card */}
              {searchedOrder && (
                <div className="space-y-6 pt-2">
                  {/* Summary Bar */}
                  <div className="p-5 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-base font-bold font-mono text-[var(--text)]">{searchedOrder.id}</span>
                        <TechBadge
                          variant={
                            searchedOrder.status === 'COMPLETED'
                              ? 'emerald'
                              : searchedOrder.status === 'PROCESSING'
                              ? 'amber'
                              : 'slate'
                          }
                          size="sm"
                        >
                          {searchedOrder.status.replace('_', ' ')}
                        </TechBadge>
                      </div>
                      <p className="text-xs text-[var(--muted)] mt-1 font-normal">
                        Client: <strong className="text-[var(--text)]">{searchedOrder.companyName}</strong> ({searchedOrder.customerName})
                      </p>
                    </div>

                    <div className="text-left sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-[var(--line)]">
                      <div className="text-xs text-[var(--muted)] font-mono">Total (Incl. GST)</div>
                      <div className="text-lg font-black font-mono text-[var(--gold2)]">₹{searchedOrder.total.toLocaleString('en-IN')}</div>
                      <div className="text-[11px] text-[var(--muted)] mt-0.5 font-mono">PO: {searchedOrder.purchaseOrderNumber || 'Standard'}</div>
                    </div>
                  </div>

                  {/* Logistics Tracking Bar */}
                  <div className="p-4 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--text-soft)]">
                    <div className="flex items-center gap-2.5">
                      <Truck className="w-4 h-4 text-[var(--gold)]" />
                      <span>Logistics: <strong className="text-[var(--text)]">{searchedOrder.courierPartner || 'Blue Dart Apex'}</strong> &bull; Tracking #: <span className="font-mono font-bold text-[var(--gold2)]">{searchedOrder.dispatchTrackingNumber || 'BDT-883920194-IN'}</span></span>
                    </div>
                    <div className="text-[11px] font-mono text-[var(--muted)]">
                      Destination: {searchedOrder.shippingAddress || 'Chennai Campus'}
                    </div>
                  </div>

                  {/* Step Timeline */}
                  <div className="space-y-3">
                    <h4 className="text-xs uppercase tracking-wider text-[var(--muted)] font-mono font-bold">
                      Fulfillment &amp; Staging Pipeline
                    </h4>
                    <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[var(--line)]">
                      {ORDER_STEPS.map((step, idx) => {
                        const stepState = getStepStatus(step.status, searchedOrder.status);
                        return (
                          <div key={step.status} className="relative flex items-start gap-4">
                            <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                              stepState === 'completed' ? 'bg-emerald-500 text-slate-950' :
                              stepState === 'current' ? 'bg-[var(--gold)] text-[var(--btn-text)] ring-4 ring-[var(--gold)]/20' :
                              'bg-[var(--surface2)] border border-[var(--line)] text-[var(--muted)]'
                            }`}>
                              {stepState === 'completed' ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                            </div>

                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className={`text-xs font-bold ${
                                  stepState === 'completed' || stepState === 'current' ? 'text-[var(--text)]' : 'text-[var(--muted)]'
                                }`}>
                                  {step.label}
                                </span>
                                {stepState === 'current' && (
                                  <TechBadge variant="amber" size="sm">
                                    CURRENT STAGE
                                  </TechBadge>
                                )}
                              </div>
                              <p className="text-xs mt-0.5 text-[var(--muted)]">
                                {step.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Items in this Order */}
                  <div className="space-y-3">
                    <h4 className="text-xs uppercase tracking-wider text-[var(--muted)] font-mono font-bold">
                      Hardware Units &amp; Staging Configuration
                    </h4>
                    <div className="space-y-2">
                      {searchedOrder.items.map((item, i) => (
                        <div key={i} className="p-4 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] flex items-center justify-between text-xs">
                          <div>
                            <div className="font-bold text-[var(--text)] text-sm">{item.productName}</div>
                            <div className="text-[var(--muted)] text-xs mt-0.5">
                              Code: <span className="font-mono text-[var(--gold2)] font-semibold">{item.productCode}</span> &bull; {item.deploymentTier?.replace(/_/g, ' ')}
                            </div>
                            {item.configurationNotes && (
                              <div className="text-[11px] text-[var(--muted)] italic mt-1 font-normal">&ldquo;{item.configurationNotes}&rdquo;</div>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="font-mono font-bold text-[var(--text)]">Qty: {item.quantity}</div>
                            <div className="text-xs font-mono text-[var(--gold2)]">₹{item.totalPrice.toLocaleString('en-IN')}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational status */}
                  <div className="p-4 rounded-2xl bg-[var(--badge-emerald-bg)] border border-[var(--badge-emerald-border)] flex items-center justify-between text-xs text-[var(--badge-emerald-text)]">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" />
                      <span className="font-medium">3-Year On-Site OEM Hardware Warranty Active</span>
                    </div>
                    <TechBadge variant="emerald" size="sm" dot>
                      LIVE
                    </TechBadge>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-7 py-4 border-t border-[var(--line)] bg-[var(--surface2)] text-xs text-[var(--muted)]">
              <span>Procurement Hotline: <strong className="text-[var(--text)] font-mono">+91 84894 62856</strong></span>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-full bg-[var(--surface)] hover:bg-[var(--surface-hover)] border border-[var(--line)] text-[var(--text-soft)] hover:text-[var(--text)] font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
