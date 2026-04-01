import React from 'react'
import mainBg from '../assets/mainBg.png';

export default function Main() {
  return (
    <section className='flex justify-between mt-15 items-center'>
        <div className='max-w-111.25'>
            <h1 className='text-[60px] text-[#4C5866]'>Простые вещи. Из бумаги</h1>
            <p className='text-[18px] text-[#85859B] my-7.5'>Бума́га (предположительно от итал. bombagia, первоисточником же считается иранский) — волокнистый материал с минеральными добавками. </p>
            <button className='bg-transparent py-5.75 px-22.5 border border-[#7875FE] text-[#7875FE]'>Каталог</button>
        </div>
        <div>
            <img src={mainBg} alt="mainBg" />
        </div>
    </section>
  )
}
