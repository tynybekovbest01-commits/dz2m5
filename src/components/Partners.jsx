import React from 'react'
import './Partners.css'
import PartnersCard from '../ui/PartnersCard'
import part1 from '../assets/part1.png'
import part2 from '../assets/part2.png'
import part3 from '../assets/part3.png'
import part4 from '../assets/part4.png'

const partners = [
  {id:1, name: 'Hahnemühle', logo: part1},
  {id:2, name: 'Canson', logo: part2},
  {id:3, name: 'Royal Talens', logo: part3},
  {id:4, name: 'Fabriano', logo: part4},
]

export default function Partners(){
  return (
    <section className="partners">
      <div className="container">
        <h2 className="partners__title">Наши партнёры</h2>
        <p className="partners__subtitle">Компании и организации, с которыми мы сотрудничаем</p>

        <div className="partners__list">
          {partners.map(p => <PartnersCard key={p.id} name={p.name} logo={p.logo} />)}
        </div>
      </div>
    </section>
  )
}
