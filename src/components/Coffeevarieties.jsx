import React, { useState } from 'react'

export const Coffeevarieties = ({cart,setCart}) => {
    const [coffeedetails, setCoffeedetails] = useState([
        {
            id:1,
            image: 'https://www.thesouthindiancoffeehouse.com/wp-content/uploads/2023/06/sich-coffee.png',
            product:'Filter Coffee',
            category:'Coffee varieties',
            count:1,
            price:30
        },
        {
            id:2,
            image: 'https://rosepng.com/wp-content/uploads/2024/09/s11728_cold_coffee_isolated_on_white_background_4c14cfac-1154-4664-8c53-d4f019c2ccc9_0-photoroom.png',
            product:'Cold Coffee',
            category:'Coffee varieties',
            count:1,
            price:60
        },
        {
            id:3,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/056/606/173/small/impressive-creative-3d-render-of-latte-art-coffee-cup-4k-png.png',
            product:'Espresso',
            category:'Coffee varieties',
            count:1,
            price:70
        },
        {
            id:4,
            image: 'https://pngimg.com/d/cappuccino_PNG37.png',
            product:'Cappuccino',
            category:'Coffee varieties',
            count:1,
            price:80
        },
        {
            id:5,
            image: 'https://www.nescafe.com/in/sites/default/files/2023-04/FullCoffeeCups_738x800_CAPPUCCINO.png',
            product:'Café Latte',
            category:'Coffee varieties',
            count:1,
            price:80
        },
        {
            id:6,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/046/829/060/small/hot-chocolate-cup-isolated-on-transparent-background-png.png',
            product:'Mocha',
            category:'Coffee varieties',
            count:1,
            price:90
        },
        {
            id:7,
            image: 'https://png.pngtree.com/png-vector/20240529/ourmid/pngtree-espresso-cup-with-a-rich-dark-coffee-shot-png-image_12511778.png',
            product:'Black Coffee',
            category:'Coffee varieties',
            count:1,
            price:40
        },
        {
            id:8,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/072/103/828/small/refreshing-glass-of-iced-coffee-with-milk-swirls-and-ice-cubes-topped-with-coffee-beans-and-straw-perfect-for-hot-day-png.png',
            product:'Iced Coffee',
            category:'Coffee varieties',
            count:1,
            price:70
        },
        {
            id:9,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/049/949/568/small/creamy-dessert-with-caramel-drizzle-cut-out-transparent-png.png',
            product:'Frappe',
            category:'Coffee varieties',
            count:1,
            price:60
        },
        {
            id:10,
            image: 'https://png.pngtree.com/png-vector/20250522/ourmid/pngtree-coffee-cup-with-whipped-cream-caramel-drizzle-hot-beverage-png-image_16345629.png',
            product:'Caramel Coffee',
            category:'Coffee varieties',
            count:1,
            price:80
        }
    ])
  return (
    <div>
        <div className="container mt-5">
            <div className='row'>
                {
                    coffeedetails.map((element,index) => 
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
