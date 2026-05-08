import React from 'react'
import './Card.css'
import main from '../../assets/main.png'
import Chinese from '../../assets/Chinese.png'
import Starters from '../../assets/Starters.png'
import Soups from '../../assets/Soups.png'
import Platters from '../../assets/Platters.png'
import Bowls from '../../assets/Bowls.png'




export default function Card() {
  const items = [
    {title: 'Main Course', image: main},
    {title: 'Chinese', image: Chinese},
    {title: 'Starters', image: Starters},
    {title: 'Soups', image: Soups},
    {title: 'Platters', image: Platters},
    {title: 'Bowls', image: Bowls},
  
  ]
  return (
    <>
    <div className='para-container'>
        <p className='text'>
          When you place an order with us, you're not only enjoying 
        delicious food and impeccable service but also directly helping 
        to improve the lives of people in the community.</p>
    </div>
    <div className='grid-container'>
      {items.map((item, index) => (
        <div className='card' key={index}>
          <img src={item.image} alt={item.title} />
          <div className='overlay'>
            <h2>{item.title}</h2>
          </div>
        </div>
      ))}
    </div>
    </>
  )
}
