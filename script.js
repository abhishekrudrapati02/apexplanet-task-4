// ----- Notes saved with localStorage -----
const noteForm = document.getElementById("noteForm");
const noteInput = document.getElementById("noteInput");
const noteList = document.getElementById("noteList");
let notes = [];
try { notes = JSON.parse(localStorage.getItem("notes")) || []; } catch (e) { notes = []; }

function saveAndShow() {
  localStorage.setItem("notes", JSON.stringify(notes));
  noteList.innerHTML = "";
  notes.forEach(function (text, i) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const btn = document.createElement("button");
    span.textContent = text;
    btn.type = "button";
    btn.textContent = "Delete";
    btn.addEventListener("click", function () { notes.splice(i, 1); saveAndShow(); });
    li.append(span, btn);
    noteList.appendChild(li);
  });
  document.getElementById("noteCount").textContent = notes.length ? "Saved notes: " + notes.length : "No notes yet. Add your first one!";
}

noteForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = noteInput.value.trim();
  if (!text) return;
  notes.push(text);
  noteInput.value = "";
  saveAndShow();
});
saveAndShow();

// ----- Product filtering and sorting -----
const products = [
  { name: "Headphones", category: "Electronics", price: 1499, rating: 4.3 },
  { name: "Keyboard", category: "Electronics", price: 899, rating: 4.0 },
  { name: "Notebook Set", category: "Stationery", price: 199, rating: 4.6 },
  { name: "Gel Pens", category: "Stationery", price: 120, rating: 4.1 },
  { name: "Backpack", category: "Accessories", price: 999, rating: 4.5 },
  { name: "Water Bottle", category: "Accessories", price: 349, rating: 3.9 }
];
const category = document.getElementById("category");
const maxPrice = document.getElementById("maxPrice");
const sort = document.getElementById("sort");
const productList = document.getElementById("productList");

const icons = { "Headphones": "🎧", "Keyboard": "⌨️", "Notebook Set": "📒", "Gel Pens": "🖊️", "Backpack": "🎒", "Water Bottle": "🧴" };

function showProducts() {
  const list = products.filter(function (p) {
    return (category.value === "All" || p.category === category.value) && p.price <= Number(maxPrice.value);
  });
  list.sort(function (a, b) {
    if (sort.value === "low") return a.price - b.price;
    if (sort.value === "high") return b.price - a.price;
    return b.rating - a.rating;
  });
  productList.innerHTML = list.map(function (p) {
    return '<div class="card"><div class="icon">' + icons[p.name] + '</div><h3>' + p.name + '</h3><p>' + p.category + '</p><p>₹' + p.price + ' · ★ ' + p.rating + '</p></div>';
  }).join("") || "<p>No products found.</p>";
  document.getElementById("resultCount").textContent = "Showing " + list.length + " of " + products.length + " products";
}
[category, maxPrice, sort].forEach(function (el) { el.addEventListener("change", showProducts); });
showProducts();

// ----- Dark / light mode (remembered) -----
const themeBtn = document.getElementById("themeBtn");
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "☀️ Light" : "🌙 Dark";
  localStorage.setItem("theme", dark ? "dark" : "light");
}
themeBtn.addEventListener("click", function () {
  setTheme(!document.body.classList.contains("dark"));
});
setTheme(localStorage.getItem("theme") === "dark");
