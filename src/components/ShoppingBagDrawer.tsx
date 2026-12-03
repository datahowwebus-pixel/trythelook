import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BUNDLE_DISCOUNT_RATE, EditorialLook, LookProduct } from '../data/looks';
import { ProductThumbnail } from './ProductThumbnail';

export interface BagItem {
  key: string;
  lookId: string;
  lookTitle: string;
  product: LookProduct;
  size: string;
  quantity: number;
}

interface ShoppingBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  looks: EditorialLook[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export const ShoppingBagDrawer: React.FC<ShoppingBagDrawerProps> = ({
  isOpen,
  onClose,
  items,
  looks,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [orderNumber, setOrderNumber] = useState<string>('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [formError, setFormError] = useState<string>('');

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Compute 10% bundle discount for each complete look present in the bag
  const bundleDiscount = looks.reduce((discount, look) => {
    const lookProductIds = look.items.map((p) => p.id);
    const minBundleSets = Math.min(
      ...lookProductIds.map((pid) =>
        items
          .filter((bagItem) => bagItem.product.id === pid)
          .reduce((q, bagItem) => q + bagItem.quantity, 0)
      )
    );
    if (minBundleSets > 0) {
      const lookOneSetPrice = look.items.reduce((s, p) => s + p.price, 0);
      return discount + minBundleSets * lookOneSetPrice * BUNDLE_DISCOUNT_RATE;
    }
    return discount;
  }, 0);

  const finalTotal = Math.max(0, subtotal - bundleDiscount);
  const totalCount = items.reduce((s, item) => s + item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.address.trim()) {
      setFormError('Please fill in your name, email, and shipping address.');
      return;
    }
    setFormError('');
    const generatedOrder = `WL-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(generatedOrder);
    onClearBag();
    setStep('confirmed');
  };

  const handleCloseDrawer = () => {
    onClose();
    if (step === 'confirmed') {
      window.setTimeout(() => setStep('bag'), 260);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleCloseDrawer}
            className="fixed inset-0 bg-black/28 backdrop-blur-[2px]"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-[#FAF9F7] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E6E4DF] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#141414]" />
                <h2 className="text-[15px] font-medium text-[#141414]">
                  {step === 'bag'
                    ? 'Shopping Bag'
                    : step === 'checkout'
                    ? 'Express Checkout'
                    : 'Order Confirmed'}
                </h2>
                {step === 'bag' && (
                  <span className="font-mono text-[11px] text-[#83837D] tabular-nums">
                    ({totalCount})
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close bag drawer"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#5C5C58] transition-colors hover:bg-black/5 hover:text-[#141414] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'confirmed' ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#141414] text-white">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-[18px] font-medium tracking-[-0.02em] text-[#141414]">
                    Order #{orderNumber} Confirmed
                  </h3>
                  <p className="mt-2 max-w-[300px] text-[13px] leading-relaxed text-[#6E6E69]">
                    Thank you, {formData.fullName}. A receipt and dispatch tracking link have been prepared for {formData.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStep('bag');
                      onClose();
                    }}
                    className="mt-7 rounded-lg bg-[#141414] px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#272724] cursor-pointer"
                  >
                    Continue exploring looks
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E4E2DC] bg-white text-[#7A7A75]">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-[14.5px] font-medium text-[#141414]">
                    Your bag is currently empty
                  </p>
                  <p className="mt-1.5 max-w-[260px] text-[12.5px] leading-relaxed text-[#7A7A75]">
                    Select individual pieces or bundle an entire studio look to unlock 10% savings.
                  </p>
                </div>
              ) : step === 'bag' ? (
                <div className="divide-y divide-[#ECEAE4]">
                  {items.map((item) => (
                    <div key={item.key} className="flex gap-4 py-4 first:pt-0">
                      <ProductThumbnail
                        imageUrl={item.product.imageUrl}
                        alt={`${item.product.brand} ${item.product.name}`}
                        className="h-[82px] w-[72px] shrink-0"
                      />

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[10.5px] font-medium tracking-[0.08em] uppercase text-[#8A8A84] truncate">
                              {item.product.brand}
                            </p>
                            <h4 className="text-[13.5px] font-medium text-[#141414] truncate">
                              {item.product.name}
                            </h4>
                            <p className="mt-0.5 text-[11.5px] text-[#7A7A75]">
                              Size {item.size} · {item.lookTitle}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.product.name}`}
                            className="text-[#9E9D97] transition-colors hover:text-[#141414] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-md border border-[#E2E0DB] bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#5C5C58] hover:text-[#141414] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-[12px] font-medium tabular-nums text-[#141414]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#5C5C58] hover:text-[#141414] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-[13.5px] font-medium tabular-nums text-[#141414]">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    className="text-[12px] font-medium text-[#6E6E69] hover:text-[#141414] cursor-pointer"
                  >
                    ← Back to bag
                  </button>

                  {formError && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[12px] text-red-700">
                      {formError}
                    </p>
                  )}

                  <div>
                    <label className="block text-[11.5px] font-medium text-[#4C4C48]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData((d) => ({ ...d, fullName: e.target.value }))}
                      placeholder="Alex Mercer"
                      className="mt-1.5 w-full rounded-lg border border-[#DCDAD4] bg-white px-3.5 py-2.5 text-[13.5px] text-[#141414] outline-none focus:border-[#141414]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11.5px] font-medium text-[#4C4C48]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))}
                      placeholder="alex@example.com"
                      className="mt-1.5 w-full rounded-lg border border-[#DCDAD4] bg-white px-3.5 py-2.5 text-[13.5px] text-[#141414] outline-none focus:border-[#141414]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11.5px] font-medium text-[#4C4C48]">
                      Street Address
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData((d) => ({ ...d, address: e.target.value }))}
                      placeholder="412 Mercer St, Apt 4B"
                      className="mt-1.5 w-full rounded-lg border border-[#DCDAD4] bg-white px-3.5 py-2.5 text-[13.5px] text-[#141414] outline-none focus:border-[#141414]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11.5px] font-medium text-[#4C4C48]">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData((d) => ({ ...d, city: e.target.value }))}
                        placeholder="New York"
                        className="mt-1.5 w-full rounded-lg border border-[#DCDAD4] bg-white px-3.5 py-2.5 text-[13.5px] text-[#141414] outline-none focus:border-[#141414]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11.5px] font-medium text-[#4C4C48]">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.postalCode}
                        onChange={(e) => setFormData((d) => ({ ...d, postalCode: e.target.value }))}
                        placeholder="10013"
                        className="mt-1.5 w-full rounded-lg border border-[#DCDAD4] bg-white px-3.5 py-2.5 text-[13.5px] text-[#141414] outline-none focus:border-[#141414]"
                      />
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && step !== 'confirmed' && (
              <div className="border-t border-[#E6E4DF] bg-[#FAF9F7] px-6 py-5">
                <div className="space-y-1.5 text-[13px] tabular-nums">
                  <div className="flex justify-between text-[#6E6E69]">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {bundleDiscount > 0 && (
                    <div className="flex justify-between text-[#2D6A4F] font-medium">
                      <span>Complete-the-look bundle (10% off)</span>
                      <span>-${bundleDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 text-[15px] font-semibold text-[#141414]">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="group mt-4 flex h-12 w-full items-center justify-between rounded-lg bg-[#141414] px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#272724] cursor-pointer"
                  >
                    <span>Proceed to checkout</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="group mt-4 flex h-12 w-full items-center justify-between rounded-lg bg-[#141414] px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#272724] cursor-pointer"
                  >
                    <span>Place order (${finalTotal.toFixed(2)})</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
