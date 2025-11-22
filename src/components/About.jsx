import React from 'react'
import GradientText from '../animations/Gradienttext'


export const About = () => {
  return (
    <div>
        <div className='cover'>

        </div>
        <div className="content">
          <GradientText
            colors={["#FF8A65", "#5D4037", "#FFB997", "#8D6E63", "#FF7043"]}
            animationSpeed={3}
            showBorder={false}
            className="custom-class"
          >
          <h3>Welcome to the happiest little café in town!</h3>

          </GradientText>
            <p>Our story began with a simple dream to create a warm, open space where calmness, 
            comfort, and good flavours come together. We didn’t aim for anything big; we 
            wanted a place where people could relax, breathe, and enjoy a cup of tea or 
            by the riverside.What started as a tiny idea slowly grew into the open-air café 
            see today, a cozy spot touched by fresh breeze, flowing water, and gentle sunlight.
            People visit not just for chai or coffee, but for quiet conversations, peaceful moments,
            and the feeling of being close to nature.Today, we still hold on to that same dream. 
            brew every cup with love, welcome everyone with warmth, and hope you leave a little more peaceful
            than when you arrived. This café did not begin as a business. It began as a feeling, and that feeling
            grows with every sip you take. ☕✨</p>
            <div className="covertwo">
                
            </div>
            <div className="para d-flex flex-column align-items-center justify-content-center">
              <p>Here, the tea is warm, the coffees are creamy, and the vibes are always cozy.We love making your day better — whether it’s with a strong chai, a yummy snack, or just a friendly smile when you walk in. Every drink is made with love, care, and a tiny bit of magic (shh! our secret ingredient ✨).Think of us as your second home — comfy seats, good music, and the perfect place to chill, chat, study, or just escape from the chaos.Come in anytime…</p>
              <h4 className='mb-5 '>Sip, smile, repeat.♾️</h4>
            </div>     
        </div>
    </div>
  )
}
