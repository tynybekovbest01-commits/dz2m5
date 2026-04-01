import logo from '../assets/logo.svg';
import searchExit from '../assets/searchExit.png';

export default function Header() {
  return (
    <header className="flex justify-between py-7.5">
      <div>
        <img src={logo} alt="logo" />
      </div>
      <nav className='flex gap-15'>
        <li>Продукция</li>
        <li>Материалы</li>
        <li>О нас</li>
        <li>Контакты</li>
        <div>
          <img src={searchExit} alt="searchExit" />
        </div>
      </nav>
    </header>
  )
}