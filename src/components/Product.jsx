
import React from 'react'
import './Product.css'
import ProductCard from '../ui/ProductCard'
import card1 from '../assets/card1.png'
import card2 from '../assets/card2.png'
import card3 from '../assets/card3.png'
import card4 from '../assets/card4.png'

const products = [
  { id: 1, title: 'Упаковка', desc: 'Сделано из крафт-бумаги или плотного картона', price: '₽1200', img: card1 },
  { id: 2, title: 'Пакеты', desc: 'С прямоугольным дном. Различные расцветки и дизайн.', price: '₽980', img: card2 },
  { id: 3, title: 'Кейсы', desc: 'Подходит для документов и других бумаг.', price: '₽1600', img: card3 },
  { id: 4, title: 'Другие изделия', desc: 'Нестандартные упаковки и кейсы различных размеров', price: '₽700', img: card4 },
]

export default function Product(){
  return (
    <section className="products">
      <div className="container">
        <h2 className="products__title">Наши продукты</h2>
        <p className="products__subtitle">Короткое описание ассортимента и преимуществ</p>

        <div className="products__grid">
          {products.map(p => (
            <ProductCard key={p.id} title={p.title} desc={p.desc} price={p.price} img={p.img} />
          ))}
        </div>
      </div>
    </section>
  )
}
