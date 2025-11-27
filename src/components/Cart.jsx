import React, { useEffect, useState } from 'react'
import { LuCirclePlus } from "react-icons/lu";
import { LuCircleMinus } from "react-icons/lu";

export const Cart = ({cart,setCart,count}) => {
    const [price,setPrice]  = useState(0);
    const [productdetails, setProductdetails] = useState(cart);

    useEffect(()=>{
        let amt = 0
        cart.filter((filterdata)=> amt = filterdata.price * filterdata.count + amt)
        setPrice(amt)
    },[cart])
    const removeproduct= (params)=>{
        const removedproduct = cart.filter((filterdata)=>filterdata.id != params.id)
        setCart(removedproduct)
    }

    function sub(index) { 
        const updated = [...cart]    
        if (updated[index].count > 1){
            updated[index].count -= 1;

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
            setCart(
                cart.some(item => item.id === updated[index].id)
                    ? cart.map(item =>
                        item.id === updated[index].id
                            ? { ...item, count: updated[index].count }
                            : item
                    )
                    : [...cart, updated[index]]
            );
            setCart(updated);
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
        const updated = [...cart]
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
        setCart(updated);
    }
    
  return (
    <div className='container mt-5  d-flex'>
        
        <div className='row d-flex flex-column align-items-center'>
                {
                    cart.map((element,index) => 
                        <div key={index} className='col-lg-4 mb-3'>
                            <div className="card cart-card mt-5">
                                <div className="card-body d-flex custom-gap align-items-center justify-content-center">
                                    <div className="cartimage">
                                        <img src={element.image} className="card-img-top" alt="..."></img>
                                    </div>
                                    <div className="cartelements d-flex flex-column align-items-center gap-2">
                                        <h5 className="card-title">{element.product}</h5>
                                        <h6 className="card-title">{element.category}</h6>
                                        <p className="card-text">₹ {element.price} * {element.count} = <strong>₹ {element.price*element.count}</strong></p>

                                        <div className="priceandbtn d-flex gap-3">
                                            <button className='btn' onClick={()=>removeproduct(element)}>Delete</button>
                                            <div className="d-flex align-items-center gap-2">
                                                <LuCircleMinus onClick={() => sub(index)} style={{ cursor: "pointer" }} />
                                                <span>{element.count}</span>
                                                <LuCirclePlus onClick={() => add(index)} style={{ cursor: "pointer" }} />
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>
                            </div>

                        </div>
                    )
                }
        </div>
        <div className="bill p-4 mt-4">
            <h4 className="text-center border-bottom border-2 pb-2 mb-4">
                🧾 Sip & Bite - Official Bill
            </h4>

            <div className="w-100 d-flex justify-content-between">
                <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
                <p><strong>Time:</strong> {new Date().toLocaleTimeString()}</p>
            </div>

            <p><strong>Order No:</strong> #{Math.floor(Math.random() * 90000) + 10000}</p>
            <hr />

            <h5 className="text-center mb-3">Order Summary</h5>

            <div className="w-100 d-flex justify-content-between">
                <span>Total Items</span>
                <span><strong>{count}</strong></span>
            </div>

            <div className="w-100 d-flex justify-content-between">
                <span>Subtotal</span>
                <span><strong>₹ {price}.00</strong></span>
            </div>

            <div className="w-100 d-flex justify-content-between">
                <span>GST (5%)</span>
                <span><strong>₹ {(price * 0.05).toFixed(2)}</strong></span>
            </div>

            <div className="w-100 d-flex justify-content-between">
                <span>Service Charge (2%)</span>
                <span><strong>₹ {(price * 0.02).toFixed(2)}</strong></span>
            </div>

            <hr />

            <div className="w-100 d-flex justify-content-between fs-5">
                <strong>Grand Total</strong>
                <strong>₹ {(price + price * 0.07).toFixed(2)}</strong>
            </div>

            <button className="btn w-100 mt-4">Place Order</button>

            <p className="text-center mt-4 small text-muted">
                Thank you for dining with us! 🍽️  
                <br/>Visit Again ❤️
            </p>
        </div>
        {/* <div className="total card d-flex flex-column align-items-center justify-content-center fixed gap-3"> <h4 className="border-bottom border-4 border-primary pb-1 mb-5">Order Summary</h4> <h5>Total Items: {count}</h5> <h5>Total Price: ₹ {price}.00</h5> <button className='btn btn-warning'>Place Order</button> </div> */}
    </div>
    
  )
}
