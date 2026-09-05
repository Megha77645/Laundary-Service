/* =========================================================
   CONFIG — fill these in with your own EmailJS credentials.
   Sign up free at https://www.emailjs.com, create an email
   service + template, then paste the three IDs below.
   The template should accept variables: to_email, customer_name,
   customer_email, customer_phone, order_items, order_total.
   ========================================================= */
const EMAILJS_PUBLIC_KEY  = "fD-ZGcDzTDPfdRSWJ";
const EMAILJS_SERVICE_ID  = "service_zj2q8a4";
const EMAILJS_TEMPLATE_ID = "template_zlrg1fn";
const OWNER_EMAIL          = "meghagupta3569@gmail.com"; // where the order notification goes

if (window.emailjs && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

/* ---------- Data ---------- */
const SERVICES = [
  { id: 1, name: "Wash & Fold",      price: 99,  desc: "Everyday loads, washed, dried and folded." },
  { id: 2, name: "Dry Cleaning",     price: 199, desc: "Delicate and formal wear, professionally cleaned." },
  { id: 3, name: "Ironing & Press",  price: 49,  desc: "Crisp, wrinkle-free finish on any garment." },
  { id: 4, name: "Shoe Cleaning",    price: 149, desc: "Deep clean and deodorising for sneakers & shoes." },
  { id: 5, name: "Curtain Cleaning", price: 299, desc: "Full curtain wash, sized for home or office." },
  { id: 6, name: "Blanket & Quilt",  price: 249, desc: "Heavy-fabric wash for blankets, quilts and duvets." },
];

const cart = {}; // { serviceId: qty }

/* ---------- Render service list (ticket rows) ---------- */
const serviceListEl = document.getElementById("serviceList");

function iconFor(id){
  const paths = {
    1: '<path d="M6 6h10v11a1 1 0 01-1 1H7a1 1 0 01-1-1V6z" stroke="#1F3B54" stroke-width="1.3" fill="none"/><circle cx="11" cy="12" r="3" stroke="#1F3B54" stroke-width="1.3" fill="none"/>',
    2: '<path d="M8 4l3 2 3-2M9 6v13M13 6v13M6 19h10" stroke="#1F3B54" stroke-width="1.3" stroke-linecap="round" fill="none"/>',
    3: '<path d="M4 16h14M6 16V9l5-4 5 4v7" stroke="#1F3B54" stroke-width="1.3" fill="none" stroke-linecap="round"/>',
    4: '<path d="M3 16c0-2 2-3 5-3l6-4c2-1 5 0 5 3v2a2 2 0 01-2 2H4a1 1 0 01-1-1z" stroke="#1F3B54" stroke-width="1.3" fill="none"/>',
    5: '<path d="M5 4v14M15 4v14M5 6c3 2 7 2 10 0M5 12c3 2 7 2 10 0" stroke="#1F3B54" stroke-width="1.3" fill="none" stroke-linecap="round"/>',
    6: '<rect x="4" y="6" width="12" height="10" rx="2" stroke="#1F3B54" stroke-width="1.3" fill="none"/><path d="M4 10h12" stroke="#1F3B54" stroke-width="1.3"/>',
  };
  return paths[id] || paths[1];
}

function renderServices(){
  serviceListEl.innerHTML = SERVICES.map(s => {
    const qty = cart[s.id] || 0;
    return `
      <div class="ticket" data-id="${s.id}">
        <div class="ticket-icon"><svg width="20" height="20" viewBox="0 0 20 20">${iconFor(s.id)}</svg></div>
        <div class="ticket-info">
          <div class="name">${s.name}${qty ? ` <span style="color:#3E7CA6;font-weight:600;">× ${qty}</span>` : ""}</div>
          <div class="desc">${s.desc}</div>
        </div>
        <div class="ticket-stub">
          <div class="ticket-price">₹${s.price}</div>
          <div class="ticket-actions">
            <button class="pill-btn remove" data-action="remove" data-id="${s.id}" ${qty === 0 ? "disabled" : ""}>Remove Now</button>
            <button class="pill-btn add" data-action="add" data-id="${s.id}">Add Items</button>
          </div>
        </div>
      </div>`;
  }).join("");
}

/* ---------- Cart rendering ---------- */
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");

function renderCart(){
  const ids = Object.keys(cart).filter(id => cart[id] > 0);
  if (ids.length === 0){
    cartItemsEl.innerHTML = `<div class="cart-empty" id="cartEmpty">No items added yet — pick a service to get started.</div>`;
    cartTotalEl.textContent = "₹0";
    return;
  }
  let total = 0;
  cartItemsEl.innerHTML = ids.map(id => {
    const svc = SERVICES.find(s => s.id === Number(id));
    const qty = cart[id];
    const lineTotal = svc.price * qty;
    total += lineTotal;
    return `
      <div class="cart-row">
        <span>${svc.name}<span class="qty">× ${qty}</span></span>
        <span>₹${lineTotal}</span>
      </div>`;
  }).join("");
  cartTotalEl.textContent = `₹${total}`;
}

function getCartSummary(){
  const ids = Object.keys(cart).filter(id => cart[id] > 0);
  let total = 0;
  const lines = ids.map(id => {
    const svc = SERVICES.find(s => s.id === Number(id));
    const qty = cart[id];
    total += svc.price * qty;
    return `${svc.name} x${qty} - ₹${svc.price * qty}`;
  });
  return { lines, total };
}

serviceListEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;
  if (action === "add"){
    cart[id] = (cart[id] || 0) + 1;
  } else if (action === "remove"){
    if (cart[id]) {
      cart[id] -= 1;
      if (cart[id] <= 0) delete cart[id];
    }
  }
  renderServices();
  renderCart();
});

renderServices();
renderCart();

// /* ---------- Hero CTA scroll ---------- */
// document.getElementById("heroCta").addEventListener("click", () => {
//   document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
// });
/* ---------- Hero CTA scroll ---------- */
const heroCta = document.getElementById("heroCta");
if (heroCta) {
  heroCta.addEventListener("click", () => {
    const bookingSection = document.getElementById("booking");
    if (bookingSection) bookingSection.scrollIntoView({ behavior: "smooth" });
  });
}

// /* ---------- Mobile nav toggle ---------- */
// const navToggle = document.getElementById("navToggle");
// const navLinks = document.getElementById("navLinks");
// navToggle.addEventListener("click", () => {
//   const open = navLinks.classList.toggle("open");
//   navToggle.setAttribute("aria-expanded", open);
// });
// navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
//   navLinks.classList.remove("open");
//   navToggle.setAttribute("aria-expanded", false);
// }));
/* ---------- Mobile nav toggle ---------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
  });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", false);
  }));
} else {
  console.warn("Nav toggle elements not found — mobile menu button will not work, but the rest of the app will still run.");
}

/* ---------- Booking form + EmailJS ---------- */
const bookingForm = document.getElementById("bookingForm");
const bookNowBtn = document.getElementById("bookNowBtn");
const confirmMsg = document.getElementById("confirmMsg");

function validateField(input, fieldWrap, test){
  const ok = test(input.value.trim());
  fieldWrap.classList.toggle("error", !ok);
  return ok;
}

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  confirmMsg.classList.remove("show");

  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");

  const nameOk = validateField(fullName, document.getElementById("fieldName"), v => v.length > 1);
  const emailOk = validateField(email, document.getElementById("fieldEmail"), v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  const phoneOk = validateField(phone, document.getElementById("fieldPhone"), v => /^\d{10}$/.test(v.replace(/\D/g,"")));

  const { lines, total } = getCartSummary();
  if (lines.length === 0){
    alert("Add at least one service to your basket before booking.");
    return;
  }
  if (!nameOk || !emailOk || !phoneOk) return;

  const orderDetails = {
    to_email: OWNER_EMAIL,
    customer_name: fullName.value.trim(),
    customer_email: email.value.trim(),
    customer_phone: phone.value.trim(),
    order_items: lines.join("\n"),
    order_total: `₹${total}`,
  };

  bookNowBtn.disabled = true;
  bookNowBtn.textContent = "Booking…";

  const finish = () => {
    bookNowBtn.disabled = false;
    bookNowBtn.textContent = "Book Now";
    confirmMsg.classList.add("show");
    bookingForm.reset();
    Object.keys(cart).forEach(k => delete cart[k]);
    renderServices();
    renderCart();
    // Hide the confirmation message automatically after 5 seconds
  setTimeout(() => {
    confirmMsg.classList.remove("show");
  }, 5000);
  };

  if (window.emailjs && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY"){
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, orderDetails)
      .then(finish)
      .catch((err) => {
        console.error("EmailJS error:", err);
        alert("We couldn't send the confirmation email, but your booking details are ready below. Please try again in a moment.");
        bookNowBtn.disabled = false;
        bookNowBtn.textContent = "Book Now";
      });
  } else {
    // EmailJS not configured yet — log the order and still confirm for demo purposes.
    console.log("Order details (EmailJS not configured):", orderDetails);
    finish();
  }
});

/* ---------- Newsletter ---------- */
const newsletterForm = document.getElementById("newsletterForm");
const newsMsg = document.getElementById("newsMsg");
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("newsName").value.trim();
  const email = document.getElementById("newsEmail").value.trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
  newsMsg.classList.add("show");
  newsletterForm.reset();
});
