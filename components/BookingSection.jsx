'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  User, 
  Mail, 
  ArrowUpRight, 
  Zap, 
  X, 
  Sparkles 
} from 'lucide-react';
import { nextStore } from '@/lib/store';

const DEFAULT_PLANS = [
  {
    id: "plan-designer-mentorship",
    badge: "For Designers",
    badgeType: "designer",
    title: "Designer Mentorship Call",
    price: "₹699",
    amount: 699,
    duration: "30 Minutes · 1:1 Call",
    description: "Personalized guidance on thumbnail designing, ideation, composition, improving design skills, portfolio building and getting clients.",
    tagline: "Get clarity and direction to grow as a designer."
  },
  {
    id: "plan-youtube-consultation",
    badge: "For YouTube Creators",
    badgeType: "creator",
    title: "YouTube Packaging Consultation",
    price: "₹999",
    amount: 999,
    duration: "30 Minutes · 1:1 Call",
    description: "Personalized guidance on thumbnail strategy, video packaging, title ideas, CTR analysis and improving your overall YouTube performance.",
    tagline: "Build better packaging and make your videos more clickable."
  }
];

const TIME_SLOTS = [
  '11:00 AM IST',
  '02:00 PM IST',
  '05:00 PM IST',
  '07:00 PM IST',
  '09:00 PM IST',
  '10:30 PM IST'
];

export default function BookingSection({ settings, plans = DEFAULT_PLANS, bookings = [], isLoadingPlans = false, onBookingSuccess }) {
  const activePlans = (plans && plans.length > 0) ? plans : DEFAULT_PLANS;
  const [selectedPlanId, setSelectedPlanId] = useState(activePlans[1]?.id || activePlans[0]?.id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [liveBookings, setLiveBookings] = useState(bookings);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    channel: '',
    topic: '',
    date: '',
    time: '07:00 PM IST'
  });
  const [loading, setLoading] = useState(false);
  const isSubmittingRef = useRef(false);
  const paymentHandledRef = useRef(false);

  const selectedPlan = activePlans.find(p => p.id === selectedPlanId) || activePlans[0];

  useEffect(() => {
    setLiveBookings(bookings);
  }, [bookings]);

  const getBookedSlotsForDate = (dateStr, list = liveBookings) => {
    if (!dateStr) return new Set();
    const booked = new Set();
    (list || []).forEach((b) => {
      if (
        b?.preferredDate === dateStr &&
        b?.preferredTime &&
        b?.paymentStatus === 'Completed'
      ) {
        booked.add(b.preferredTime);
      }
    });
    return booked;
  };

  const bookedSlotsOnSelectedDate = getBookedSlotsForDate(formData.date);

  const todayStr = (() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  })();

  useEffect(() => {
    setMounted(true);
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    setFormData(prev => ({ ...prev, date: `${yyyy}-${mm}-${dd}` }));
  }, []);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false);
      }
    };
    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  const handleOpenPlanModal = (planId) => {
    setSelectedPlanId(planId);
    setIsModalOpen(true);

    // Refresh latest bookings from Firestore so booked slots are up-to-date
    const snap = nextStore.getSnapshot();
    const currentBookings = snap?.bookings || liveBookings;
    setLiveBookings(currentBookings);

    nextStore.syncFirestore().then(() => {
      const updated = nextStore.getSnapshot();
      if (updated?.bookings) {
        setLiveBookings(updated.bookings);
        const taken = getBookedSlotsForDate(formData.date, updated.bookings);
        if (taken.has(formData.time)) {
          const nextFree = TIME_SLOTS.find((t) => !taken.has(t)) || '';
          setFormData((prev) => ({ ...prev, time: nextFree }));
        }
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current || loading) return;
    isSubmittingRef.current = true;
    paymentHandledRef.current = false;
    setLoading(true);

    const resetLock = () => {
      isSubmittingRef.current = false;
      setLoading(false);
    };

    const activeRazorpayKey =
      settings?.razorpayKeyId && !settings.razorpayKeyId.includes('placeholder')
        ? settings.razorpayKeyId
        : (process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_live_U9dxf2KRgz1RUz');

    if (typeof window === 'undefined' || !window.Razorpay || !activeRazorpayKey) {
      alert('Payment gateway is still loading. Please wait a moment and try again.');
      resetLock();
      return;
    }

    if (!formData.time || bookedSlotsOnSelectedDate.has(formData.time)) {
      alert('Please select an available time slot.');
      resetLock();
      return;
    }

    // Always create the order on the server using planId (price & slot availability verified server-side)
    let orderData;
    try {
      const orderRes = await fetch('/api/razorpay/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: selectedPlan.id,
          preferredDate: formData.date,
          preferredTime: formData.time,
          receipt: `kreatix_${selectedPlan.id}_${Date.now()}`,
        }),
      });
      orderData = await orderRes.json();
      if (!orderRes.ok || !orderData?.orderId) {
        alert(orderData?.error || 'Unable to initialize payment order. Please try again.');
        resetLock();
        return;
      }
    } catch (err) {
      alert('Network error while starting payment. Please check your connection and try again.');
      resetLock();
      return;
    }

    const bookingPayload = {
      planId: selectedPlan.id,
      planTitle: orderData.planTitle || selectedPlan.title,
      planDuration: selectedPlan.duration,
      creatorName: formData.name,
      email: formData.email,
      channelUrl: formData.channel || '',
      topic: formData.topic || 'Strategy Consultation',
      preferredDate: formData.date,
      preferredTime: formData.time,
      amount: orderData.priceDisplay || selectedPlan.price,
      status: 'New',
      paymentStatus: 'Completed',
    };

    let statusPollTimer = null;
    const stopPolling = () => {
      if (statusPollTimer) {
        clearInterval(statusPollTimer);
        statusPollTimer = null;
      }
    };

    const finalizeBooking = async ({ paymentId, orderId, amount }) => {
      stopPolling();
      bookingPayload.paymentId = paymentId;
      bookingPayload.orderId = orderId;
      bookingPayload.amount = amount || bookingPayload.amount;
      bookingPayload.paymentStatus = 'Completed';

      await nextStore.addBooking(bookingPayload);

      try {
        await fetch('/api/booking/send-confirmation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bookingPayload),
        });
      } catch (err) {
        console.warn('Email dispatch warning:', err?.message);
      }

      resetLock();
      setIsModalOpen(false);
      if (onBookingSuccess) onBookingSuccess(bookingPayload);
      setFormData({ name: '', email: '', channel: '', topic: '', date: '', time: '07:00 PM IST' });
    };

    let rzpInstance = null;

    const options = {
      key: activeRazorpayKey,
      amount: orderData.amount,
      currency: orderData.currency || 'INR',
      order_id: orderData.orderId,
      name: `${settings?.designerName || 'Kreatix'} - ${bookingPayload.planTitle}`,
      description: `${selectedPlan.duration} 1-on-1 YouTube Packaging Strategy Session`,
      image: '/logo.png',
      handler: async function (response) {
        if (paymentHandledRef.current) return;
        paymentHandledRef.current = true;
        stopPolling();

        try {
          const verifyRes = await fetch('/api/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              planId: selectedPlan.id,
            }),
          });
          const verifyData = await verifyRes.json();
          if (!verifyRes.ok || !verifyData.verified) {
            alert('Payment verification failed. Please contact support with Payment ID: ' + response.razorpay_payment_id);
            resetLock();
            return;
          }

          await finalizeBooking({
            paymentId: verifyData.paymentId || response.razorpay_payment_id,
            orderId: verifyData.orderId || response.razorpay_order_id,
            amount: verifyData.amount || bookingPayload.amount,
          });
        } catch (err) {
          alert('Network issue while verifying payment. Please contact support with Payment ID: ' + response.razorpay_payment_id);
          resetLock();
        }
      },
      modal: {
        ondismiss: function () {
          stopPolling();
          resetLock();
        },
      },
      prefill: {
        name: formData.name,
        email: formData.email,
      },
      theme: {
        color: '#50B1FF',
      },
    };

    rzpInstance = new window.Razorpay(options);
    rzpInstance.on('payment.failed', function (response) {
      stopPolling();
      resetLock();
      alert(response?.error?.description || 'Payment failed. Please try again.');
    });
    rzpInstance.open();

    // Backup poll in case Razorpay UPI QR popup stays stuck after phone payment succeeds
    statusPollTimer = setInterval(async () => {
      if (paymentHandledRef.current) {
        stopPolling();
        return;
      }
      try {
        const res = await fetch(
          `/api/razorpay/order-status?orderId=${encodeURIComponent(orderData.orderId)}&planId=${encodeURIComponent(selectedPlan.id)}`,
          { cache: 'no-store' }
        );
        if (!res.ok) return;
        const data = await res.json();
        if (data?.paid && !paymentHandledRef.current) {
          paymentHandledRef.current = true;
          stopPolling();
          try {
            if (rzpInstance && typeof rzpInstance.close === 'function') {
              rzpInstance.close();
            }
          } catch { }
          await finalizeBooking({
            paymentId: data.paymentId,
            orderId: data.orderId,
            amount: data.amount,
          });
        }
      } catch { }
    }, 4000);
  };

  return (
    <section className="booking-section" id="booking">
      <div className="container">
        
        {/* Section Header */}
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-badge">
            <Zap size={14} style={{ marginRight: 4 }} />
            1-on-1 Creator Strategy
          </span>
          <h2 className="section-title">Select Your Call Plan, <span className="highlight">Unlock Explosive CTR</span></h2>
          <p className="section-desc">Pick the ideal packaging strategy session tailored to your channel scale and upcoming releases.</p>
        </motion.div>

        {/* 2 Packages Stacked Cards as per reference */}
        <div className="packages-stacked-container">
          {isLoadingPlans ? (
            [0, 1].map((idx) => (
              <div
                key={idx}
                className="new-package-card"
                style={{ minHeight: 170, opacity: 0.7 }}
                aria-busy="true"
              >
                <div style={{ flex: 1 }}>
                  <div style={{ width: 120, height: 22, borderRadius: 999, background: '#E2E8F0', marginBottom: 14 }} />
                  <div style={{ width: '65%', height: 26, borderRadius: 8, background: '#E2E8F0', marginBottom: 12 }} />
                  <div style={{ width: '90%', height: 14, borderRadius: 6, background: '#F1F5F9', marginBottom: 8 }} />
                  <div style={{ width: '55%', height: 14, borderRadius: 6, background: '#F1F5F9' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center' }}>
                  <div style={{ width: 90, height: 34, borderRadius: 8, background: '#E2E8F0', marginBottom: 14 }} />
                  <div style={{ width: 150, height: 44, borderRadius: 12, background: '#E2E8F0' }} />
                </div>
              </div>
            ))
          ) : (
            activePlans.map((plan, idx) => {
            const isCreator = plan.badgeType === 'creator' || plan.badge?.toLowerCase().includes('creator');
            return (
              <motion.div 
                key={plan.id}
                className="new-package-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={`new-package-badge ${isCreator ? 'badge-creator' : 'badge-designer'}`}>
                  {plan.badge}
                </div>

                <h3 className="new-package-title">{plan.title}</h3>
                <div className="new-package-price">{plan.price}</div>
                <div className="new-package-meta">{plan.duration}</div>

                <p className="new-package-desc">{plan.description}</p>

                <div className="new-package-divider" />

                <div className="new-package-bottom">
                  <span className="new-package-tagline">{plan.tagline}</span>
                  <button 
                    type="button" 
                    className="new-package-cta-btn"
                    onClick={() => handleOpenPlanModal(plan.id)}
                  >
                    <span>Book 1:1 Call</span>
                    <ArrowUpRight size={15} strokeWidth={2.5} />
                  </button>
                </div>
              </motion.div>
            );
          })
          )}
        </div>

      </div>

      {/* Booking Details Popup Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            className="booking-modal-overlay"
            onClick={() => setIsModalOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <motion.div 
              className="booking-modal-container"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.93, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 20 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            >
              {/* Modal Close Button */}
              <button 
                type="button" 
                className="booking-modal-close" 
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {/* Modal Header */}
              <div className="booking-modal-header">
                <span className="booking-modal-badge">
                  <Sparkles size={13} style={{ marginRight: 4 }} />
                  Reserve Your Session
                </span>
                <h3 className="booking-modal-title">Book Your 1-on-1 Strategy Call</h3>
                <p className="booking-modal-desc">Fill in your channel details and pick your preferred time slot.</p>
              </div>

              {/* Selected Plan Banner Strip */}
              <div className="booking-modal-plan-strip">
                <div className="modal-plan-strip-left">
                  <div className="modal-live-dot"></div>
                  <div>
                    <span className="modal-plan-label">Selected Strategy Plan</span>
                    <strong className="modal-plan-name">{selectedPlan.title}</strong>
                  </div>
                </div>
                <div className="modal-plan-strip-right">
                  <span className="modal-plan-duration-badge">
                    <Clock size={12} />
                    {selectedPlan.duration}
                  </span>
                  <span className="modal-plan-price-tag">{selectedPlan.price}</span>
                </div>
              </div>

              {/* Booking Form */}
              {mounted && (
                <form onSubmit={handleSubmit} className="booking-modal-form">
                  <div className="modal-form-row">
                    <div className="modal-form-group">
                      <label className="modal-form-label" htmlFor="popup-booking-name">
                        <User size={13} className="label-icon" />
                        Your Name
                      </label>
                      <input 
                        type="text" 
                        id="popup-booking-name" 
                        className="modal-form-input" 
                        placeholder="e.g. Aryan Sharma" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required 
                      />
                    </div>

                    <div className="modal-form-group">
                      <label className="modal-form-label" htmlFor="popup-booking-email">
                        <Mail size={13} className="label-icon" />
                        Email Address (for Meet invite)
                      </label>
                      <input 
                        type="email" 
                        id="popup-booking-email" 
                        className="modal-form-input" 
                        placeholder="creator@youtube.com" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required 
                      />
                    </div>
                  </div>

                  <div className="modal-form-row">
                    <div className="modal-form-group">
                      <label className="modal-form-label" htmlFor="popup-booking-date">
                        <Calendar size={13} className="label-icon" />
                        Preferred Date
                      </label>
                      <input 
                        type="date" 
                        id="popup-booking-date" 
                        className="modal-form-input" 
                        min={todayStr}
                        value={formData.date}
                        onChange={(e) => {
                          const newDate = e.target.value;
                          const taken = getBookedSlotsForDate(newDate);
                          setFormData((prev) => ({
                            ...prev,
                            date: newDate,
                            time: taken.has(prev.time) ? (TIME_SLOTS.find((t) => !taken.has(t)) || '') : prev.time,
                          }));
                        }}
                        required 
                      />
                    </div>

                    <div className="modal-form-group">
                      <label className="modal-form-label">
                        <Clock size={13} className="label-icon" />
                        Preferred Time Slot (IST)
                      </label>
                      <div className="modal-time-slots-grid">
                        {TIME_SLOTS.map((t) => {
                          const isBooked = bookedSlotsOnSelectedDate.has(t);
                          const isSelected = !isBooked && formData.time === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              disabled={isBooked}
                              title={isBooked ? 'Already booked for this date' : t}
                              onClick={() => !isBooked && setFormData({ ...formData, time: t })}
                              className={`modal-time-slot-btn ${isSelected ? 'selected' : ''}`}
                              style={
                                isBooked
                                  ? {
                                      background: '#E2E8F0',
                                      color: '#94A3B8',
                                      borderColor: '#CBD5E1',
                                      opacity: 0.55,
                                      cursor: 'not-allowed',
                                      textDecoration: 'line-through',
                                    }
                                  : undefined
                              }
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                      {TIME_SLOTS.every((t) => bookedSlotsOnSelectedDate.has(t)) && (
                        <small style={{ color: '#DC2626', fontWeight: 600, marginTop: 6, display: 'block' }}>
                          All slots on this date are booked. Please choose another date.
                        </small>
                      )}
                    </div>
                  </div>

                  <motion.button 
                    type="submit" 
                    className="modal-submit-btn" 
                    disabled={loading || !formData.time}
                    whileHover={{ scale: 1.015, y: -2 }}
                    whileTap={{ scale: 0.985 }}
                  >
                    <span>{loading ? "Securing Slot..." : `Lock In ${selectedPlan.title} (${selectedPlan.price})`}</span>
                    <ArrowUpRight size={18} strokeWidth={2.5} />
                  </motion.button>

                  <div className="modal-guarantee-row">
                    <ShieldCheck size={16} color="#16A34A" />
                    <span>Instant Google Meet invite • 100% Actionable Strategy Guarantee</span>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
