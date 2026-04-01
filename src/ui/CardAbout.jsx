import React from 'react'
import card from '../assets/cardAbout.png'
import './CardAbout.css'

export default function CardAbout() {
  return (
    <div className="card-about">
        <img className="card-about__img" src={card} alt="card" />
        <div className="card-about__info">
          <h3 className="card-about__title">V.1</h3>
          <p className="card-about__text">Результат вашего обучения</p>
        </div>
    </div>
  )
}