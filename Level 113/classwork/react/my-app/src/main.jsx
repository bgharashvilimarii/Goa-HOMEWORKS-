import { createRoot } from 'react-dom/client'
const films = (
  <div className="filmcard">
    <h1>The Lord of the Rings: The Two Towers</h1>
    <p>2002</p>
    <h2>#9</h2>
    <p>While Frodo and 
      Sam edge closer to Mordor
      with the help of the shifty Gollum, 
      the divided fellowship makes a stand against
      Sauron's new ally, Saruman, and his hordes of Isengard.</p>
      <img src="src/assets/image.png" alt=""/>
  </div>
)

createRoot(document.getElementById('root')).render(films)


