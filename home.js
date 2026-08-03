/* ---------- Dataset ---------- */
const groceryItems = [
    { product_id: 1, product_name: "Dried Mangoes (200g)", product_price: 180 },
    { product_id: 2, product_name: "Banana Chips (200g)", product_price: 120 },
    { product_id: 3, product_name: "Tablea Chocolate (250g)", product_price: 200 },
    { product_id: 4, product_name: "Coconut Oil (500ml)", product_price: 180 },
    { product_id: 5, product_name: "Mango Jam (250g)", product_price: 160 },
    { product_id: 6, product_name: "Peanut Brittle (200g)", product_price: 150 },
    { product_id: 7, product_name: "Cashew Nuts (250g)", product_price: 280 },
    { product_id: 8, product_name: "Philippine Coffee Beans (250g)", product_price: 320 },
    { product_id: 9, product_name: "Native Vinegar (500ml)", product_price: 120 },
    { product_id: 10, product_name: "Philippine Honey (250ml)", product_price: 250 },
    { product_id: 11, product_name: "Coconut Sugar (500g)", product_price: 180 },
    { product_id: 12, product_name: "Rice Crackers (200g)", product_price: 100 },
    { product_id: 13, product_name: "Salted Fish (Danggit, 250g)", product_price: 220 },
    { product_id: 14, product_name: "Longganisa (Frozen, 500g)", product_price: 280 },
    { product_id: 15, product_name: "Tocino (Frozen, 500g)", product_price: 300 },
    { product_id: 16, product_name: "Chicharon (100g)", product_price: 120 },
    { product_id: 17, product_name: "Pandesal Pack (12 pcs)", product_price: 80 },
    { product_id: 18, product_name: "Native Brown Rice (1kg)", product_price: 90 },
    { product_id: 19, product_name: "White Rice (1kg)", product_price: 70 },
    { product_id: 20, product_name: "Corn Coffee (250g)", product_price: 150 },
    { product_id: 21, product_name: "Coconut Water (1L)", product_price: 100 },
    { product_id: 22, product_name: "Calamansi Juice (1L)", product_price: 120 },
    { product_id: 23, product_name: "Guava Jelly (250g)", product_price: 160 },
    { product_id: 24, product_name: "Bagoong (250g)", product_price: 90 },
    { product_id: 25, product_name: "Fish Sauce (Patis, 500ml)", product_price: 110 },
    { product_id: 26, product_name: "Soy Sauce (500ml)", product_price: 95 },
    { product_id: 27, product_name: "Native Salt (250g)", product_price: 50 },
    { product_id: 28, product_name: "Coconut Milk Powder (200g)", product_price: 140 },
    { product_id: 29, product_name: "Instant Noodles (Pack of 6)", product_price: 75 },
    { product_id: 30, product_name: "Native Cheese (Kesong Puti, 250g)", product_price: 180 },
    { product_id: 31, product_name: "Eggs (Dozen)", product_price: 90 },
    { product_id: 32, product_name: "Fresh Tilapia (1kg)", product_price: 160 },
    { product_id: 33, product_name: "Fresh Bangus (Milkfish, 1kg)", product_price: 180 },
    { product_id: 34, product_name: "Fresh Chicken (1kg)", product_price: 200 },
    { product_id: 35, product_name: "Fresh Pork (1kg)", product_price: 280 },
    { product_id: 36, product_name: "Fresh Beef (1kg)", product_price: 350 },
    { product_id: 37, product_name: "Native Vegetables Basket", product_price: 250 },
    { product_id: 38, product_name: "Bananas (1kg)", product_price: 60 },
    { product_id: 39, product_name: "Mangoes (1kg)", product_price: 120 },
    { product_id: 40, product_name: "Papaya (1kg)", product_price: 70 },
    { product_id: 41, product_name: "Pineapple (Whole)", product_price: 90 },
    { product_id: 42, product_name: "Coconut (Whole)", product_price: 50 },
    { product_id: 43, product_name: "Native Peanuts (250g)", product_price: 100 },
    { product_id: 44, product_name: "Camote (Sweet Potato, 1kg)", product_price: 80 },
    { product_id: 45, product_name: "Ube Halaya (250g)", product_price: 180 },
    { product_id: 46, product_name: "Leche Flan (Whole)", product_price: 250 },
    { product_id: 47, product_name: "Bibingka (Whole)", product_price: 200 },
    { product_id: 48, product_name: "Puto (Dozen)", product_price: 120 },
    { product_id: 49, product_name: "Kakanin Sampler Pack", product_price: 300 },
    { product_id: 50, product_name: "Native Chocolate Drink (Sikwate, 250ml)", product_price: 90 },
];

/* ---------- ADD DEFAULT STOCK ---------- */

groceryItems.forEach(item => {
    item.stock = 50;
});

/* ---------- State ---------- */
let cart = [];
let transactions = [];
let searchQuery = "";
let pendingReceipt = null;

// ---------- Discount Settings ----------

const SENIOR_DISCOUNT = 0.20;
const PWD_DISCOUNT = 0.20;
const OTHER_DISCOUNT = 0.10;

/* ---------- Helpers ---------- */
const peso = (n) => "₱" + Number(n).toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (str) => { const d = document.createElement("div"); d.textContent = str; return d.innerHTML; };
const getSubtotal = () => cart.reduce((s, i) => s + i.product_price * i.quantity, 0);
function getDiscount(subtotal) {

    const type = mDiscountType.value;


    switch (type) {

        case "senior":
            return subtotal * SENIOR_DISCOUNT;


        case "pwd":
            return subtotal * PWD_DISCOUNT;


        case "other":
            return subtotal * OTHER_DISCOUNT;


        default:
            return 0;

    }

}
/* ---------- Clock ---------- */
function tickClock() {
    const now = new Date();
    document.getElementById("dateNow").textContent = now.toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" });
    document.getElementById("timeNow").textContent = now.toLocaleTimeString("en-PH", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}
tickClock();
setInterval(tickClock, 1000);

/* ---------- Catalog ---------- */
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const itemCount = document.getElementById("itemCount");

function renderCatalog() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q ? groceryItems.filter((p) => p.product_name.toLowerCase().includes(q)) : groceryItems;
    itemCount.textContent = `${filtered.length} ITEM${filtered.length !== 1 ? "S" : ""}`;

    if (filtered.length === 0) {
        productGrid.innerHTML = `<div class="no-results">No products match "${esc(searchQuery)}".</div>`;
        return;
    }

    productGrid.innerHTML = filtered.map((p) => `
    <div class="prod-card">
      <div class="prod-id">#${String(p.product_id).padStart(3, "0")}</div>
     <div class="prod-name">${esc(p.product_name)}</div>

<div class="prod-stock">
    Stock: ${p.stock}
</div>

<div class="prod-footer">
        <span class="prod-price">${peso(p.product_price)}</span>
        <button class="add-btn" data-add="${p.product_id}">ADD</button>
      </div>
    </div>
  `).join("");

    productGrid.querySelectorAll("[data-add]").forEach((btn) =>
        btn.addEventListener("click", () => addToCart(Number(btn.dataset.add)))
    );
}

searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCatalog();
});

/* ---------- Cart ---------- */

function addToCart(productId) {

    const product = groceryItems.find(
        (p) => p.product_id === productId
    );


    if (!product) return;


    // CHECK STOCK
    if (product.stock <= 0) {

        alert("Out of stock!");

        return;

    }



    const existing = cart.find(
        (i) => i.product_id === productId
    );



    if (existing) {


        // CHECK IF CART QUANTITY REACHES STOCK
        if (existing.quantity >= product.stock) {

            alert("No more stock available!");

            return;

        }


        existing.quantity += 1;


    } else {


        cart.push({
            ...product,
            quantity: 1
        });


    }



    // REDUCE STOCK WHEN ADDING
    product.stock--;


    renderCatalog();
    renderCart();

}




function setQty(productId, qty) {


    const item = cart.find(
        (i) => i.product_id === productId
    );


    if (!item) return;



    const product = groceryItems.find(
        (p) => p.product_id === productId
    );



    let oldQty = item.quantity;



    qty = Math.max(0, qty);



    // ADD BACK STOCK WHEN DECREASING
    if (qty < oldQty) {

        product.stock += oldQty - qty;

    }



    // REMOVE ITEM
    if (qty === 0) {


        product.stock += item.quantity;


        cart = cart.filter(
            (i) => i.product_id !== productId
        );


    } else {


        // CHECK STOCK WHEN INCREASING
        if (qty > oldQty) {


            let addMore = qty - oldQty;



            if (product.stock < addMore) {

                alert("Not enough stock!");

                return;

            }



            product.stock -= addMore;

        }



        item.quantity = qty;


    }



    renderCatalog();
    renderCart();

}



const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");



function renderCart() {


    if (cart.length === 0) {


        cartItemsEl.innerHTML = `
            <div class="cart-empty">
                No items added yet.
            </div>
        `;


    } else {


        cartItemsEl.innerHTML = cart.map((i) => `

        <div class="cart-item">

            <div class="cart-item-info">

                <div class="ci-name">
                    ${esc(i.product_name)}
                </div>


                <div class="ci-price">
                    ${peso(i.product_price)}
                </div>

            </div>



            <div class="qty-stepper">


                <button 
                class="step-btn"
                data-minus="${i.product_id}">
                    −
                </button>



                <span class="qty-val">
                    ${i.quantity}
                </span>



                <button 
                class="step-btn"
                data-plus="${i.product_id}">
                    +
                </button>



                <button 
                class="remove-x"
                data-remove="${i.product_id}">
                    ×
                </button>


            </div>


        </div>


        `).join("");




        cartItemsEl.querySelectorAll("[data-minus]")
            .forEach((b) => {

                b.addEventListener("click", () => {

                    const id = Number(b.dataset.minus);

                    const item = cart.find(
                        i => i.product_id === id
                    );


                    setQty(
                        id,
                        item.quantity - 1
                    );


                });


            });




        cartItemsEl.querySelectorAll("[data-plus]")
            .forEach((b) => {

                b.addEventListener("click", () => {

                    const id = Number(b.dataset.plus);

                    const item = cart.find(
                        i => i.product_id === id
                    );


                    setQty(
                        id,
                        item.quantity + 1
                    );


                });


            });





        cartItemsEl.querySelectorAll("[data-remove]")
            .forEach((b) => {


                b.addEventListener("click", () => {


                    setQty(
                        Number(b.dataset.remove),
                        0
                    );


                });


            });


    }




    const subtotal = getSubtotal();

    const discount = getDiscount(subtotal);


    cartTotalEl.textContent =
        peso(subtotal - discount);


}

/* ---------- Checkout modal ---------- */
const checkoutModal = document.getElementById("checkoutModal");
const mSubtotal = document.getElementById("mSubtotal");
const mDiscountRow = document.getElementById("mDiscountRow");
const mDiscountLabel = document.getElementById("mDiscountLabel");
const mDiscount = document.getElementById("mDiscount");
const mTotal = document.getElementById("mTotal");
const mPayment = document.getElementById("mPayment");
const mChange = document.getElementById("mChange");
const mError = document.getElementById("mError");
const mDiscountType =
    document.getElementById("mDiscountType");
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) return;
    mError.textContent = "";
    mPayment.value = "";
    mCustomer.value = "";
    mDiscountType.value = "none";
    updateModalSummary();
    checkoutModal.classList.add("open");
});

function updateModalSummary() {
    const subtotal = getSubtotal();
    const discount = getDiscount(subtotal);
    const total = subtotal - discount;
    const payment = parseFloat(mPayment.value) || 0;

    mSubtotal.textContent = peso(subtotal);
    if (discount > 0) {
        mDiscountRow.style.display = "flex";
        mDiscountLabel.textContent = `Discount (${DISCOUNT_RATE * 100}% off, over ${peso(DISCOUNT_THRESHOLD)})`;
        mDiscount.textContent = "-" + peso(discount);
    } else {
        mDiscountRow.style.display = "none";
    }
    mTotal.textContent = peso(total);
    mChange.textContent = peso(Math.max(0, payment - total));
}

mPayment.addEventListener("input", updateModalSummary);

document.getElementById("mCancel").addEventListener("click", () => checkoutModal.classList.remove("open"));

document.getElementById("mConfirm").addEventListener("click", () => {
    const subtotal = getSubtotal();
    const discount = getDiscount(subtotal);
    const total = subtotal - discount;
    const payment = parseFloat(mPayment.value) || 0;

    if (payment < total) {
        mError.textContent = "Payment is less than the total due.";
        return;
    }

    const txn = {
        transaction_id: "TXN-" + String(transactions.length + 1).padStart(4, "0"),
        date: new Date().toISOString(),
        customer_name: mCustomer.value.trim() || "Walk-in",

        items: cart.map((i) => ({
            product_id: i.product_id,
            product_name: i.product_name,
            product_price: i.product_price,
            quantity: i.quantity,
            line_subtotal: i.product_price * i.quantity,
        })),

        subtotal,
        discount,
        discount_type: mDiscountType.value,
        total_amount: total,
        change: payment - total
    };


    // ===============================
    // SAVE TRANSACTION HISTORY
    // ===============================

    let savedTransactions = JSON.parse(
        localStorage.getItem("transactions")
    ) || [];


    savedTransactions.push(txn);


    localStorage.setItem(
        "transactions",
        JSON.stringify(savedTransactions)
    );



    // save current receipt for print.html
    localStorage.setItem(
        "receiptData",
        JSON.stringify(txn)
    );


    // clear cart
    cart = [];
    renderCart();


    // close checkout modal
    checkoutModal.classList.remove("open");


    // go to print page
    window.location.href = "print.html";
});

/* ---------- Receipt modal ---------- */
const receiptModal = document.getElementById("receiptModal");
const receiptContent = document.getElementById("receiptContent");

function showReceipt(t) {
    receiptContent.innerHTML = `
    <h3>Sari Sari Store</h3>
    <div class="rm-sub">official receipt</div>

    <div class="rm-meta">
      <div>Txn: ${t.transaction_id}</div>
      <div>Date: ${new Date(t.date).toLocaleString("en-PH")}</div>
      <div>Customer: ${esc(t.customer_name)}</div>
    </div>


    ${t.items.map((i) => `
      <div class="rm-item">
        <span>${esc(i.product_name)} x${i.quantity}</span>
        <span>${peso(i.line_subtotal)}</span>
      </div>
    `).join("")}



    <div class="rm-item">
        <span>Subtotal</span>
        <span>${peso(t.subtotal)}</span>
    </div>



    ${t.discount > 0
            ? `
        <div class="rm-item">
            <span>
                Discount (${t.discount_type || "Discount"})
            </span>

            <span>
                -${peso(t.discount)}
            </span>
        </div>
        `
            : ""
        }



    <div class="rm-total">
        <span>TOTAL</span>
        <span>${peso(t.total_amount)}</span>
    </div>



    <div class="rm-item">
        <span>Payment</span>
        <span>${peso(t.payment)}</span>
    </div>



    <div class="rm-item">
        <span>Change</span>
        <span>${peso(t.change)}</span>
    </div>



    <button class="rm-close" id="rmClose">
        Done
    </button>
  `;


    receiptModal.classList.add("open");


    document
        .getElementById("rmClose")
        .addEventListener("click", () =>
            receiptModal.classList.remove("open")
        );
}

/* ---------- Records Page ---------- */
document.getElementById("recordsBtn").addEventListener("click", () => {
    window.location.href = "transaction.html";
});
/* close modals on overlay click */
[checkoutModal, receiptModal].forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.classList.remove("open");
    });
});
/* ---------- Init ---------- */
renderCatalog();
renderCart();

