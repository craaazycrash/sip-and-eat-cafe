import React, { useState } from 'react'

export const Freshjuices = ({cart, setCart}) => {
    const [juices, setJuices] = useState([
        {
            id:1,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/047/489/997/small/glass-of-watermelon-juice-with-straw-and-slice-on-transparent-background-ai-generative-free-png.png',
            product:'Watermelon Juice',
            category:'Fresh Juices',
            count:1,
            price:50
        },
        {
            id:2,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/044/632/999/small/refreshing-orangy-bliss-enjoy-a-glass-of-orange-juice-with-fresh-orange-slices-free-png.png',
            product:'Orange Juice',
            category:'Fresh Juices',
            count:1,
            price:60
        },
        {
            id:3,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/055/065/964/small/glass-of-pineapple-juice-with-garnish-png.png',
            product:'Pineapple Juice',
            category:'Fresh Juices',
            count:1,
            price:60
        },
        {
            id:4,
            image: 'https://png.pngtree.com/png-vector/20240202/ourmid/pngtree-mango-juice-png-png-image_11532085.png',
            product:'Mango Juice',
            category:'Fresh Juices',
            count:1,
            price:60
        },
        {
            id:5,
            image: 'https://static.vecteezy.com/system/resources/previews/053/718/613/non_2x/refreshing-lemon-mint-drink-in-a-glass-with-fresh-ingredients-free-png.png',
            product:'Lemon mint Juice',
            category:'Fresh Juices',
            count:1,
            price:40
        },
        {
            id:6,
            image: 'https://wallpapercave.com/wp/wp14645906.png',
            product:'Pomegranate Juice',
            category:'Fresh Juices',
            count:1,
            price:80
        },
        {
            id:7,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/041/289/653/small/ai-generated-fresh-apple-juice-isolated-on-transparent-background-png.png',
            product:'Apple Juice',
            category:'Fresh Juices',
            count:1,
            price:70
        },
        {
            id:8,
            image: 'https://png.pngtree.com/png-vector/20240522/ourmid/pngtree-musk-melon-juice-isloated-on-transparent-background-png-image_12478909.png',
            product:'Muskmelon Juice',
            category:'Fresh Juices',
            count:1,
            price:60
        },
        {
            id:9,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/046/828/824/small/glass-of-grape-juice-isolated-on-transparent-background-png.png',
            product:'Grape Juice',
            category:'Fresh Juices',
            count:1,
            price:60
        },
        {
            id:10,
            image: 'https://png.pngtree.com/png-clipart/20230309/ourmid/pngtree-sugarcane-juice-png-image_6640203.png',
            product:'Sugarcane Juice',
            category:'Fresh Juices',
            count:1,
            price:50
        },
        {
            id:11,
            image: 'https://png.pngtree.com/png-vector/20240607/ourmid/pngtree-healthy-kiwi-smoothie-juice-glass-with-fruits-png-image_12645535.png',
            product:'Kiwi Juice',
            category:'Fresh Juices',
            count:1,
            price:60
        },
        {
            id:11,
            image: 'https://img.pikbest.com/png-images/20250510/green-coconut-with-straw-and-visible-water-black-background_11707894.png!sw800',
            product:'Tender Coconut',
            category:'Fresh Juices',
            count:1,
            price:70
        }
    ])
  return (
    <div>
        <div className="container mt-5">
            <div className='row'>
                {
                    juices.map((element,index) => 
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
