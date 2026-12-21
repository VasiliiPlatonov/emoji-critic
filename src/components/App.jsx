import { Routes, Route, Link, Outlet, useParams, useNavigate } from 'react-router-dom';
import Dashboard from './Dashboard';
import Header from './Header';
import './App.css';

const reviews = [ { id: 'smile', emoji: '😀', title: 'Улыбка' }, { id: 'heart', emoji: '❤️', title: 'Сердце' } ];
function Reviews() { return <section><h2>Обзоры</h2><ul>{reviews.map(review => <li key={review.id}><Link to={review.id}>{review.emoji} {review.title}</Link></li>)}</ul><Outlet /></section>; }
function Review() {
  const { id } = useParams();
  const navigate = useNavigate();
  const review = reviews.find(item => item.id === id);
  if (!review) return <PageNotFound />;
  return <article><h3>{review.emoji} {review.title}</h3><button onClick={() => navigate('/reviews')}>К обзорам</button></article>;
}
function AboutMe() { return <section><h2>Обо мне</h2><nav><Link to="my-story">Моя история</Link><Link to="hobbies">Увлечения</Link><Link to="contact">Контакты</Link></nav><Outlet /></section>; }
function AboutUs() { return <section><h2>О нас</h2><p>Мы изучаем культуру эмодзи.</p></section>; }
function PageNotFound() { return <section><h2>404 — Страница не найдена</h2><p>Ой, здесь ничего нет.</p><Link to="/">На главную</Link></section>; }
export default function App() {
  return <div className="App"><Header /><main><Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/reviews" element={<Reviews />}><Route path=":id" element={<Review />} /></Route>
    <Route path="/about-me" element={<AboutMe />}>
      <Route path="my-story" element={<p>Я изучаю и оцениваю эмодзи.</p>} />
      <Route path="hobbies" element={<p>Мои увлечения — дизайн и культура.</p>} />
      <Route path="contact" element={<p>Свяжитесь с автором через редакцию.</p>} />
    </Route>
    <Route path="/about-us" element={<AboutUs />} />
    <Route path="*" element={<PageNotFound />} />
  </Routes></main></div>;
}
