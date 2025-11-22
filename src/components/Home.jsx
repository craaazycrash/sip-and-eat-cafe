import React from 'react'
import { About } from './About'
import { Contact } from './Contact'
import { Link } from 'react-router-dom'
import Slideshow from './Slideshow'


export const Home = () => {
  return (
    <div className='containers'>
      <div className="slide d-flex flex-column justify-content-center align-items-cente">
        <div className="coverd d-flex justify-content-center align-items-center">
          <div className="hero d-flex flex-column">
            <h1>Sip the Best, Bite the Rest.</h1>
            <h2>Everything made with flavor and love.</h2>
            <div className="herobuttons d-flex align-items-center">
              <button >Explore</button>
            </div>
        </div>
        <img src="https://static.vecteezy.com/system/resources/previews/051/674/474/non_2x/red-ceramic-cup-of-milk-tea-and-biscuit-on-transparent-background-free-png.png" alt="" />
      </div>
      <Slideshow></Slideshow>
    </div>
      
      <div className="offer d-flex align-items-center justify-content-center">
        <div className="left d-flex flex-column gap-2">
          <h3>BOOK A TABLE OFFER!!</h3>
          <h4>Reserve a table in advance for 4 guests and get:</h4>
          <p>✔ 10% OFF on your total bill</p>
          <p>✔ Priority Seating — No waiting in queues</p>
          <p>✔ Free Welcome Drink for each person</p>
          <p>✔ Special decorated table setup on request ✨</p>
        </div>
          <iframe className='spline' src='https://my.spline.design/cafeteriahoradelalmuerzo-HDJ5WidcgnZNddIsJ6HqL8WV/' frameborder='0' width='100%' height='100%'></iframe>
      </div>
      <div className="category mb-5">
                  <h1>Explore by Categories</h1>
                  <div className='container d-flex gap-2'>
                      <div className="category d-flex flex-column align-items-center">
                      <Link to={"/tea"}><img src="https://img.freepik.com/free-photo/steaming-cup-chai-tea-with-star-anise-cinnamon-sticks-cloves-black-surface_9975-124486.jpg?semt=ais_hybrid&w=740&q=80" alt="" /></Link>
                      <p>Curated Teas</p>
                      </div>
                      <div className="category d-flex flex-column align-items-center">
                      <Link to={"/coffee"}><img src="https://img.freepik.com/free-photo/front-view-brown-coffee-seeds-with-choco-bars-cup-coffee-all-dark-surface-coffee-seed-grain-granule_140725-25920.jpg?semt=ais_incoming&w=740&q=80" alt="" /> </Link>
                      <p>Master Coffees</p>
                      </div>
                      <div className="category d-flex flex-column align-items-center">
                      <Link to={"/juice"}><img src='https://media.istockphoto.com/id/487402642/photo/fresh-juice.jpg?s=612x612&w=0&k=20&c=hjrPG05Pks54_dTutZEd31GIqua9LCG5-sOHMBHq-DA='></img></Link>
                      <p>Fresh Juices</p>
                      </div>
                      <div className="category d-flex flex-column align-items-center">
                      <Link to={"/milkshakes"}><img src='https://t4.ftcdn.net/jpg/02/33/00/19/360_F_233001977_ylLHVj9o2HAoEab4zzM6Kirms6I0XBCM.jpg'></img></Link>  
                      <p>Crafted Milkshakes</p>
                      </div>
                      <div className="category d-flex flex-column align-items-center">
                      <Link to={"/snacks"}><img src='https://img.freepik.com/premium-photo/coriander-kothimbir-vada-samosa-kachori-daal-vada-are-favourite-indian-tea-time-snacks-selective-focus_466689-11081.jpg'></img></Link>
                      <p>Snack House</p>
                      </div>
                      <div className="category d-flex flex-column align-items-center">
                      <Link to={"/desserts"}><img src= 'https://images8.alphacoders.com/107/1072808.jpg'></img></Link>
                      <p>Desserts</p>
                      </div>
                      <div className="category d-flex flex-column align-items-center">
                      <Link to={"/icecreams"}><img src='https://static.vecteezy.com/system/resources/thumbnails/027/807/922/small/set-of-various-flavour-of-ice-cream-scoops-in-waffle-cones-with-sprinkles-decoration-on-bright-background-photo.jpg'></img></Link>
                      <p>Ice Cream Bar</p>
                      </div>
                      <div className="category d-flex flex-column align-items-center">
                      <Link to={"/biscuits"}><img src='https://t3.ftcdn.net/jpg/05/74/68/98/360_F_574689811_OJSjt0Y4Vuoxh01zC4IQ069yEWqkwUbG.jpg'></img></Link>
                      <p>Heritage Biscuits</p>
                      </div>
              </div>
              </div>
      <About></About>
      <Contact></Contact>
    </div>
  )
}




