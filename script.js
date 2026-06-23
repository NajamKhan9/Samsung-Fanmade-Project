const mobileNav = document.querySelector("mobile-nav");
const mobileLink = document.getElementById("mobileLink");
const mobileMenu = document.querySelector(".mobile-menu");
const toast = document.getElementById("toast");
const heroBtn = document.querySelector(".hero-btn");
const cart = document.getElementById("cart-icon");
const cartItems =document.querySelector(".cart-items");

// TV 
const tvMenu = document.getElementById("tvMenu");
const tvList = document.querySelector(".tv-nav");
const tvMenuList = document.querySelector(".tv-menu");

// appliances
const appliancesMenu = document.getElementById("applianceLink");
const appliancesList = document.querySelector(".appliances-nav");
const appliancesMenuList = document.querySelector(".appliances-menu");

// MONITORS
const monitorMenu = document.getElementById("monitorLink");
const monitorList = document.querySelector(".monitor-nav");
const monitorMenuList = document.querySelector(".monitor-menu");

// Wearables 
const wearableList = document.querySelector(".wear-nav");
const wearableMenu = document.getElementById("wearMenu");
const wearMenuList = document.querySelector(".wear-menu");


// CLOSE ALL MENUS FUNCTION
function closeAllMenus() {
    mobileMenu.classList.remove("show");
    tvMenuList.classList.remove("show");
    appliancesMenuList.classList.remove("show");
    monitorMenuList.classList.remove("show");
    wearMenuList.classList.remove("show");
}


// MOBILE
mobileLink.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const isOpen = mobileMenu.classList.contains("show");

    closeAllMenus();

    if (!isOpen) {
        mobileMenu.classList.add("show");
    }
});


// TV
tvMenu.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const isOpen = tvMenuList.classList.contains("show");

    closeAllMenus();

    if (!isOpen) {
        tvMenuList.classList.add("show");
    }
});


// APPLIANCES
appliancesMenu.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const isOpen = appliancesMenuList.classList.contains("show");

    closeAllMenus();

    if (!isOpen) {
        appliancesMenuList.classList.add("show");
    }
});


// MONITORS
monitorMenu.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const isOpen = monitorMenuList.classList.contains("show");

    closeAllMenus();

    if (!isOpen) {
        monitorMenuList.classList.add("show");
    }
});


// WEARABLES
wearableMenu.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const isOpen = wearMenuList.classList.contains("show");

    closeAllMenus();

    if (!isOpen) {
        wearMenuList.classList.add("show");
    }
});


// CLICK ANYWHERE TO CLOSE ALL
document.addEventListener("click", () => {
    closeAllMenus();
});


// HERO BUTTON + CART TOAST
heroBtn.addEventListener("click", () => {
    toast.style.opacity = 1;

    cart.classList.add("show");

    cartItems.innerHTML +=`
    <div class="cart-item">
    <img src="s26-Ultra.png" alt="S26 Ultra">
    <div class="cart-info">
      <h4>S26 Ultra</h4>
      <p>499$</p>
    </div>
    <button class="remove-btn">
      <i class="fa-solid fa-trash"></i>
    </button>
  </div>
    `

    setTimeout(() => {
        toast.style.opacity = 0;
        cart.classList.remove("show");
    }, 2000);
});




// Cart Opening And Closing 
const closeButton = document.querySelector(".close-cart")
const cartPanel = document.querySelector(".cart-panel");
const checkoutBtn = document.querySelector(".cart-checkout-btn");
const filledCart = document.querySelector(".filled-cart");
const emptyCart = document.querySelector(".empty-cart");
cart.addEventListener("click",() =>{
    cartPanel.classList.add("show");
})

closeButton.addEventListener("click", ()=>{
    cartPanel.classList.remove("show");
})

checkoutBtn.addEventListener("click", ()=>{
    const cartItem = document.querySelectorAll(".cart-item");
    if (cartItem.length > 0) {
        filledCart.classList.add("show");
         setTimeout(() => {
        filledCart.classList.remove("show");
    }, 2000);
    
    }
    else{
        emptyCart.classList.add("show");
        setTimeout(() => {
        emptyCart.classList.remove("show");
    }, 2000);
    }
})



// Cart Removing Items

const removeBtn = document.querySelectorAll(".remove-btn");
cartItems.addEventListener("click", (e) => {

    if (e.target.closest(".remove-btn")) {
        e.target.closest(".cart-item").remove();
    }

});

// removeBtn.forEach((btn) => {
    
//     btn.addEventListener("click", ()=>{
//         btn.parentElement.remove();
       
//     })
// });




