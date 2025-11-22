import React, { useState } from 'react'

export const Biscuits = () => {
    const [biscuits, setBiscuits] = useState([
        {
            id:1,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/032/842/920/small/dutch-butter-cookies-isolated-on-transparent-background-png.png',
            product:'Butter Biscuit',
            category:'Biscuits',
            count:1,
            price:100
        },
        {
            id:2,
            image: 'https://pngimg.com/d/cookie_PNG13645.png',
            product:'Chocochip Cookie',
            category:'Biscuits',
            count:1,
            price:100
        },
        {
            id:3,
            image:'https://pngimg.com/d/biscuit_PNG53.png',
            product:'Marie Light Biscuit',
            category:'Biscuits',
            count:1,
            price:100
        },
        {
            id:4,
            image: 'https://pngimg.com/d/biscuit_PNG41.png',
            product:'Sugar Biscuit',
            category:'Biscuits',
            count:1,
            price:100
        },
        {
            id:5,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/068/382/259/small/shortbread-biscuits-with-a-sugar-dusting-png.png',
            product:'Rusk',
            category:'Biscuits',
            count:1,
            price:100
        },
        {
            id:6,
            image: 'https://pngimg.com/d/biscuit_PNG128.png',
            product:'Jam biscuit',
            category:'Biscuits',
            count:1,
            price:100
        },
        {
            id:7,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/023/982/100/small_2x/oatmeal-cookies-isolated-on-transparent-background-created-with-generative-ai-png.png',
            product:'Oatmeal Cookie',
            category:'Biscuits',
            count:1,
            price:100
        },
        {
            id:8,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/045/912/129/small/delicious-oatmeal-raisin-cookies-with-chewy-texture-cut-out-stock-png.png',
            product: 'Dry Grapes Biscuit',
            category:'Biscuits',
            count:1,
            price:100
        },
        {
            id:9,
            image: 'https://png.pngtree.com/png-vector/20231001/ourmid/pngtree-custard-cream-biscuits-isolated-png-image_10134588.png',
            product:'Vanilla Cream Biscuit',
            category:'Biscuits',
            count:1,
            price:100
        },
        {
            id:10,
            image: 'https://png.pngtree.com/png-vector/20250224/ourmid/pngtree-round-sandwich-biscuit-with-chocolate-filling-isolated-on-transparent-background-png-image_15579051.png',
            product:'Choco Cream Biscuit',
            category:'Biscuits',
            count:1,
            price:100
        },
        {
            id:11,
            image: 'https://png.pngtree.com/png-vector/20250111/ourmid/pngtree-vanilla-cream-filled-in-chocolate-biscuit-on-transparent-background-png-image_15141432.png',
            product:'Choco Dipped Cream Biscuit',
            category:'Biscuits',
            count:1,
            price:100
        }
    ])
  return (
    <div>
        <div className="container mt-5">
            <div className='row'>
                {
                    biscuits.map((element,index) => 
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
