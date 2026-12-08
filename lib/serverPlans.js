import { db, isFirebaseOnline, collection, getDocs } from '@/lib/firebase';
import { INITIAL_DATA } from '@/lib/store';

export async function getAuthoritativePlan(planId) {
  if (!planId || typeof planId !== 'string') return null;

  let plans = [...(INITIAL_DATA.strategyPlans || [])];

  if (isFirebaseOnline && db) {
    try {
      const snapshot = await getDocs(collection(db, 'strategyPlans'));
      if (!snapshot.empty) {
        const remotePlans = [];
        snapshot.forEach((docSnap) => remotePlans.push({ id: docSnap.id, ...docSnap.data() }));
        // Merge remote plans over defaults by id
        remotePlans.forEach((rp) => {
          const idx = plans.findIndex((p) => p.id === rp.id);
          if (idx !== -1) plans[idx] = rp;
          else plans.push(rp);
        });
      }
    } catch (err) {
      console.warn('Server plan lookup fallback:', err?.message);
    }
  }

  const plan = plans.find((p) => p.id === planId);
  if (!plan) return null;

  const parsedPrice = Number(String(plan.price || '').replace(/[^0-9.]/g, ''));
  const amountInRupees = parsedPrice > 0 ? parsedPrice : Number(plan.amount) || 0;
  if (!amountInRupees || amountInRupees <= 0) return null;

  return {
    id: plan.id,
    title: plan.title,
    duration: plan.duration,
    price: plan.price || `₹${amountInRupees}`,
    amountInRupees,
    amountInPaise: Math.round(amountInRupees * 100),
  };
}
