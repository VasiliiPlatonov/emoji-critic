import { NavLink } from 'react-router-dom';
export default function Header() {
  return <header><h1><NavLink to="/">Emoji Critic</NavLink></h1><nav><NavLink to="/" end>Главная</NavLink><NavLink to="/reviews">Обзоры</NavLink><NavLink to="/about-me">Обо мне</NavLink><NavLink to="/about-us">О нас</NavLink></nav></header>;
}
