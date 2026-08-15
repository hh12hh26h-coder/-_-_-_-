/* =====================================================
   موزاییک مولوی
   JavaScript کامل
   سازگار با HTML و CSS فعلی
===================================================== */


/* =====================================================
   شماره تماس
===================================================== */

const PHONE_NUMBER = "09132801604";


/* =====================================================
   سبد خرید
===================================================== */

let cart = [];


/* =====================================================
   عناصر HTML
===================================================== */

const themeBtn =
    document.getElementById("themeBtn");

const mobileMenuBtn =
    document.getElementById("mobileMenuBtn");

const mobileMenu =
    document.getElementById("mobileMenu");

const cartBtn =
    document.getElementById("cartBtn");

const cartModal =
    document.getElementById("cartModal");

const closeModal =
    document.getElementById("closeModal");

const cartCount =
    document.getElementById("cartCount");

const cartItems =
    document.getElementById("cartItems");


/* =====================================================
   شروع سایت
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    loadTheme();

    setupTheme();

    setupMenu();

    setupCart();

    setupAllProducts();

    setupContact();

    setupPhone();

    updateCart();

});


/* =====================================================
   پیام کوچک سایت
===================================================== */

function showToast(message) {

    let toast =
        document.getElementById("molaviToast");


    if (!toast) {

        toast =
            document.createElement("div");

        toast.id =
            "molaviToast";


        toast.style.cssText = `
            position: fixed;
            left: 50%;
            bottom: 25px;
            transform: translate(-50%, 100px);

            background: #0b1f3a;
            color: #ffffff;

            padding: 13px 20px;

            border-radius: 14px;

            font-family: inherit;
            font-size: 14px;
            font-weight: bold;

            box-shadow:
                0 10px 30px rgba(0,0,0,.25);

            z-index: 999999;

            direction: rtl;
            text-align: center;

            transition:
                transform .3s ease;
        `;


        document.body.appendChild(toast);

    }


    toast.textContent =
        message;


    clearTimeout(
        window.molaviToastTimer
    );


    requestAnimationFrame(function () {

        toast.style.transform =
            "translate(-50%, 0)";

    });


    window.molaviToastTimer =
        setTimeout(function () {

            toast.style.transform =
                "translate(-50%, 100px)";

        }, 2200);

}


/* =====================================================
   حالت شب
===================================================== */

function setupTheme() {

    if (!themeBtn) {
        return;
    }


    themeBtn.addEventListener(
        "click",
        function () {

            document.body.classList.toggle(
                "dark"
            );


            const dark =
                document.body.classList.contains(
                    "dark"
                );


            localStorage.setItem(
                "molaviTheme",
                dark ? "dark" : "light"
            );


            themeBtn.textContent =
                dark ? "☀️" : "🌙";


            showToast(
                dark
                    ? "حالت شب فعال شد"
                    : "حالت روز فعال شد"
            );

        }
    );

}


/* =====================================================
   بازیابی حالت شب
===================================================== */

function loadTheme() {

    const theme =
        localStorage.getItem(
            "molaviTheme"
        );


    if (theme === "dark") {

        document.body.classList.add(
            "dark"
        );


        if (themeBtn) {

            themeBtn.textContent =
                "☀️";

        }

    }

}


/* =====================================================
   منوی موبایل
===================================================== */

function setupMenu() {

    if (
        !mobileMenuBtn ||
        !mobileMenu
    ) {
        return;
    }


    mobileMenuBtn.addEventListener(
        "click",
        function () {

            mobileMenu.classList.toggle(
                "active"
            );


            const open =
                mobileMenu.classList.contains(
                    "active"
                );


            mobileMenuBtn.textContent =
                open ? "✕" : "☰";

        }
    );


    mobileMenu
        .querySelectorAll("a")
        .forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    mobileMenu.classList.remove(
                        "active"
                    );


                    mobileMenuBtn.textContent =
                        "☰";

                }
            );

        });

}


/* =====================================================
   سیستم سبد خرید
===================================================== */

function setupCart() {

    /*
       باز کردن سبد
    */

    if (cartBtn) {

        cartBtn.addEventListener(
            "click",
            function (event) {

                event.preventDefault();


                if (cartModal) {

                    cartModal.classList.add(
                        "active"
                    );

                    updateCart();

                }

            }
        );

    }


    /*
       بستن سبد
    */

    if (closeModal) {

        closeModal.addEventListener(
            "click",
            function () {

                if (cartModal) {

                    cartModal.classList.remove(
                        "active"
                    );

                }

            }
        );

    }


    /*
       کلیک بیرون از سبد
    */

    if (cartModal) {

        cartModal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    cartModal
                ) {

                    cartModal.classList.remove(
                        "active"
                    );

                }

            }
        );

    }

}


/* =====================================================
   تمام دکمه‌های افزودن به سبد
===================================================== */

function setupAllProducts() {

    /*
       کارت‌های قدیمی
       .add-cart

       هفت کارت جدید
       .mosaic-add-cart
    */

    const buttons =
        document.querySelectorAll(
            ".add-cart, .mosaic-add-cart"
        );


    buttons.forEach(function (button) {

        button.addEventListener(
            "click",
            function (event) {

                event.preventDefault();


                const product =
                    button.getAttribute(
                        "data-product"
                    ) ||
                    button.getAttribute(
                        "data-name"
                    ) ||
                    "موزاییک محصول";


                /*
                   اضافه کردن به همان سبد اصلی
                */

                cart.push(product);


                /*
                   بروزرسانی سبد
                */

                updateCart();


                /*
                   پیام
                */

                showToast(
                    product +
                    " به سبد خرید اضافه شد 🛒"
                );


                /*
                   تغییر موقت دکمه
                */

                const oldText =
                    button.innerHTML;


                button.innerHTML =
                    "✓ اضافه شد";


                button.style.background =
                    "#c99a35";


                setTimeout(
                    function () {

                        button.innerHTML =
                            oldText;

                        button.style.background =
                            "";

                    },
                    1200
                );

            }
        );

    });

}


/* =====================================================
   بروزرسانی سبد خرید
===================================================== */

function updateCart() {

    /*
       تعداد کالا
    */

    if (cartCount) {

        cartCount.textContent =
            cart.length;

    }


    /*
       اگر محل نمایش کالا وجود ندارد
    */

    if (!cartItems) {
        return;
    }


    /*
       سبد خالی
    */

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div
                class="empty-cart"
                style="
                    text-align:center;
                    padding:25px;
                "
            >

                🛒

                <br><br>

                سبد خرید شما خالی است.

            </div>

        `;

        return;

    }


    /*
       پاک کردن نمایش قبلی
    */

    cartItems.innerHTML = "";


    /*
       ساخت محصولات
    */

    cart.forEach(
        function (product, index) {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "cart-item";


            item.style.cssText = `
                display:flex;
                align-items:center;
                justify-content:space-between;

                gap:10px;

                padding:12px;

                margin-bottom:8px;

                background:#f5f7fa;

                border-radius:12px;

                direction:rtl;

                box-sizing:border-box;
            `;


            const name =
                document.createElement(
                    "span"
                );


            name.textContent =
                product;


            name.style.cssText = `
                flex:1;
                color:#0b1f3a;
                font-weight:600;
            `;


            const remove =
                document.createElement(
                    "button"
                );


            remove.type =
                "button";


            remove.textContent =
                "حذف";


            remove.style.cssText = `
                border:0;

                background:#ffe8e8;

                color:#c62828;

                padding:7px 11px;

                border-radius:9px;

                cursor:pointer;

                font-family:inherit;

                font-weight:bold;
            `;


            remove.addEventListener(
                "click",
                function () {

                    cart.splice(
                        index,
                        1
                    );


                    updateCart();


                    showToast(
                        "محصول از سبد حذف شد"
                    );

                }
            );


            item.appendChild(
                name
            );


            item.appendChild(
                remove
            );


            cartItems.appendChild(
                item
            );

        }
    );

}


/* =====================================================
   کپی شماره تلفن
===================================================== */

function setupContact() {

    const buttons =
        document.querySelectorAll(
            ".contact-copy, .copy-btn"
        );


    buttons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    copyPhone();

                }
            );

        }
    );

}


async function copyPhone() {

    let success =
        false;


    /*
       روش جدید
    */

    try {

        if (
            navigator.clipboard
        ) {

            await navigator.clipboard.writeText(
                PHONE_NUMBER
            );

            success =
                true;

        }

    } catch (error) {

        success =
            false;

    }


    /*
       روش سازگار با گوشی‌های قدیمی
    */

    if (!success) {

        try {

            const input =
                document.createElement(
                    "textarea"
                );


            input.value =
                PHONE_NUMBER;


            input.style.position =
                "fixed";

            input.style.left =
                "-9999px";


            document.body.appendChild(
                input
            );


            input.focus();

            input.select();


            success =
                document.execCommand(
                    "copy"
                );


            input.remove();

        } catch (error) {

            success =
                false;

        }

    }


    if (success) {

        showToast(
            "📋 شماره تلفن کپی شد"
        );

    } else {

        showToast(
            "شماره تماس: " +
            PHONE_NUMBER
        );

    }

}


/* =====================================================
   تماس تلفنی
===================================================== */

function setupPhone() {

    const buttons =
        document.querySelectorAll(
            ".phone-btn"
        );


    buttons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();


                    window.location.href =
                        "tel:" +
                        PHONE_NUMBER;

                }
            );

        }
    );

}


/* =====================================================
   بستن منو و سبد با ESC
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key ===
            "Escape"
        ) {

            if (cartModal) {

                cartModal.classList.remove(
                    "active"
                );

            }


            if (mobileMenu) {

                mobileMenu.classList.remove(
                    "active"
                );

            }


            if (mobileMenuBtn) {

                mobileMenuBtn.textContent =
                    "☰";

            }

        }

    }
);


/* =====================================================
   اسکرول نرم لینک‌های سایت
===================================================== */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(
        function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    const id =
                        link.getAttribute(
                            "href"
                        );


                    if (
                        !id ||
                        id === "#"
                    ) {
                        return;
                    }


                    const target =
                        document.querySelector(
                            id
                        );


                    if (target) {

                        event.preventDefault();


                        target.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                }
            );

        }
    );


/* =====================================================
   کلید Home
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Home" &&
            event.ctrlKey
        ) {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

    }
);

/* =========================================
   جستجوی ۷ محصول موزاییک
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const searchInput =
        document.getElementById("mosaicSearch");

    const searchButton =
        document.getElementById("mosaicSearchBtn");

    const result =
        document.getElementById("mosaicSearchResult");


    if (!searchInput) {
        return;
    }


    function normalize(text) {

        return text
            .toString()
            .toLowerCase()
            .replace(/ي/g, "ی")
            .replace(/ى/g, "ی")
            .replace(/ك/g, "ک")
            .trim();

    }


    function searchProducts() {

        const query =
            normalize(searchInput.value);


        const cards =
            document.querySelectorAll(
                ".mosaic-slider .mosaic-card"
            );


        let found = 0;


        cards.forEach(function (card) {

            const text =
                normalize(card.textContent);


            if (
                query === "" ||
                text.includes(query)
            ) {

                card.style.display = "";

                found++;

            } else {

                card.style.display = "none";

            }

        });


        /* نتیجه جستجو */

        if (query === "") {

            result.textContent = "";

        } else if (found === 0) {

            result.textContent =
                "محصولی با این نام پیدا نشد.";

        } else {

            result.textContent =
                found +
                " محصول پیدا شد.";

        }

    }


    /* جستجو هنگام تایپ */

    searchInput.addEventListener(
        "input",
        searchProducts
    );


    /* دکمه جستجو */

    if (searchButton) {

        searchButton.addEventListener(
            "click",
            searchProducts
        );

    }


    /* جستجو با Enter */

    searchInput.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                searchProducts();

            }

        }
    );

});
/* =====================================================
   پایان
===================================================== */

console.log(
    "موزاییک مولوی | JavaScript فعال است ✅"
);