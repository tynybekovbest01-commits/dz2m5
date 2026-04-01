import React from 'react'
import './ProductCard.css'

export default function ProductCard({title, desc, price, img}){
  return (
    <article className="product-card">
      <div className="product-card__thumb">
        {img ? <img src={img} alt={title} /> : <div className="product-card__placeholder">Изображение</div>}
      </div>
      <div className="product-card__content">
        <h3 className="product-card__title">{title}</h3>
        <p className="product-card__meta">Тираж: от 50 штук</p>
        <p className="product-card__desc">{desc}</p>
        <a className="product-card__more" href="#">Подробнее →</a>
      </div>
    </article>
  )
}
