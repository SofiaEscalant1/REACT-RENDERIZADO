import { Header } from '../Components/Header'
import { CardPizza } from './Cart'

const pizzas = [
{
  name: "napolitana",
  price: 5950,
  "ingredients": ["mozzarella","tomates","jamón","orégano"],
  img: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
  desc: "La pizza napolitana, de masa tierna y delgada pero bordes altos, es la versión propia de la cocina napolitana de la pizza redonda.",
  id: "p001"
},
{
  name: "española",
  price: 7250,
  img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
  ingredients: ["mozzarella","tomates","jamón","choricillo"],
  desc: "Pizza clásica con base de harina, salsa de tomate, queso y una combinación de ingredientes horneados.",
  id: "p002"
},
{
    name: "salame",
    price: 5990,
    ingredients: ["mozzarella","tomates","salame","orégano"],
    img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65",
    desc: "Pizza cubierta con mozzarella, tomate, salame y especias al estilo tradicional.",
    id: "p003"
},
{
  name: "cuatro estaciones",
  price: 9590,
  ingredients: ["mozzarella","salame","aceitunas","champiñones"],
  img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002",
  desc: "Pizza con una mezcla de sabores: salame, aceitunas y champiñones.",
  id: "p004"
},
{
  name: "bacon",
  price: 6450,
  ingredients: ["mozzarella","tomates","cherry","bacon","orégano"],
  img: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca",
  desc: "Pizza con mozzarella, tomates cherry, bacon y orégano.",
  id: "p005"
},
{
  name: "pollo picante",
  price: 8500,
  ingredients: ["mozzarella","pimientos","pollo grillé","orégano"],
  img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e',
  desc: 'Pizza con pollo grillado, pimientos y un toque picante.',
  id: 'p006'
}

]

export function Home() {
  return (
    <section className="home-page">
      <Header />
      <div className="container py-4">
        <div className="row g-4">
          {pizzas.map((pizza) => (
            <div className="col-12 col-md-6 col-lg-4" key={pizza.name}>
              <CardPizza {...pizza} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
