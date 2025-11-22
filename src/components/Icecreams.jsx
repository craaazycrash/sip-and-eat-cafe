import React, { useState } from 'react'

export const Icecreams = () => {
    const [icecreams, setIcecreams] = useState([
        {
            id:1,
            image: 'https://png.pngtree.com/png-vector/20231027/ourmid/pngtree-waffle-cone-with-chocolate-ice-cream-png-image_10371198.png',
            product:'Choco cone',
            category:'Icecreams',
            count:1,
            price:80
        },
        {
            id:2,
            image: 'https://pngimg.com/d/ice_cream_PNG5124.png',
            product:'Rich chocobar',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:3,
            image: 'https://img.pikbest.com/png-images/20250215/a-full-picture-of-chocolate-ice-cream-stick_11522181.png!sw800',
            product:'Chocobar regular',
            category:'Icecreams',
            count:1,
            price:40
        },
        {
            id:4,
            image: 'https://img.pikbest.com/origin/10/49/94/642pIkbEsTqKT.png!sw800',
            product:'Mini choco cone',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:5,
            image: 'https://rosepng.com/wp-content/uploads/2024/10/s11728_ice_cream_cup_isolated_on_white_background_3f7c4f40-44c8-47dc-9aec-429a13d0b5f5_2-photoroom.png',
            product:'Rich Strawberry icecream cup',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:6,
            image: 'https://rosepng.com/wp-content/uploads/elementor/thumbs/s11728_ice_cream_cup_isolated_on_white_background_3f7c4f40-44c8-47dc-9aec-429a13d0b5f5_3-photoroom-qvvt0eoug5e5oucdn1lj56wsg8aha6jn4pmo6l255s.png',
            product:'Vanilla icecream cup',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:7,
            image: 'https://png.pngtree.com/png-vector/20241211/ourmid/pngtree-delicious-chocolate-ice-cream-packed-in-a-paper-cup-png-image_14724924.png',
            product:'Chocolate icecream cup',
            category:'Icecreams',
            count:1,
            price:90
        },
        {
            id:8,
            image: 'https://rosepng.com/wp-content/uploads/2024/10/s11728_ice_cream_cup_isolated_on_white_background_3f7c4f40-44c8-47dc-9aec-429a13d0b5f5_0-photoroom.png',
            product:'Butterscotch Icecream Cup',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:9,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/072/880/157/small/vanilla-soft-serve-ice-cream-with-chocolate-syrup-drizzle-in-paper-cup-isolated-on-transparent-background-png.png',
            product:'Caramel Icecream Cup',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:10,
            image: 'https://static.vecteezy.com/system/resources/previews/047/424/468/non_2x/ice-cream-cup-isolated-on-transparent-background-free-png.png',
            product:'Cup Icecream Combo',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:11,
            image: 'https://static.vecteezy.com/system/resources/previews/047/424/383/non_2x/ice-cream-cup-isolated-on-transparent-background-free-png.png',
            product:'Softy Icecream Combo',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:12,
            image: 'https://static.vecteezy.com/system/resources/previews/047/424/400/non_2x/ice-cream-cup-isolated-on-transparent-background-free-png.png',
            product:'Strawberry Icecream Cup',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:13,
            image: 'https://static.vecteezy.com/system/resources/previews/047/424/385/non_2x/ice-cream-cup-isolated-on-transparent-background-free-png.png',
            product:'Strawberry Bucket Icecream',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:14,
            image: 'https://www.pngmart.com/files/3/Ice-Cream-Cup-PNG-Photo.png',
            product:'Creamy Almond Icecream',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:15,
            image: 'https://png.pngtree.com/png-vector/20250408/ourmid/pngtree-pistachio-ice-cream-cone-png-image_15962267.png',
            product:'Pista Cone Icecream',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:16,
            image: 'https://png.pngtree.com/png-vector/20250409/ourmid/pngtree-a-scoop-of-green-pistachio-ice-cream-in-white-bowl-png-image_15962271.png',
            product:'Large Pista Icecream',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:17,
            image: 'https://static.vecteezy.com/system/resources/previews/057/183/703/non_2x/delicious-soft-serve-mango-ice-cream-on-transparent-background-png.png',
            product:'Mango Cone Icecream',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:18,
            image: 'https://static.vecteezy.com/system/resources/previews/055/688/110/non_2x/mango-ice-cream-scoop-on-paper-cup-free-png.png',
            product:'Mango Cup Icecream',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:19,
            image: 'https://png.pngtree.com/png-vector/20250408/ourmid/pngtree-pink-raspberry-ice-cream-scoops-isolated-image-png-image_15927744.png',
            product:'Raspberry Icecream Bowl',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:20,
            image: 'https://static.vecteezy.com/system/resources/previews/046/381/049/non_2x/raspberry-sorbet-ice-cream-in-waffle-cone-with-fresh-raspberry-on-isolated-background-png.png',
            product:'Raspberry Mini Cone Icecream',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:21,
            image: 'https://static.vecteezy.com/system/resources/previews/027/144/824/non_2x/tasty-red-velvet-ice-cream-bowl-isolated-on-transparent-background-free-png.png',
            product:'Redvelvet Icecream Bowl',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:22,
            image: 'https://static.vecteezy.com/system/resources/previews/054/634/952/non_2x/blueberry-ice-cream-with-blueberries-on-a-transparent-background-free-png.png',
            product:'Blueberry Cone Icecream',
            category:'Icecreams',
            count:1,
            price:100
        },
        {
            id:23,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/045/810/152/small/black-raspberry-chip-ice-cream-scoop-on-white-blank-empty-paper-cup-png.png',
            product:'Black Raspberry Icecream Cup',
            category:'Icecreams',
            count:1,
            price:100
        }
    ])
  return (
    <div>
        <div className="container mt-5">
            <div className='row'>
                {
                    icecreams.map((element,index) => 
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
