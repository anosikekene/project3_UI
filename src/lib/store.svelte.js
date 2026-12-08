// Shared state and actions. Listings are sample data; nothing leaves the browser.
export const CATS = ['Cooked meals', 'Bakery', 'Produce', 'Packaged', 'Dairy & eggs'];
export const ALLERGENS = ['Gluten', 'Dairy', 'Nuts', 'Eggs'];
export const ICON = { 'Cooked meals': '🍲', Bakery: '🥖', Produce: '🍎', Packaged: '🥫', 'Dairy & eggs': '🥛' };
export const HOLD = 10 * 60e3; // a reservation is held for 10 minutes
const H = 36e5;

const mk = (id, title, cat, qty, giver, dist, allergens, hours, pickup) => ({
  id, title, cat, qty, giver, dist, allergens, pickup,
  useBy: Date.now() + hours * H, status: 'available', holdEnds: 0, mine: false, byMe: false
});

export const app = $state({
  tab: 'find', maxDist: 5, avoid: [], now: Date.now(), claimId: null,
  toastText: '', toastOn: false,
  items: [
    mk(1, 'Bagels, assorted', 'Bakery', 12, 'Corner Bakery', 0.4, ['Gluten', 'Eggs'], 5, 'Today 5–7 PM'),
    mk(2, 'Rice and beans', 'Cooked meals', 8, 'Maple Street Cafe', 0.9, [], 3, 'Today 6–8 PM'),
    mk(3, 'Apples', 'Produce', 20, 'Green Basket Market', 1.6, [], 72, 'Tomorrow 9–12'),
    mk(4, 'Vegetable soup', 'Cooked meals', 10, 'Dana (neighbour)', 2.2, [], 8, 'Today 7–9 PM'),
    mk(5, 'Yogurt cups', 'Dairy & eggs', 16, 'Green Basket Market', 1.6, ['Dairy'], 30, 'Tomorrow 9–12'),
    mk(6, 'Peanut granola bars', 'Packaged', 24, 'Campus Pantry', 3.8, ['Nuts'], 200, 'Tomorrow 9–12')
  ]
});

let t;
export function toast(m) {
  app.toastText = m; app.toastOn = true;
  clearTimeout(t); t = setTimeout(() => (app.toastOn = false), 2800);
}
export const claimed = () => app.items.find((i) => i.id === app.claimId);

export function claim(id) {
  if (app.claimId !== null) return; // constraint: one reservation at a time, so food stays fair
  const i = app.items.find((x) => x.id === id);
  i.status = 'reserved'; i.holdEnds = Date.now() + HOLD; app.claimId = id;
  toast('Reserved. You have 10 minutes to pick it up.');
}
export function cancel() {
  const i = claimed(); i.status = 'available'; app.claimId = null;
  toast('Reservation cancelled. It is available to others again.');
}
export function pickedUp() {
  const i = claimed(); i.status = 'pickedup'; i.byMe = true; app.claimId = null;
  toast(`Picked up ${i.qty} servings of ${i.title}`);
}
export function post(p) {
  app.items.unshift({ ...p, id: Date.now(), giver: 'You', dist: 0, status: 'available', holdEnds: 0, mine: true, byMe: false });
  toast('Thank you for sharing! Neighbours nearby can see it now.');
}
export function simPickup(i) { i.status = 'pickedup'; toast(`A neighbour picked up your ${i.title}`); }

export const left = (i) => {
  const h = (i.useBy - app.now) / H;
  return h < 1 ? 'under 1 hour' : h < 24 ? `${Math.round(h)} hours` : `${Math.round(h / 24)} days`;
};
export const urgent = (i) => i.useBy - app.now < 4 * H;
// Community total is a sample number plus whatever is picked up in this demo
export const rescued = () => 1240 + app.items.filter((i) => i.status === 'pickedup').reduce((n, i) => n + i.qty, 0);
export const mmss = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
};

// Clock tick: drives the countdown and releases an expired reservation
setInterval(() => {
  app.now = Date.now();
  const i = claimed();
  if (i && i.holdEnds <= app.now) {
    i.status = 'available'; app.claimId = null;
    toast(`Your hold on ${i.title} ran out, so it is available again.`);
  }
}, 1000);
