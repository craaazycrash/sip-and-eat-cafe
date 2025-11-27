import React, { useState, useEffect } from 'react'
import { Cart } from './Cart'
import { LuCirclePlus } from "react-icons/lu";
import { LuCircleMinus } from "react-icons/lu";

export const Product = ({cart,setCart}) => {
    const [showcount, setShowcount] = useState(false);
    const [productdetails, setProductdetails] = useState([
        {
            id:1,
            image: "https://png.pngtree.com/png-vector/20250307/ourmid/pngtree-cup-of-tea-isolated-on-a-transparent-background-vector-illustration-png-image_15731233.png",
            product:'Regular Tea',
            category:'Tea varieties',
            count : 0,
            price:20
        },
        {
            id:2,
            image: 'https://static.vecteezy.com/system/resources/previews/035/063/236/non_2x/ai-generated-fresh-ginger-roots-lemon-and-cup-of-tea-free-png.png',
            product:'Ginger Tea',
            category:'Tea varieties',
            count : 0,
            price:25
        },
        {
            id:3,
            image: 'https://pngmax.com/_next/image?url=https%3A%2F%2Fpng-max.s3.ap-south-1.amazonaws.com%2Flow%2Fdfdaed2e-44b7-4997-a863-86a249b87723.png&w=1200&q=75',
            product:'Masala Tea',
            category:'Tea varieties',
            count : 0,
            price:25
        },
        {
            id:4,
            image: 'https://pngmax.com/_next/image?url=https%3A%2F%2Fpng-max.s3.ap-south-1.amazonaws.com%2Flow%2F0166eb0a-45b5-400d-9354-7edb40d0dfbc.png&w=1200&q=75',
            product:'Lemon Tea',
            category:'Tea varieties',
            count : 0,
            price:25
        },
        {
            id:5,
            image: 'https://www.pngplay.com/wp-content/uploads/9/Green-Tea-Transparent-Image.png',
            product:'Green Tea',
            category:'Tea varieties',
            count : 0,
            price:30
        },
        {
            id:6,
            image: 'https://png.pngtree.com/png-vector/20240611/ourmid/pngtree-spice-infusion-cardamom-tea-recipes-png-image_12692423.png',
            product:'Cardamom Tea',
            category:'Tea varieties',
            count : 0,
            price:30
        },
        {
            id:7,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/055/065/494/small/simple-glass-cup-with-dark-black-tea-png.png',
            product:'Black Tea',
            category:'Tea varieties',
            count : 0,
            price:20
        },
        {
            id:8,
            image: 'https://png.pngtree.com/png-vector/20230831/ourmid/pngtree-a-cup-of-tea-with-leaves-tea-png-image_9193006.png',
            product:'Tulsi Tea',
            category:'Tea varieties',
            count : 0,
            price:30
        },
        {
            id:9,
            image: 'https://static.vecteezy.com/system/resources/previews/055/133/781/non_2x/refreshing-iced-tea-with-a-lemon-twist-and-fresh-mint-leaves-served-in-a-clear-glass-isolated-on-transparent-background-free-png.png',
            product:'Ice Tea',
            category:'Tea varieties',
            count : 0,
            price:40
        },
        {
            id:10,
            image: 'https://www.thesouthindiancoffeehouse.com/wp-content/uploads/2023/06/sich-coffee.png',
            product:'Filter Coffee',
            category:'Coffee varieties',
            count : 0,
            price:30
        },
        {
            id:11,
            image: 'https://rosepng.com/wp-content/uploads/2024/09/s11728_cold_coffee_isolated_on_white_background_4c14cfac-1154-4664-8c53-d4f019c2ccc9_0-photoroom.png',
            product:'Cold Coffee',
            category:'Coffee varieties',
            count : 0,
            price:60
        },
        {
            id:12,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/056/606/173/small/impressive-creative-3d-render-of-latte-art-coffee-cup-4k-png.png',
            product:'Espresso',
            category:'Coffee varieties',
            count : 0,
            price:70
        },
        {
            id:13,
            image: 'https://pngimg.com/d/cappuccino_PNG37.png',
            product:'Cappuccino',
            category:'Coffee varieties',
            count : 0,
            price:80
        },
        {
            id:14,
            image: 'https://www.nescafe.com/in/sites/default/files/2023-04/FullCoffeeCups_738x800_CAPPUCCINO.png',
            product:'Café Latte',
            category:'Coffee varieties',
            count : 0,
            price:80
        },
        {
            id:15,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/046/829/060/small/hot-chocolate-cup-isolated-on-transparent-background-png.png',
            product:'Mocha',
            category:'Coffee varieties',
            count : 0,
            price:90
        },
        {
            id:16,
            image: 'https://png.pngtree.com/png-vector/20240529/ourmid/pngtree-espresso-cup-with-a-rich-dark-coffee-shot-png-image_12511778.png',
            product:'Black Coffee',
            category:'Coffee varieties',
            count : 0,
            price:40
        },
        {
            id:17,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/072/103/828/small/refreshing-glass-of-iced-coffee-with-milk-swirls-and-ice-cubes-topped-with-coffee-beans-and-straw-perfect-for-hot-day-png.png',
            product:'Iced Coffee',
            category:'Coffee varieties',
            count : 0,
            price:70
        },
        {
            id:18,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/049/949/568/small/creamy-dessert-with-caramel-drizzle-cut-out-transparent-png.png',
            product:'Frappe',
            category:'Coffee varieties',
            count : 0,
            price:60
        },
        {
            id:19,
            image: 'https://png.pngtree.com/png-vector/20250522/ourmid/pngtree-coffee-cup-with-whipped-cream-caramel-drizzle-hot-beverage-png-image_16345629.png',
            product:'Caramel Coffee',
            category:'Coffee varieties',
            count : 0,
            price:80
        },
        {
            id:20,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/047/489/997/small/glass-of-watermelon-juice-with-straw-and-slice-on-transparent-background-ai-generative-free-png.png',
            product:'Watermelon Juice',
            category:'Fresh Juices',
            count : 0,
            price:50
        },
        {
            id:21,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/044/632/999/small/refreshing-orangy-bliss-enjoy-a-glass-of-orange-juice-with-fresh-orange-slices-free-png.png',
            product:'Orange Juice',
            category:'Fresh Juices',
            count : 0,
            price:60
        },
        {
            id:22,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/055/065/964/small/glass-of-pineapple-juice-with-garnish-png.png',
            product:'Pineapple Juice',
            category:'Fresh Juices',
            count : 0,
            price:60
        },
        {
            id:23,
            image: 'https://png.pngtree.com/png-vector/20240202/ourmid/pngtree-mango-juice-png-png-image_11532085.png',
            product:'Mango Juice',
            category:'Fresh Juices',
            count : 0,
            price:60
        },
        {
            id:24,
            image: 'https://static.vecteezy.com/system/resources/previews/053/718/613/non_2x/refreshing-lemon-mint-drink-in-a-glass-with-fresh-ingredients-free-png.png',
            product:'Lemon mint Juice',
            category:'Fresh Juices',
            count : 0,
            price:40
        },
        {
            id:25,
            image: 'https://wallpapercave.com/wp/wp14645906.png',
            product:'Pomegranate Juice',
            category:'Fresh Juices',
            count : 0,
            price:80
        },
        {
            id:26,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/041/289/653/small/ai-generated-fresh-apple-juice-isolated-on-transparent-background-png.png',
            product:'Apple Juice',
            category:'Fresh Juices',
            count : 0,
            price:70
        },
        {
            id:27,
            image: 'https://png.pngtree.com/png-vector/20240522/ourmid/pngtree-musk-melon-juice-isloated-on-transparent-background-png-image_12478909.png',
            product:'Muskmelon Juice',
            category:'Fresh Juices',
            count : 0,
            price:60
        },
        {
            id:28,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/046/828/824/small/glass-of-grape-juice-isolated-on-transparent-background-png.png',
            product:'Grape Juice',
            category:'Fresh Juices',
            count : 0,
            price:60
        },
        {
            id:29,
            image: 'https://png.pngtree.com/png-clipart/20230309/ourmid/pngtree-sugarcane-juice-png-image_6640203.png',
            product:'Sugarcane Juice',
            category:'Fresh Juices',
            count : 0,
            price:50
        },
        {
            id:30,
            image: 'https://png.pngtree.com/png-vector/20240607/ourmid/pngtree-healthy-kiwi-smoothie-juice-glass-with-fruits-png-image_12645535.png',
            product:'Kiwi Juice',
            category:'Fresh Juices',
            count : 0,
            price:60
        },
        {
            id:31,
            image: 'https://img.pikbest.com/png-images/20250510/green-coconut-with-straw-and-visible-water-black-background_11707894.png!sw800',
            product:'Tender Coconut',
            category:'Fresh Juices',
            count : 0,
            price:70
        },
        {
            id:32,
            image: 'https://wallpapers.com/images/hd/chocolate-milkshake-png-05212024-hkm632paawr5thbo.jpg',
            product:'Chocolate Milkshake',
            category:'Milkshakes',
            count : 0,
            price:80
        },
        {
            id:33,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/065/621/410/small_2x/vanilla-milkshake-treat-on-transparent-background-png.png',
            product:'Vannila Milkshake',
            category:'Milkshakes',
            count : 0,
            price:70
        },
        {
            id:34,
            image: 'https://static.vecteezy.com/system/resources/previews/059/465/296/non_2x/a-tall-glass-filled-with-a-strawberry-milkshake-topped-with-whipped-cream-and-a-strawberry-slice-transparent-background-free-png.png',
            product:'Strawberry Milkshake',
            category:'Milkshakes',
            count : 0,
            price:80
        },
        {
            id:35,
            image: 'https://wallpapers.com/images/thumbnail/oreo-milkshake-png-rid6-s88eayfdfeki9mng.webp',
            product:'Oreo Milkshake',
            category:'Milkshakes',
            count : 0,
            price:90
        },
        {
            id:36,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/035/675/719/small_2x/ai-generated-banana-smoothie-in-a-glass-free-png.png',
            product:'Banana Milkshake',
            category:'Milkshakes',
            count : 0,
            price:70
        },
        {
            id:37,
            image: 'https://5.imimg.com/data5/ECOM/Default/2023/7/330217112/JM/WQ/BF/64318608/mprxgrrokzsfp-kitkatshake-removebg-preview.png',
            product:'Kitkat Milkshake',
            category:'Milkshakes',
            count : 0,
            price:110
        },
        {
            id:38,
            image: 'https://wallpapers.com/images/hd/pistachio-milkshake-png-05242024-fv53urq2cmroo4u3.jpg',
            product:'Pistachio Milkshake',
            category:'Milkshakes',
            count : 0,
            price:80
        },
        {
            id:39,
            image: 'https://wallpapers.com/images/hd/salted-caramel-milkshake-png-4-ldicsduetrbvl30j.jpg',
            product:'Butterscotch Milkshake',
            category:'Milkshakes',
            count : 0,
            price:90
        },
        {
            id:40,
            image: 'https://wallpapers.com/images/thumbnail/almond-milk-milkshake-png-3-9faevefg3mtwsva2.webp',
            product:'Dry fruits Milkshake',
            category:'Milkshakes',
            count : 0,
            price:120
        },
        {
            id:41,
            image: 'https://static.vecteezy.com/system/resources/previews/055/392/143/non_2x/delicious-blueberry-smoothie-with-whipped-cream-isolated-on-transparent-background-free-png.png',
            product:'Blueberry Milkshake',
            category:'Milkshakes',
            count : 0,
            price:90
        },
        {
            id:42,
            image: 'https://png.pngtree.com/png-vector/20250623/ourmid/pngtree-nutty-and-sweet-beverage-traditional-indian-drink-creamy-badam-shake-png-image_16579386.png',
            product:'Badam Milkshake',
            category:'Milkshakes',
            count : 0,
            price:60
        },
        {
            id:43,
            image: 'https://static.vecteezy.com/system/resources/previews/047/829/189/non_2x/almond-shake-in-a-glass-on-transparent-background-free-png.png',
            product:'Dates Milkshake',
            category:'Milkshakes',
            count : 0,
            price:90
        },
        {
            id:44,
            image: 'https://burgerking.com.my/upload/image/Product/28/Ice%20Milo.png',
            product:'Milo Milkshake',
            category:'Milkshakes',
            count : 0,
            price:90
        },
        {
            id:45,
            image: 'https://png.pngtree.com/png-vector/20240820/ourmid/pngtree-delicious-samosa-on-transparent-background-png-image_13554870.png',
            product:'Samosa',
            category:'Snacks',
            count : 0,
            price:15
        },
        {
            id:46,
            image: 'https://png.pngtree.com/png-vector/20231001/ourmid/pngtree-puff-pastry-puff-pastry-png-image_10132211.png',
            product:'Veg puff',
            category:'Snacks',
            count : 0,
            price:25
        },
        {
            id:47,
            image: 'https://bhcchicken.global/wp-content/uploads/2023/10/%EC%82%AC%EC%9D%B4%EB%93%9C-BBURING-FRENCH-FRIES.png',
            product:'French Fries',
            category:'Snacks',
            count : 0,
            price:40
        },
        {
            id:48,
            image: 'https://static.vecteezy.com/system/resources/previews/055/473/714/non_2x/grilled-chicken-sandwich-free-png.png',
            product:'Veg Plain Sandwich',
            category:'Snacks',
            count : 0,
            price:60
        },
        {
            id:49,
            image: 'https://img.pikbest.com/png-images/20241027/grilled-cheese-sandwich-isolated-on-transparent-or-white-background_11012518.png!bw700',
            product:'Veg Cheese Sandwich',
            category:'Snacks',
            count : 0,
            price:70
        },
        {
            id:50,
            image: 'https://png.pngtree.com/png-vector/20240913/ourmid/pngtree-sandwich-png-image_12894796.png',
            product:'Veg Jumbo Sandwich',
            category:'Snacks',
            count : 0,
            price:120
        },
        {
            id:51,
            image: 'https://pngimg.com/d/burger_sandwich_PNG4135.png',
            product:'Veg Cheese Burger',
            category:'Snacks',
            count : 0,
            price:80
        },
        {
            id:52,
            image: 'https://png.pngtree.com/png-vector/20240822/ourmid/pngtree-green-peas-maggie-noodles-instant-served-in-a-bowl-on-transparent-png-image_13591575.png',
            product:'Maggi Noodles',
            category:'Snacks',
            count : 0,
            price:60
        },
        {
            id:53,
            image: 'https://www.myfiesta.kz/wp-content/uploads/2024/11/onion-pakora-1.png',
            product:'Onion Pakoda',
            category:'Snacks',
            count : 0,
            price:30
        },
        {
            id:54,
            image: 'https://png.pngtree.com/png-vector/20250328/ourmid/pngtree-a-plate-of-crispy-onion-bhajis-golden-brown-and-perfectly-fried-png-image_15894372.png',
            product:'Veg Bonda',
            category:'Snacks',
            count : 0,
            price:10
        },
        {
            id:55,
            image: 'https://b.zmtcdn.com/data/o2_assets/4c645917309fe07a8930a731241ae8b81730745907.png',
            product:'Masala Vadai',
            category:'Snacks',
            count : 0,
            price:10
        },
        {
            id:56,
            image: 'https://mysorecafe.com.au/wp-content/uploads/2022/07/Masala-vada-450x450.png',
            product:'Keerai Vadai',
            category:'Snacks',
            count : 0,
            price:12
        },
        {
            id:57,
            image: 'https://madrascafewi.com/wp-content/uploads/2023/04/medhu-vada.png',
            product:'Medhu Vadai',
            category:'Snacks',
            count : 0,
            price:12
        },
        {
            id:58,
            image: 'https://caribbeanspecialtyingredients.com/wp-content/smush-webp/2025/04/soft-cookies-left.png.webp',
            product:'Choco Brownie',
            category:'Desserts',
            count : 0,
            price:80
        },
        {
            id:59,
            image: 'https://static.vecteezy.com/system/resources/previews/025/064/781/non_2x/chocolate-lava-cake-with-ai-generated-free-png.png',
            product:'Choco Lava Cake',
            category:'Desserts',
            count : 0,
            price:100
        },
        {
            id:60,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/041/933/414/small/ai-generated-chocolate-cupcake-with-chocolate-frosting-on-transparent-background-free-png.png',
            product:'Chocolate Cupcake',
            category:'Desserts',
            count : 0,
            price:100
        },
        {
            id:61,
            image: 'https://png.pngtree.com/png-vector/20241227/ourmid/pngtree-red-velvet-cupcake-png-image_14891118.png',
            product:'Red Velvet Cupcake',
            category:'Desserts',
            count : 0,
            price:100
        },
        {
            id:62,
            image: 'https://png.pngtree.com/png-vector/20240816/ourmid/pngtree-vanilla-cupcake-with-frosting-png-image_13505166.png',
            product:'Vanilla Cupcake',
            category:'Desserts',
            count : 0,
            price:100
        },
        {
            id:63,
            image: 'https://rosepng.com/wp-content/uploads/elementor/thumbs/sharia_full_chocolate_cake_isoalted_on_white_background_1ac0eb62-0c08-4e10-89c1-c5ba4d119034-photoroom-png-photoroom-copy-qcjb3fqxouko2frlpvgcjjko81bj5b28rpwka9h7z4.png',
            product:'Chocolate Cake Slice',
            category:'Desserts',
            count : 0,
            price:100
        },
        {
            id:64,
            image: 'https://img.pikbest.com/png-images/20241027/vanilla-cake-slice-isolated-on-transparent-or-white-background-png_11012226.png!sw800',
            product:'Vannila Cake Slice',
            category:'Desserts',
            count : 0,
            price:100
        },
        {
            id:65,
            image: 'https://png.pngtree.com/png-vector/20240710/ourmid/pngtree-fresh-fruit-salad-bowl-png-image_13047618.png',
            product:'Fruit Salad Bowl',
            category:'Desserts',
            count : 0,
            price:100
        },
        {
            id:66,
            image: 'https://png.pngtree.com/png-vector/20231013/ourmid/pngtree-ice-cream-sundae-png-image_10157149.png',
            product:'Sundae',
            category:'Desserts',
            count : 0,
            price:100
        },
        {
            id:67,
            image: 'https://png.pngtree.com/png-vector/20250506/ourmid/pngtree-colorful-falooda-dessert-drink-with-ice-cream-and-nuts-png-image_16157931.png',
            product:'Falooda',
            category:'Desserts',
            count : 0,
            price:100
        },
        {
            id:68,
            image: 'https://png.pngtree.com/png-vector/20250623/ourmid/pngtree-stack-of-waffles-with-berries-and-syrup-png-image_16579329.png',
            product:'Waffle',
            category:'Desserts',
            count : 0,
            price:100
        },
        {
            id:69,
            image: 'https://png.pngtree.com/png-vector/20240820/ourmid/pngtree-a-chocolate-donut-adorned-with-sprinkles-soaring-through-the-air-png-image_13541019.png',
            product:'Donut',
            category:'Desserts',
            count : 0,
            price:100
        },
        {
            id:70,
            image: 'https://png.pngtree.com/png-vector/20231027/ourmid/pngtree-waffle-cone-with-chocolate-ice-cream-png-image_10371198.png',
            product:'Choco cone',
            category:'Icecreams',
            count : 0,
            price:80
        },
        {
            id:71,
            image: 'https://pngimg.com/d/ice_cream_PNG5124.png',
            product:'Rich chocobar',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:72,
            image: 'https://img.pikbest.com/png-images/20250215/a-full-picture-of-chocolate-ice-cream-stick_11522181.png!sw800',
            product:'Chocobar regular',
            category:'Icecreams',
            count : 0,
            price:40
        },
        {
            id:73,
            image: 'https://img.pikbest.com/origin/10/49/94/642pIkbEsTqKT.png!sw800',
            product:'Mini choco cone',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:74,
            image: 'https://rosepng.com/wp-content/uploads/2024/10/s11728_ice_cream_cup_isolated_on_white_background_3f7c4f40-44c8-47dc-9aec-429a13d0b5f5_2-photoroom.png',
            product:'Strawberry icecream cup',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:75,
            image: 'https://rosepng.com/wp-content/uploads/elementor/thumbs/s11728_ice_cream_cup_isolated_on_white_background_3f7c4f40-44c8-47dc-9aec-429a13d0b5f5_3-photoroom-qvvt0eoug5e5oucdn1lj56wsg8aha6jn4pmo6l255s.png',
            product:'Vanilla icecream cup',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:76,
            image: 'https://png.pngtree.com/png-vector/20241211/ourmid/pngtree-delicious-chocolate-ice-cream-packed-in-a-paper-cup-png-image_14724924.png',
            product:'Chocolate icecream cup',
            category:'Icecreams',
            count : 0,
            price:90
        },
        {
            id:77,
            image: 'https://rosepng.com/wp-content/uploads/2024/10/s11728_ice_cream_cup_isolated_on_white_background_3f7c4f40-44c8-47dc-9aec-429a13d0b5f5_0-photoroom.png',
            product:'Butterscotch Icecream Cup',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:78,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/072/880/157/small/vanilla-soft-serve-ice-cream-with-chocolate-syrup-drizzle-in-paper-cup-isolated-on-transparent-background-png.png',
            product:'Caramel Icecream Cup',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:79,
            image: 'https://static.vecteezy.com/system/resources/previews/047/424/468/non_2x/ice-cream-cup-isolated-on-transparent-background-free-png.png',
            product:'Cup Icecream Combo',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:80,
            image: 'https://static.vecteezy.com/system/resources/previews/047/424/383/non_2x/ice-cream-cup-isolated-on-transparent-background-free-png.png',
            product:'Softy Icecream Combo',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:81,
            image: 'https://static.vecteezy.com/system/resources/previews/047/424/400/non_2x/ice-cream-cup-isolated-on-transparent-background-free-png.png',
            product:'Strawberry Icecream Cup',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:82,
            image: 'https://static.vecteezy.com/system/resources/previews/047/424/385/non_2x/ice-cream-cup-isolated-on-transparent-background-free-png.png',
            product:'Strawberry Bucket Icecream',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:83,
            image: 'https://www.pngmart.com/files/3/Ice-Cream-Cup-PNG-Photo.png',
            product:'Creamy Almond Icecream',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:84,
            image: 'https://png.pngtree.com/png-vector/20250408/ourmid/pngtree-pistachio-ice-cream-cone-png-image_15962267.png',
            product:'Pista Cone Icecream',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:85,
            image: 'https://png.pngtree.com/png-vector/20250409/ourmid/pngtree-a-scoop-of-green-pistachio-ice-cream-in-white-bowl-png-image_15962271.png',
            product:'Large Pista Icecream',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:86,
            image: 'https://static.vecteezy.com/system/resources/previews/057/183/703/non_2x/delicious-soft-serve-mango-ice-cream-on-transparent-background-png.png',
            product:'Mango Cone Icecream',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:87,
            image: 'https://static.vecteezy.com/system/resources/previews/055/688/110/non_2x/mango-ice-cream-scoop-on-paper-cup-free-png.png',
            product:'Mango Cup Icecream',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:88,
            image: 'https://png.pngtree.com/png-vector/20250408/ourmid/pngtree-pink-raspberry-ice-cream-scoops-isolated-image-png-image_15927744.png',
            product:'Raspberry Icecream Bowl',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:89,
            image: 'https://static.vecteezy.com/system/resources/previews/046/381/049/non_2x/raspberry-sorbet-ice-cream-in-waffle-cone-with-fresh-raspberry-on-isolated-background-png.png',
            product:'Raspberry Mini Cone Icecream',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:90,
            image: 'https://static.vecteezy.com/system/resources/previews/027/144/824/non_2x/tasty-red-velvet-ice-cream-bowl-isolated-on-transparent-background-free-png.png',
            product:'Redvelvet Icecream Bowl',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:91,
            image: 'https://static.vecteezy.com/system/resources/previews/054/634/952/non_2x/blueberry-ice-cream-with-blueberries-on-a-transparent-background-free-png.png',
            product:'Blueberry Cone Icecream',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:92,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/045/810/152/small/black-raspberry-chip-ice-cream-scoop-on-white-blank-empty-paper-cup-png.png',
            product:'Black Raspberry Icecream Cup',
            category:'Icecreams',
            count : 0,
            price:100
        },
        {
            id:93,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/032/842/920/small/dutch-butter-cookies-isolated-on-transparent-background-png.png',
            product:'Butter Biscuit',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:94,
            image: 'https://atxsweets.com/wp-content/uploads/2021/11/ChocolateChipClearWeb2.png',
            product:'Chocochip Cookie',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:95,
            image: 'https://img.pikbest.com/png-images/20240802/classic-cookie-with-nuts-perfect-biscuit-treat_10694700.png!sw800',
            product:'Almond Cookie',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:96,
            image: 'https://pngimg.com/d/biscuit_PNG41.png',
            product:'Sugar Biscuit',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:97,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/068/382/259/small/shortbread-biscuits-with-a-sugar-dusting-png.png',
            product:'Rusk',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:98,
            image: 'https://pngimg.com/d/biscuit_PNG128.png',
            product:'Jam biscuit',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:99,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/023/982/100/small_2x/oatmeal-cookies-isolated-on-transparent-background-created-with-generative-ai-png.png',
            product:'Oatmeal Cookie',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:100,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/045/912/129/small/delicious-oatmeal-raisin-cookies-with-chewy-texture-cut-out-stock-png.png',
            product:'Dry Grapes Biscuit',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:101,
            image: 'https://png.pngtree.com/png-vector/20231001/ourmid/pngtree-custard-cream-biscuits-isolated-png-image_10134588.png',
            product:'Vanilla Cream Biscuit',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:102,
            image: 'https://png.pngtree.com/png-vector/20250224/ourmid/pngtree-round-sandwich-biscuit-with-chocolate-filling-isolated-on-transparent-background-png-image_15579051.png',
            product:'Choco Cream Biscuit',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:103,
            image: 'https://png.pngtree.com/png-vector/20250111/ourmid/pngtree-vanilla-cream-filled-in-chocolate-biscuit-on-transparent-background-png-image_15141432.png',
            product:'Choco Dipped Cream Biscuit',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:104,
            image: 'https://krbakes.com/cdn/shop/files/Alpicacookies1.webp?v=1723098972&width=480',
            product:'Pista Cookie',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:105,
            image: 'https://png.pngtree.com/png-vector/20250513/ourmid/pngtree-crispy-golden-oatmeal-cookie-with-toasted-oats-perfect-for-homemade-bakery-png-image_16238247.png',
            product:'Peanut Cookie',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:106,
            image: 'https://wallpapers.com/images/featured/biscuit-png-3e6wujjuprx8rmlx.jpg',
            product:'Whole Fiber Cookie',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:107,
            image: 'https://imagedelivery.net/6Q4HLLMjcXxpmSYfQ3vMaw/9c173a76-e766-49f6-fb05-3c0a5b562800/900px',
            product:'Brown Sugar Cookie',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:108,
            image: 'https://wallpapers.com/images/hd/crunchy-wheat-biscuits-png-avn74-jhtic2sbug9f30qz.png',
            product:'Biscuit Sandwich',
            category:'Biscuits',
            count : 0,
            price:100
        },
        {
            id:109,
            image: 'https://png.pngtree.com/png-vector/20231123/ourmid/pngtree-rice-cracker-biscuit-png-image_10700843.png',
            product:'Rice Cracker Biscuit',
            category:'Biscuits',
            count : 0,
            price:100
        },
    ])
                
    useEffect(() => {
        const updated = productdetails.map(product => {
            const cartItem = cart.find(item => item.id === product.id);
            return cartItem ? { ...product, count: cartItem.count } : product;
        });

        setProductdetails(updated);
    }, [cart]);


    function sub(index) { 
        const updated = [...productdetails]    
        if (updated[index].count >= 1){
            updated[index].count -= 1;
            setCart(
                cart.some(item => item.id === updated[index].id)
                    ? cart.map(item =>
                        item.id === updated[index].id
                            ? { ...item, count: updated[index].count }
                            : item
                    )
                    : [...cart, updated[index]]
            );
            setProductdetails(updated);

            Swal.fire({
                title: "Okay! We adjusted your order.",
                timer: 1500,
                icon: "success",
                showConfirmButton: false,

                showClass: {
                    popup: `
                    animate__animated
                    animate__fadeInUp
                    animate__faster
                    `
                },
                hideClass: {
                    popup: `
                    animate__animated
                    animate__fadeOutDown
                    animate__faster
                    `
                }
            });
        }
        else if (updated[index].count === 1){
            Swal.fire({
                title: "Removed! That item is now off your list.",
                timer: 1500,
                icon: "success",
                showConfirmButton: false,

                showClass: {
                    popup: `
                    animate__animated
                    animate__fadeInUp
                    animate__faster
                    `
                },
                hideClass: {
                    popup: `
                    animate__animated
                    animate__fadeOutDown
                    animate__faster
                    `
                }
            });
            removeproduct(updated[index]);
        }
    }
    function add(index) {
        const updated = [...productdetails]
        updated[index].count+=1;
            Swal.fire({
                title: "Added! Enjoy the extra treat.",
                timer: 1500,
                icon: "success",
                showConfirmButton: false,

                showClass: {
                    popup: `
                    animate__animated
                    animate__fadeInUp
                    animate__faster
                    `
                },
                hideClass: {
                    popup: `
                    animate__animated
                    animate__fadeOutDown
                    animate__faster
                    `
                }
            });
            setCart(
                cart.some(item => item.id === updated[index].id)
                    ? cart.map(item =>
                        item.id === updated[index].id
                            ? { ...item, count: updated[index].count }
                            : item
                    )
                    : [...cart, updated[index]]
            );
        setProductdetails(updated);
    }
    
    const handleAddToCart = () =>{
        setShowcount(true);
    }
    
    
  return (  
    <div>
        <div className="dropdown">
            <button className="btn dropping px-4 py-2 rounded-4"
                type="button" data-bs-toggle="dropdown">
                Categories
            </button>

            <ul className ="dropdown-menu cafe-dropdown shadow-lg border-0">
                <li><a className ="dropdown-item" href="#">Curated Teas</a></li>
                <li><a className ="dropdown-item" href="#">Master Coffees</a></li>
                <li><a className ="dropdown-item" href="#">Fresh Juices</a></li>
                <li><a className ="dropdown-item" href="#">Crafted Milkshakes</a></li>
                <li><a className ="dropdown-item" href="#">Snack House</a></li>
                <li><a className ="dropdown-item" href="#">Desserts</a></li>
                <li><a className ="dropdown-item" href="#">Ice Cream Bar</a></li>
                <li><a className ="dropdown-item" href="#">Heritage Biscuits</a></li>
            </ul>
            </div>

        <div className="container d-flex align-items-center justify-content-center mt-5   ">
            <div className='row d-flex  align-items-center justify-content-center gap-5 mt-5'>
                {
                    productdetails.map((element,index) => 
                        <div key={index} className='col-lg-3 mb-3'>
                            <div className="card ">
                                <div className="card-body d-flex flex-column align-items-center justify-content-center gap-3">
                                    <div className="proimage">
                                        <img src={element.image} className="card-img-top" alt="..."></img>
                                    </div>
                                    <div className="others">
                                        <h5 className="card-title">{element.product}</h5>
                                        <h6 className="card-title">{element.category}</h6>
                                        <div className="priceandbutton d-flex align-items-center gap-5">
                                            <div className="onelinecart d-flex gap-5">

                                            <h4 className="card-text">₹{element.price}</h4>
                                        {
                                            element.count===0 ?(
                                                <button className='btn' onClick = {()=>add(index)}>Add to cart 🛒</button>
                                            ):(
                                                <div className='pands'>
                                                    <a onClick={()=>sub(index)}><LuCircleMinus /></a>
                                                        <span> {element.count} </span>
                                                    <a onClick={()=>add(index)}><LuCirclePlus /></a>
                                                </div>
                                        )}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    
                                </div>
                            </div>

                        </div>
                    )
                }
            </div>
        </div>
    </div>
  )
}
