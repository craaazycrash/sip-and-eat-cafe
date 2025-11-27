import React from 'react'
import { Link } from 'react-router-dom'
import { BsDoorOpen } from "react-icons/bs";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { BiPhoneCall } from "react-icons/bi";
import { GiCoffeeCup } from "react-icons/gi";


export const Contact = () => {
  return (
    <div className='footer d-flex flex-column gap-4 align-items-center justify-content-center mt-5'>
        <div className="footertop d-flex align-items-center justify-content-center">
            <div className="logo d-flex flex-column gap-1 justify-content-center align-items-center">
                <div className="logoname d-flex gap-1 justify-content-center align-items-center mt-5">
                    <div className="cofflogo">
                        <GiCoffeeCup size={30} color="#FFFFFF"/>
                    </div>
                    <h2 className = 'font'>Sip & Bite</h2>
                </div>
                <div>
                    <p>Where every sip delights and every bite satisfies.</p>
                </div>
                <div className="div d-flex align-items-center gap-5">
                    <div className="div d-flex flex-column">
                        <h6 className = 'font'>Call Us </h6>
                        <p><BiPhoneCall /> +91 12345 67890</p>
                    </div>
                    <div className="div d-flex flex-column">
                        <h6 className = 'font'>We're Open </h6>
                        <p><BsDoorOpen /> Everyday 24/7</p>
                    </div>
                </div>             
                <div className="div d-flex flex-column align-items-center">
                    <h6 className = 'font'>Visit Us</h6>
                    <p><HiOutlineLocationMarker /> No.30, Tailors street, T.Nagar, Chennai - 600017.</p>
                </div>
            </div>
            <div className="secondline d-flex justify-content-center align-items-center mt-5 mb-4">
                <div className="opening d-flex flex-column gap-1 justify-content-center align-items-center">
                    <h6 className = 'font'>ORDER</h6>
                    <p>Menu</p>
                    <p>Offers</p>
                    <p>Gifts</p>
                    <p>Catering</p>
                </div>
                <div className="opening d-flex flex-column gap-1 justify-content-center align-items-center">
                    <h6 className = 'font'>BOOK</h6>
                    <p>Party Hall</p>
                    <p>Family Offer</p>
                    <p>Friends Offer</p>
                    <p>Bulk Order</p>
                </div>
                <div className="location d-flex flex-column gap-1 justify-content-center align-items-center">
                    <h6 className = 'font'>READ</h6>
                    <p>About Us</p>
                    <p>Privacy</p>
                    <p>Terms</p>
                    <p>Certifications</p>
                </div>
                <div className="call d-flex flex-column gap-1 justify-content-center align-items-center">
                    <h6 className = 'font'>FOLLOW</h6>
                    <p>Twitter</p>
                    <p>Instagram</p>
                    <p>FaceBook</p>
                    <p>YouTube</p>
                </div>
            </div>
        </div>
        <div className="line">

        </div>
        <div className="footer-bottom d-flex align-items-center">
                    <p>Copyrights © 2025. All Rights Reserved.</p> 
        </div>
    </div>
   
  )
}
