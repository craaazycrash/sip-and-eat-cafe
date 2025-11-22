import React, { useState } from 'react'

export const Milkshakes = ({cart, setCart}) => {
    const [shakes, setshakes] = useState([
        {
            id:1,
            image: 'https://wallpapers.com/images/hd/chocolate-milkshake-png-05212024-hkm632paawr5thbo.jpg',
            product:'Chocolate Milkshake',
            category:'Milkshakes',
            count:1,
            price:80
        },
        {
            id:2,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/065/621/410/small_2x/vanilla-milkshake-treat-on-transparent-background-png.png',
            product:'Vannila Milkshake',
            category:'Milkshakes',
            count:1,
            price:70
        },
        {
            id:3,
            image: 'https://static.vecteezy.com/system/resources/previews/059/465/296/non_2x/a-tall-glass-filled-with-a-strawberry-milkshake-topped-with-whipped-cream-and-a-strawberry-slice-transparent-background-free-png.png',
            product:'Strawberry Milkshake',
            category:'Milkshakes',
            count:1,
            price:80
        },
        {
            id:4,
            image: 'https://wallpapers.com/images/thumbnail/oreo-milkshake-png-rid6-s88eayfdfeki9mng.webp',
            product:'Oreo Milkshake',
            category:'Milkshakes',
            count:1,
            price:90
        },
        {
            id:5,
            image: 'https://static.vecteezy.com/system/resources/thumbnails/035/675/719/small_2x/ai-generated-banana-smoothie-in-a-glass-free-png.png',
            product:'Banana Milkshake',
            category:'Milkshakes',
            count:1,
            price:70
        },
        {
            id:6,
            image: 'https://5.imimg.com/data5/ECOM/Default/2023/7/330217112/JM/WQ/BF/64318608/mprxgrrokzsfp-kitkatshake-removebg-preview.png',
            product:'Kitkat Milkshake',
            category:'Milkshakes',
            count:1,
            price:110
        },
        {
            id:7,
            image: 'https://wallpapers.com/images/hd/pistachio-milkshake-png-05242024-fv53urq2cmroo4u3.jpg',
            product:'Pistachio Milkshake',
            category:'Milkshakes',
            count:1,
            price:80
        },
        {
            id:8,
            image: 'https://wallpapers.com/images/hd/salted-caramel-milkshake-png-4-ldicsduetrbvl30j.jpg',
            product:'Butterscotch Milkshake',
            category:'Milkshakes',
            count:1,
            price:90
        },
        {
            id:9,
            image: 'https://wallpapers.com/images/thumbnail/almond-milk-milkshake-png-3-9faevefg3mtwsva2.webp',
            product:'Dry fruits Milkshake',
            category:'Milkshakes',
            count:1,
            price:120
        },
        {
            id:10,
            image: 'https://static.vecteezy.com/system/resources/previews/055/392/143/non_2x/delicious-blueberry-smoothie-with-whipped-cream-isolated-on-transparent-background-free-png.png',
            product:'Blueberry Milkshake',
            category:'Milkshakes',
            count:1,
            price:90
        },
        {
            id:11,
            image: 'https://png.pngtree.com/png-vector/20250623/ourmid/pngtree-nutty-and-sweet-beverage-traditional-indian-drink-creamy-badam-shake-png-image_16579386.png',
            product:'Badam Milkshake',
            category:'Milkshakes',
            count:1,
            price:60
        },
        {
            id:12,
            image: 'https://static.vecteezy.com/system/resources/previews/047/829/189/non_2x/almond-shake-in-a-glass-on-transparent-background-free-png.png',
            product:'Dates Milkshake',
            category:'Milkshakes',
            count:1,
            price:90
        },
        {
            id:13,
            image: 'https://burgerking.com.my/upload/image/Product/28/Ice%20Milo.png',
            product:'Milo Milkshake',
            category:'Milkshakes',
            count:1,
            price:90
        }
    ])
  return (
    <div>
        <div className="container mt-5">
            <div className='row'>
                {
                    shakes.map((element,index) => 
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
