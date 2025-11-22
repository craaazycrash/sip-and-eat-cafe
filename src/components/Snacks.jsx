import React, { useState } from 'react'

export const Snacks = ({cart, setCart}) => {
    const[snacksdetails, setSnacksdetails] = useState([
        {
            id:1,
            image: 'https://png.pngtree.com/png-vector/20240820/ourmid/pngtree-delicious-samosa-on-transparent-background-png-image_13554870.png',
            product:'Samosa',
            category:'Snacks',
            count:1,
            price:15
        },
        {
            id:1,
            image: 'https://png.pngtree.com/png-vector/20231001/ourmid/pngtree-puff-pastry-puff-pastry-png-image_10132211.png',
            product:'Veg puff',
            category:'Snacks',
            count:1,
            price:25
        },
        {
            id:2,
            image: 'https://bhcchicken.global/wp-content/uploads/2023/10/%EC%82%AC%EC%9D%B4%EB%93%9C-BBURING-FRENCH-FRIES.png',
            product:'French Fries',
            category:'Snacks',
            count:1,
            price:40
        },
        {
            id:3,
            image: 'https://static.vecteezy.com/system/resources/previews/055/473/714/non_2x/grilled-chicken-sandwich-free-png.png',
            product:'Veg Plain Sandwich',
            category:'Snacks',
            count:1,
            price:60
        },
        {
            id:4,
            image: 'https://img.pikbest.com/png-images/20241027/grilled-cheese-sandwich-isolated-on-transparent-or-white-background_11012518.png!bw700',
            product:'Veg Cheese Sandwich',
            category:'Snacks',
            count:1,
            price:70
        },
        {
            id:5,
            image: 'https://png.pngtree.com/png-vector/20240913/ourmid/pngtree-sandwich-png-image_12894796.png',
            product:'Veg Jumbo Sandwich',
            category:'Snacks',
            count:1,
            price:120
        },
        {
            id:6,
            image: 'https://pngimg.com/d/burger_sandwich_PNG4135.png',
            product:'Veg Cheese Burger',
            category:'Snacks',
            count:1,
            price:80
        },
        {
            id:7,
            image: 'https://png.pngtree.com/png-vector/20240822/ourmid/pngtree-green-peas-maggie-noodles-instant-served-in-a-bowl-on-transparent-png-image_13591575.png',
            product:'Maggi Noodles',
            category:'Snacks',
            count:1,
            price:60
        },
        {
            id:8,
            image: 'https://www.myfiesta.kz/wp-content/uploads/2024/11/onion-pakora-1.png',
            product:'Onion Pakoda',
            category:'Snacks',
            count:1,
            price:30
        },
        {
            id:9,
            image: 'https://png.pngtree.com/png-vector/20250328/ourmid/pngtree-a-plate-of-crispy-onion-bhajis-golden-brown-and-perfectly-fried-png-image_15894372.png',
            product:'Veg Bonda',
            category:'Snacks',
            count:1,
            price:10
        },
        {
            id:10,
            image: 'https://b.zmtcdn.com/data/o2_assets/4c645917309fe07a8930a731241ae8b81730745907.png',
            product:'Masala Vadai',
            category:'Snacks',
            count:1,
            price:10
        },
        {
            id:11,
            image: 'https://mysorecafe.com.au/wp-content/uploads/2022/07/Masala-vada-450x450.png',
            product:'Keerai Vadai',
            category:'Snacks',
            count:1,
            price:12
        },
        {
            id:12,
            image: 'https://madrascafewi.com/wp-content/uploads/2023/04/medhu-vada.png',
            product:'Medhu Vadai',
            category:'Snacks',
            count:1,
            price:12
        }
    ])
  return (
    <div>
        <div className="container mt-5">
            <div className='row'>
                {
                    snacksdetails.map((element,index) => 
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
