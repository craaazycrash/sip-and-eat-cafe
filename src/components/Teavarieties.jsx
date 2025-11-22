import React, { useState } from 'react'

export const Teavarieties = ({cart, setCart}) => {
  const [teadetails, setTeadetails] = useState([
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
  ])
    
  return (
    <div>
        <div className="container d-flex align-items-center justify-content-center mt-5">
                    <div className='row d-flex  align-items-center justify-content-center custom-gaps mt-5'>
                        {
                            teadetails.map((element,index) => 
                                <div key={index} className='col-lg-3 mb-3'>
                                    <div className="card">
                                        <div className="card-body d-flex flex-column align-items-center justify-content-center gap-3">
                                            <div className="proimage">
                                                <img src={element.image} className="card-img-top" alt="..."></img>
                                            </div>
                                            <div className="others">
                                                <h5 className="card-title">{element.product}</h5>
                                                <h6 className="card-title">{element.category}</h6>
                                                <div className="priceandbutton d-flex align-items-center gap-5">
                                                    <h4 className="card-text">₹{element.price}</h4>
                                                {
                                                    element.count===0 ?(
                                                        <button className='btn ' onClick = {()=>add(index)}>Add to cart 🛒</button>
                                                    ):(
                                                        <div>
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
                            )
                        }
                    </div>
                </div>
    </div>
  )
}
