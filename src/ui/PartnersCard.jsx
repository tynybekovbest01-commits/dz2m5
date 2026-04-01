import React from 'react'
import './PartnersCard.css'

export default function PartnersCard({name, logo}){
  return (
    <div className="partner-card">
      {logo ? (
        <div className="partner-card__logo">
          <img src={logo} alt={name} />
        </div>
      ) : (
        <div className="partner-card__logo partner-card__logo--text">{name}</div>
      )}
    </div>
  )
}
