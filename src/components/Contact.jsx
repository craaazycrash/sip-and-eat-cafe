import React from 'react'
import { Link } from 'react-router-dom'
import { GrInstagram } from "react-icons/gr";
import { MdOutlineMail } from "react-icons/md";
import { PiTwitterLogoBold } from "react-icons/pi"; 
import { FiYoutube } from "react-icons/fi";
import { ImWhatsapp } from "react-icons/im";
import { BsDoorOpen } from "react-icons/bs";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { BiPhoneCall } from "react-icons/bi";
import { GiCoffeeCup } from "react-icons/gi";


export const Contact = () => {
  return (
    <div className='footer d-fex flex-column gap-4 align-items-center justify-content-center mt-5'>
        <div className="logo d-flex flex-column gap-1 justify-content-center align-items-center">
            <div className="logoname d-flex gap-1 justify-content-center align-items-center mt-5">
                <div className="cofflogo">
                    <GiCoffeeCup/>
                </div>
                <h2 className = 'font'>Sip & Bite</h2>
            </div>
            <div>
                <p>Where every sip delights and every bite satisfies.</p>
            </div>
        </div>
        <div className="secondline d-flex customgaps justify-content-center align-items-center mt-5 mb-4">
            <div className="opening d-flex flex-column gap-1 justify-content-center align-items-center">
                <h4 className = 'font'>We're Open </h4>
                <p><BsDoorOpen /> Everyday 24/7</p>
            </div>
            <div className="location d-flex flex-column gap-1 justify-content-center align-items-center">
                <h4 className = 'font'>Visit Us</h4>
                <p><HiOutlineLocationMarker /> No.30, Tailors street, T.Nagar, Chennai - 600017.</p>
            </div>
            <div className="call d-flex flex-column gap-1 justify-content-center align-items-center">
                <h4 className = 'font'>Call Us </h4>
                <p><BiPhoneCall /> +91 12345 67890</p>
            </div>
        </div>
        <div className="line">

        </div>
        <div className="footer-bottom d-flex justify-content-between align-items-center mt-2 px-4 w-100">
            <div className="lastline">
                <p>Copyrights © 2025 All Rights Reserved</p> 
            </div>
            <div className="medias d-flex gap-4 justify-content-center align-items-center">
                <MdOutlineMail />
                <GrInstagram />
                <PiTwitterLogoBold />
                <FiYoutube />
                <ImWhatsapp />
            </div>
        </div>
    </div>
   
  )
}
