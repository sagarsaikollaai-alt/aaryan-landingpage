import React, { useState } from 'react';
import { PRICING_PLANS } from '../data/landingData';
import { X, Check, ShieldCheck, Lock, PartyPopper, Disc as Discord, ArrowRight } from 'lucide-react';

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlanId?: string;
}

export const EnrollmentModal: React.FC<EnrollmentModalProps> = ({ isOpen, onClose, initialPlanId = 'bundle' }) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(initialPlanId);
  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('August 2026 Live Cohort (Fills Fast)');

  if (!isOpen) return null;

  const currentPlan = PRICING_PLANS.find(p => p.id === selectedPlanId) || PRICING_PLANS[1];

  const basePriceNum = parseInt(currentPlan.priceINR.replace(/[^\d]/g, ''));

  const discountAmount = discountApplied ? Math.round(basePriceNum * 0.15) : 0;
  const finalPrice = basePriceNum - discountAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (['CREATOR15', 'AARYAN15', 'EDIT50'].includes(couponCode.trim().toUpperCase())) {
      setDiscountApplied(true);
    } else {
      alert('Invalid coupon code. Try CREATOR15');
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) {
      alert('Please fill in your name and email');
      return;
    }
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-xl bg-[#0D0D0D] rounded-[20px] sm:rounded-[24px] border border-white/[0.08] overflow-hidden shadow-2xl text-left max-h-[92vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="p-4 sm:p-6 bg-[#070707] border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#D9FF00] text-black flex items-center justify-center font-bold text-xs">
              AM
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-white font-heading">
                Aaryan Media Cohort Enrollment
              </h3>
              <p className="text-[10px] sm:text-[11px] text-zinc-400">Lock your spot in the upcoming batch</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/[0.04] text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 flex-1 text-xs">
          
          {isSuccess ? (
            /* Success State */
            <div className="text-center py-8 space-y-6">
              <div className="w-14 h-14 rounded-full bg-[#D9FF00]/10 text-[#D9FF00] flex items-center justify-center mx-auto border border-[#D9FF00]/20">
                <PartyPopper className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-extrabold text-white font-heading">
                Welcome to the Cohort, {fullName}!
              </h3>
              <p className="text-zinc-300 max-w-md mx-auto text-xs leading-relaxed font-normal">
                Your payment was successful and your seat is reserved. Check your inbox at <span className="text-[#D9FF00] font-semibold">{email}</span> for dashboard credentials.
              </p>

              <div className="p-4 rounded-[16px] bg-white/[0.02] border border-white/[0.08] max-w-md mx-auto space-y-3">
                <p className="font-bold text-white text-xs">Join Private Discord</p>
                <a
                  href="https://discord.gg"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full accent-btn py-3 rounded-full font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Discord className="w-4 h-4" />
                  <span>Join Discord Community</span>
                </a>
              </div>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handleSubmitOrder} className="space-y-5">
              
              {/* Select Plan */}
              <div>
                <label className="block font-bold text-white uppercase text-[10px] tracking-wider mb-2">1. Select Tier</label>
                <div className="grid grid-cols-3 gap-2.5">
                  {PRICING_PLANS.map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`p-3 rounded-[16px] border text-left transition-all cursor-pointer ${
                        selectedPlanId === plan.id
                          ? 'bg-white/[0.06] border-[#D9FF00] text-white'
                          : 'bg-white/[0.02] border-white/[0.06] text-zinc-400 hover:text-white'
                      }`}
                    >
                      <p className="font-bold uppercase text-[10px]">{plan.name}</p>
                      <p className="text-xs font-bold text-[#D9FF00] mt-1">
                        {plan.priceINR}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Batch */}
              <div>
                <label className="block font-bold text-white uppercase text-[10px] tracking-wider mb-2">2. Choose Batch</label>
                <select
                  value={selectedBatch}
                  onChange={(e) => setSelectedBatch(e.target.value)}
                  className="w-full bg-[#121218] border border-white/[0.08] rounded-[12px] p-3 text-xs text-white focus:outline-none focus:border-[#D9FF00]"
                >
                  <option>August 2026 Live Cohort (Fills Fast)</option>
                  <option>September 2026 Live Cohort</option>
                </select>
              </div>

              {/* User Details */}
              <div className="space-y-2.5">
                <label className="block font-bold text-white uppercase text-[10px] tracking-wider">3. Your Information</label>
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#121218] border border-white/[0.08] rounded-[12px] p-3 text-xs text-white focus:outline-none focus:border-[#D9FF00]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#121218] border border-white/[0.08] rounded-[12px] p-3 text-xs text-white focus:outline-none focus:border-[#D9FF00]"
                  />
                  <input
                    type="tel"
                    placeholder="WhatsApp Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#121218] border border-white/[0.08] rounded-[12px] p-3 text-xs text-white focus:outline-none focus:border-[#D9FF00]"
                  />
                </div>
              </div>

              {/* Coupon code */}
              <div>
                <label className="block font-bold text-white uppercase text-[10px] tracking-wider mb-2">Coupon Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Try 'CREATOR15'"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 bg-[#121218] border border-white/[0.08] rounded-[12px] p-2.5 text-xs text-white uppercase"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-[12px] font-bold uppercase transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {discountApplied && (
                  <p className="text-[11px] text-[#D9FF00] mt-1 font-semibold flex items-center gap-1">
                    <Check className="w-3 h-3" /> 15% Discount Applied!
                  </p>
                )}
              </div>

              {/* Order Summary */}
              <div className="p-4 rounded-[16px] bg-white/[0.02] border border-white/[0.08] space-y-2">
                <div className="flex items-center justify-between text-zinc-400">
                  <span>Selected Tier ({currentPlan.name}):</span>
                  <span>₹{basePriceNum.toLocaleString()}</span>
                </div>
                {discountApplied && (
                  <div className="flex items-center justify-between text-[#D9FF00]">
                    <span>Coupon Discount (15%):</span>
                    <span>-₹{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-white font-extrabold text-sm pt-2 border-t border-white/[0.06]">
                  <span>Total Payable:</span>
                  <span className="text-[#D9FF00]">₹{finalPrice.toLocaleString()}</span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full accent-btn py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>Complete Payment & Join Cohort</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D9FF00]" />
                <span>Encrypted 256-Bit SSL Checkout • Instant Digital Access</span>
              </div>

              {/* Digital Product Disclosure & Delivery Terms */}
              <div className="p-3 rounded-[14px] bg-white/[0.02] border border-white/[0.06] text-[10px] text-zinc-400 space-y-1">
                <p className="font-semibold text-zinc-300">Digital Educational Product Terms:</p>
                <ul className="list-disc pl-4 space-y-0.5 text-zinc-400">
                  <li>Instant electronic access to course portal delivered via registered email.</li>
                  <li>Includes Lifetime Access, Telugu/English instruction &amp; Certificate of Completion.</li>
                  <li>Covered by 7-Day Refund Policy • Customer Support: contact@aaryanmedia.com</li>
                </ul>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};

