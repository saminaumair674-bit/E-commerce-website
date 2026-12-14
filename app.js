
var allProduct = {
    beautyProduct: {
        skinCare: {
            vaseline: {
                "lotion": {
                    name: "Vaseline Intensive Care Lotions",
                    price: 400,
                    description: "Vaseline Intensive Care Body Lotions are fast-absorbing, daily moisturizing lotions designed to deeply hydrate dry skin and lock in moisture for 48 to 72 hours without leaving a greasy residue.",
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuZF-X5N8dXSBqIMv2slo7Ilzmw3FIKrjDvSHMZKS4IOULRyVowICZ-Djv&s=10"
                },
                "lip balm": {
                    name: "Vaseline Lip Therapy",
                    price: 900,
                    description: "Vaseline Lip Therapy is a deeply hydrating lip balm made with 100% triple-purified petroleum jelly to lock in moisture, soothe dryness, and heal chapped lips.",
                    src: "https://newparadisestore.com/cdn/shop/files/dcb78917e08e850bde69a408566f2e56.jpg?v=1700558314"
                },
                "body oil": {
                    name: "Vaseline Body Oil",
                    price: 2150,
                    description: "Vaseline Intensive Care Body Gel Oil is a fast-absorbing, non-greasy moisturizing oil enriched with natural conditioning extracts and Vaseline Jelly microdroplets to lock in hydration and restore a healthy, radiant glow to dry skin.",
                    src: "https://m.media-amazon.com/images/I/61WDjEfJTDL.jpg"
                }
            },
            ordinary: {
                "moisturizer": {
                    name: "Ordinary Natural Moisturizing Factors + HA",
                    price: 6300,
                    description: "The Ordinary Natural Moisturizing Factors + HA is a lightweight, non-greasy daily moisturizer designed to mimic the skin's natural hydration system and protect the outer skin barrier without leaving behind oil or shine.",
                    src: "https://cdn.media.amplience.net/i/deciem/Shop-by-step-img3?fmt=auto&$poi$&sm=aspect&w=500&aspect=4:3"
                },
                "serum": {
                    name: "Ordinary Niacinamide Serum",
                    price: 3600,
                    description: "The Ordinary Niacinamide 10% + Zinc 1% is a lightweight, water-based serum designed to reduce blemishes, control excess oil, and visibly minimize enlarged pores.",
                    src: "https://coswin.pk/cdn/shop/files/rdn-the-most-loved-set-lifestyle.webp?v=1760989933"
                },
                "lip balm": {
                    name: "Amino Acids Lip Balm",
                    price: 4500,
                    description: "The Ordinary Squalane + Amino Acids Lip Balm is a lightweight, multi-use hydrating balm designed to soften, smooth, and protect dry skin on your lips, elbows, and cuticles without leaving a heavy or sticky residue.",
                    src: "https://www.refinery29.com/images/11741339.jpg"
                }
            },
            laneige: {
                "lip mask": {
                    name: "LANEIGE Lip Sleeping Mask",
                    price: 4900,
                    description: "This bestselling Korean overnight lip treatment works while you sleep to gently dissolve dead skin cells and lock in lasting moisture, leaving dry, flaky lips smooth and supple by morning.",
                    src: "https://www.gosupps.com/media/catalog/product/cache/25/image/1500x/040ec09b1e35df139433887a97daa66f/7/1/71XT0XZ7PwL._SL1500_.jpg"
                },
                "toner": {
                    name: "LANEIGE Milk Toner",
                    price: 3095,
                    description: "The Laneige Cream Skin Cerapeptide Toner & Moisturizer is a 2-in-1 milky skincare hybrid that blends the deep hydration of a rich face cream into the lightweight texture of a liquid toner.",
                    src: "https://us.laneige.com/cdn/shop/files/CrS_Infographic_2000x2000MistPump.jpg?v=1769095344&width=1080"
                },
                "serum": {
                    name: "LANEIGE Bouncy & Firm Serum",
                    price: 1499,
                    description: "LANEIGE Bouncy & Firm Serum is a lightweight Korean serum designed to boost natural collagen, improve skin elasticity, and deliver a dewy glow.",
                    src: "https://global.amoremall.com/cdn/shop/files/111970001856_02.png?v=1761632133"
                }
            }
        },

        hairCare: {
            loreal: {
                "shampoo": {
                    name: "L'Oreal Paris Shampoo",
                    price: 1800,
                    description: "L'Oreal Paris Shampoo gently cleanses the hair and helps keep it smooth, fresh, and manageable.",
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU8lLjZMl9djCBOP37S2UN5ZGAfCyWqdt1fifAu001okeZ8cCixHTquH-e&s=10"
                },
                "conditioner": {
                    name: "L'Oreal Paris Conditioner",
                    price: 1900,
                    description: "L'Oreal Paris Conditioner helps nourish and soften the hair while making it easier to manage.",
                    src: "https://cozmetica.pk/cdn/shop/files/L_OrealParis-ElviveHyaluronPureConditioner-175mlbenefits.webp?v=1762431959&width=3840"
                }
            },
            pantene: {
                "shampoo": {
                    name: "Pantene Pro-V Shampoo",
                    price: 1500,
                    description: "Pantene Pro-V Shampoo cleanses the hair and helps leave it feeling smooth and refreshed.",
                    src: "https://azeemcentre.com/cdn/shop/files/images.jpeg-561.jpg?v=1701358906"
                },
                "hair serum": {
                    name: "Pantene Hair Serum",
                    price: 1200,
                    description: "Pantene Hair Serum helps smooth the appearance of frizzy hair and gives hair a shiny finish.",
                    src: "https://www.caretobeauty.com/cdn-cgi/image/f=auto/media/catalog/product//p/a/pantene-pro-v-grow-abundant-anti-hair-loss-scalp-serum-60ml-3.jpg"
                }
            }
        },

        handCare: {
            vaseline: {
                "hand lotion": {
                    name: "Vaseline Intensive Care Hand Lotion",
                    price: 750,
                    description: "Vaseline Hand Lotion helps moisturize dry hands and leaves the skin feeling soft and smooth.",
                    src: "https://larovie.ae/cdn/shop/files/Vaseline_Deep_Moisture_Hand_Nail_Cream_6.jpg?v=1768506422&width=1200"
                }
            },
            nivea: {
                "hand cream": {
                    name: "NIVEA Hand Cream",
                    price: 850,
                    description: "NIVEA Hand Cream provides moisturizing care for dry hands and helps keep the skin soft and smooth.",
                    src: "https://cdn.grocefully.com/storage/v1/object/public/images/ocado/503757011/04.jpeg"
                },
                "hand lotion": {
                    name: "NIVEA Hand Lotion",
                    price: 950,
                    description: "NIVEA Hand Lotion moisturizes the hands and helps protect them from dryness.",
                    src: "https://m.media-amazon.com/images/I/514CyBZR3wL.jpg"
                }
            }
        }
    },

    homeAppliances: {
        hairTools: {
            philips: {
                "hair dryer": {
                    name: "Philips Hair Dryer",
                    price: 6500,
                    description: "Philips Hair Dryer provides convenient hair drying with different heat and speed settings.",
                    src: "https://images.priceoye.pk/philips-bhd827-dry-care-sense-iq-hair-dryer-pakistan-priceoye-ljerz.png"
                },
                "hair straightener": {
                    name: "Philips Hair Straightener",
                    price: 7000,
                    description: "Philips Hair Straightener helps style and straighten hair with heated plates.",
                    src: "https://static01.galaxus.com/productimages/1/8/2/2/9/5/5/0/6/9/5/0/0/1/8/5/8/1/1/01a1f5f9-786a-75d5-a81b-1ac715285356_720.jpeg"
                }
            }
        },
        kitchen: {
            dawlance: {
                "electric kettle": {
                    name: "Dawlance Electric Kettle",
                    price: 4500,
                    description: "An electric kettle designed for quickly heating water for tea, coffee, and other drinks.",
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuxu5LV_S6dWeYxI6ruQ6WBTLUMURWB7WSwQs7RK21BVAM7tz453FPzZCa&s=10"
                },
                "blender": {
                    name: "Dawlance Blender",
                    price: 8500,
                    description: "A kitchen blender designed for mixing and blending fruits, vegetables, and other ingredients.",
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReYmRy9Vxow59ZpYGNsFUhIdBqgIIAsb6jWm2fuhbtEAJS4PkiVIPr8RdU&s=10"
                }
            }
        }
    },

    clothing: {
        women: {
            casual: {
                "hoodie": {
                    name: "Women's Casual Hoodie",
                    price: 2800,
                    description: "A comfortable casual hoodie suitable for everyday wear.",
                    src: "https://i5.walmartimages.ca/asr/013c71f9-e160-406f-b97b-ce99b88f224e.52bc391667dc28d1fe3b80acab5ecea2.jpeg?odnHeight=2000&odnWidth=2000&odnBg=FFFFFF"
                },
                "jeans": {
                    name: "Women's Denim Jeans",
                    price: 3500,
                    description: "Classic denim jeans designed for comfortable everyday wear.",
                    src: "https://rukminim3.flixcart.com/image/480/640/xif0q/jean/r/3/1/38-emb-vbeauti-original-imahhfeyuanxwa5c.jpeg?q=90"
                }
            }
        },
        men: {
            casual: {
                "t-shirt": {
                    name: "Men's Basic T-Shirt",
                    price: 1600,
                    description: "A comfortable basic T-shirt suitable for everyday casual wear.",
                    src: "https://myuniverse.pk/uploads/products/2026/26CFAF43.jpg"
                },
                "hoodie": {
                    name: "Men's Casual Hoodie",
                    price: 3000,
                    description: "A comfortable hoodie designed for casual everyday outfits.",
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO7bDuSkFZVUbBe3j6R_v28r91Ga0VLp-ykalXkS74YJiR_DCwg9IxLkM&s=10"
                }
            }
        }
    },

    gadgets: {
        mobile: {
            accessories: {
                "ear buds": {
                    name: "Wireless Earbuds",
                    price: 4500,
                    description: "Compact wireless earbuds designed for listening to music, videos, and calls.",
                    src: "https://images.stockcake.com/public/9/0/6/90642cef-ab4e-4ad3-b92c-91dbfd150990_large/modern-wireless-earbuds-stockcake.jpg"
                },
                "power bank": {
                    name: "Power Bank",
                    price: 3500,
                    description: "A portable power bank designed to charge mobile devices while you are away from a power outlet.",
                    src: "https://i.pinimg.com/236x/fd/71/f6/fd71f6c5a862ebd485d185256861f7a6.jpg"
                }
            }
        },
        computer: {
            accessories: {
                "wireless mouse": {
                    name: "Wireless Mouse",
                    price: 1800,
                    description: "A wireless mouse designed for comfortable everyday computer use.",
                    src: "https://img.ltwebstatic.com/v4/j/spmp/2026/10/20/ea/17924898331a9354002d3bd2e6c09365bf9c7eb942_thumbnail_750x999.webp"
                },
                "keyboard": {
                    name: "Wireless Keyboard",
                    price: 2500,
                    description: "A wireless keyboard designed for convenient typing and everyday computer use.",
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRE8qYvIWQ0E2MhMyV3EyYJqvmILj9aNH7WAJ6aS-je4tuQxOdif2tJQd3&s=10"
                }
            }
        }
    }
};


productsContainer.innerHTML = "";

for (var products in allProduct) {
    for (var categories in allProduct[products]) {
        for (var brands in allProduct[products][categories]) {
            for (var items in allProduct[products][categories][brands]) {

                console.log(items, allProduct[products][categories][brands][items]);

                productsContainer.innerHTML += `
                    <div class="col">
                        <div class="card h-100">
                            <img src="${allProduct[products][categories][brands][items].src}" class="card-img-top" alt="${allProduct[products][categories][brands][items].name}">

                            <div class="card-body">
                                <h5 class="card-title">${allProduct[products][categories][brands][items].name}</h5>
                                <p class="card-text">${allProduct[products][categories][brands][items].description}</p>
                            </div>

                            <div class="card-footer">
                                <small class="text-body-secondary">
                                    Rs. ${allProduct[products][categories][brands][items].price}
                                </small>
                            </div>
                        </div>
                    </div>
                `;
            }
        }
    }
}

var productMenu = document.getElementById("productMenu");
var categoryMenu = document.getElementById("categoryMenu");

productMenu.innerHTML = `<option value="">Select Product</option>`;

for (var products in allProduct) {
    productMenu.innerHTML += `<option value="${products}">${products.toUpperCase()}</option>`;
}

function productChange() {

    productsContainer.innerHTML = "";
    categoryMenu.innerHTML = `<option value="">Select Category</option>`;

    if (productMenu.value == "") {
        return;
    }

    for (var categories in allProduct[productMenu.value]) {
        categoryMenu.innerHTML += `<option value="${categories}">${categories.toUpperCase()}</option>`;
    }

    showProducts();
}

function filterProducts() {
    showProducts();
}

function showProducts() {

    productsContainer.innerHTML = "";

    var selectedProduct = productMenu.value;
    var selectedCategory = categoryMenu.value;

    if (selectedProduct == "") {
        return;
    }

    for (var categories in allProduct[selectedProduct]) {

        if (selectedCategory == "" || selectedCategory == categories) {

            for (var brands in allProduct[selectedProduct][categories]) {

                for (var items in allProduct[selectedProduct][categories][brands]) {

                    var itemDetails = allProduct[selectedProduct][categories][brands][items];

                    productsContainer.innerHTML += `
                    <div class="col">
                        <div class="card h-100">
                            <img src="${itemDetails.src}" class="card-img-top" alt="${itemDetails.name}">
                            <div class="card-body">
                                <h5 class="card-title">${itemDetails.name}</h5>
                                <p class="card-text">${itemDetails.description}</p>
                            </div>
                            <div class="card-footer">
                                Rs. ${itemDetails.price}
                            </div>
                        </div>
                    </div>`;
                }
            }
        }
    }
}
