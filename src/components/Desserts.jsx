import React, { useState } from 'react'

export const Desserts = ({cart,setCart}) => {
    const [dessertdetails, setDessertdetails] = useState([
        {
            id:1,
            image: 'https://caribbeanspecialtyingredients.com/wp-content/smush-webp/2025/04/soft-cookies-left.png.webp',
            product:'Choco Brownie',
            category:'Desserts',
            count:1,
            price:80
        },
        {
            id:2,
            image: 'https://static.vecteezy.com/system/resources/previews/025/064/781/non_2x/chocolate-lava-cake-with-ai-generated-free-png.png',
            product:'Choco Lava Cake',
            category:'Desserts',
            count:1,
            price:100
        },
        {
            id:3,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/041/933/414/small/ai-generated-chocolate-cupcake-with-chocolate-frosting-on-transparent-background-free-png.png',
            product:'Chocolate Cupcake',
            category:'Desserts',
            count:1,
            price:100
        },
        {
            id:4,
            image: 'https://png.pngtree.com/png-vector/20241227/ourmid/pngtree-red-velvet-cupcake-png-image_14891118.png',
            product:'Red Velvet Cupcake',
            category:'Desserts',
            count:1,
            price:100
        },
        {
            id:5,
            image: 'https://png.pngtree.com/png-vector/20240816/ourmid/pngtree-vanilla-cupcake-with-frosting-png-image_13505166.png',
            product:'Vanilla Cupcake',
            category:'Desserts',
            count:1,
            price:100
        },
        {
            id:6,
            image: 'https://rosepng.com/wp-content/uploads/elementor/thumbs/sharia_full_chocolate_cake_isoalted_on_white_background_1ac0eb62-0c08-4e10-89c1-c5ba4d119034-photoroom-png-photoroom-copy-qcjb3fqxouko2frlpvgcjjko81bj5b28rpwka9h7z4.png',
            product:'Chocolate Cake Slice',
            category:'Desserts',
            count:1,
            price:100
        },
        {
            id:7,
            image: 'https://img.pikbest.com/png-images/20241027/vanilla-cake-slice-isolated-on-transparent-or-white-background-png_11012226.png!sw800',
            product:'Vannila Cake Slice',
            category:'Desserts',
            count:1,
            price:100
        },
        {
            id:8,
            image: 'https://png.pngtree.com/png-vector/20240710/ourmid/pngtree-fresh-fruit-salad-bowl-png-image_13047618.png',
            product:'Fruit Salad Bowl',
            category:'Desserts',
            count:1,
            price:100
        },
        {
            id:9,
            image: 'https://png.pngtree.com/png-vector/20231013/ourmid/pngtree-ice-cream-sundae-png-image_10157149.png',
            product:'Sundae',
            category:'Desserts',
            count:1,
            price:100
        },
        {
            id:10,
            image: 'https://png.pngtree.com/png-vector/20250506/ourmid/pngtree-colorful-falooda-dessert-drink-with-ice-cream-and-nuts-png-image_16157931.png',
            product:'Falooda',
            category:'Desserts',
            count:1,
            price:100
        },
        {
            id:11,
            image: 'https://png.pngtree.com/png-vector/20250623/ourmid/pngtree-stack-of-waffles-with-berries-and-syrup-png-image_16579329.png',
            product:'Waffle',
            category:'Desserts',
            count:1,
            price:100
        },
        {
            id:12,
            image: 'https://png.pngtree.com/png-vector/20240820/ourmid/pngtree-a-chocolate-donut-adorned-with-sprinkles-soaring-through-the-air-png-image_13541019.png',
            product:'Donut',
            category:'Desserts',
            count:1,
            price:100
        }
    ])
  return (
    <div>
        <div className="container mt-5">
            <div className='row'>
                {
                    dessertdetails.map((element,index) => 
                        <div key={index} className='col-lg-4 mb-3'>
                            <div class="card">
                                <div class="card-body">
                                    <img src={element.image} class="card-img-top" alt="..."></img>
                                    <h5 class="card-title">{element.product}</h5>
                                    <h6 class="card-title">{element.category}</h6>
                                    <p class="card-text">₹{element.price}</p>
                                    <button className='btn btn-warning' onClick={()=>setCart([...cart,element], alert("Item added to Cart Successfully..."))} >Add to cart</button>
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
