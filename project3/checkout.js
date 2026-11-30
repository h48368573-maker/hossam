/*
  IMPORTANT:
  Set this to the shop's WhatsApp number in international format,
  digits only, without +, spaces, or dashes.
  Example format for Egypt: 20 followed by the mobile number.
*/
const WHATSAPP_NUMBER = "REPLACE_WITH_YOUR_WHATSAPP_NUMBER";
const CART_KEY = "velve_cart";

function readCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); }
  catch { return []; }
}
function renderCheckout() {
  const cart = readCart();
  const itemsEl = document.getElementById("checkoutItems");
  const totalEl = document.getElementById("checkoutTotal");
  if (!cart.length) {
    itemsEl.innerHTML = '<div class="checkout-empty">السلة فارغة حاليًا. <a href="index.html">ارجع للقائمة</a> لإضافة منتجات.</div>';
    totalEl.textContent = "0 EGP";
    return;
  }
  itemsEl.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <div><b>${escapeHtml(item.name)}</b><small>الحجم: ${escapeHtml(item.size)} × ${item.quantity}</small></div>
      <b>${item.price * item.quantity} EGP</b>
    </div>`).join("");
  const total = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  totalEl.textContent = total + " EGP";
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
document.getElementById("checkoutForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const cart = readCart();
  if (!cart.length) {
    alert("السلة فارغة. أضف منتجات أولًا.");
    return;
  }
  if (WHATSAPP_NUMBER === "REPLACE_WITH_YOUR_WHATSAPP_NUMBER") {
    alert("قبل التشغيل، افتح checkout.js وضع رقم WhatsApp الخاص بالمحل بدل REPLACE_WITH_YOUR_WHATSAPP_NUMBER.");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const notes = document.getElementById("orderNotes").value.trim();

  if (!name || !phone || !address) {
    alert("من فضلك أكمل الاسم ورقم الهاتف والعنوان.");
    return;
  }

  const total = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  const lines = [
    "مرحبًا VELVÉ، أريد تأكيد الطلب:",
    "",
    "الاسم: " + name,
    "رقم الهاتف: " + phone,
    "العنوان: " + address,
    "",
    "تفاصيل الطلب:"
  ];
  cart.forEach((item, index) => {
    lines.push(`${index + 1}) ${item.name} - ${item.size} - الكمية: ${item.quantity} - ${item.price * item.quantity} EGP`);
  });
  lines.push("", "الإجمالي: " + total + " EGP");
  if (notes) lines.push("", "ملاحظات: " + notes);
  lines.push("", "برجاء تأكيد توافر الطلب وتكلفة التوصيل.");

  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
  window.open(url, "_blank", "noopener");
});

renderCheckout();
