import './App.css'
import Header from './components/Header.jsx'
import ProductCard from './components/ProductCard.jsx'


export default function app(){

  return(
    <>
      <Header businessName="LaEsquina" isOpen={true}></Header>
      <section className="hero">
                <div className="container hero-content">
                    <div className="hero-text">
                        <p className="eyebrow">Desde 1998 · Matagalpa, Nicaragua</p>
                        <h1 className="hero-title">Café de altura, servido a <em class="highlight">una cuadra</em> de tu casa.</h1>
                        <p className="hero-description">Tostamos cada semana el grano de fincas del norte y lo preparamos como en casa: sin prisa y con mucho cariño.</p>
                        <div className="hero-actions">
                            <a className="button" href="#">Ver el menú</a>
                            <a className="button button-outline" href="#">Cómo llegar</a>
                        </div>
                    </div>
                    <img className="hero-image" src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1000&q=70" alt="Barra de la cafetería con la máquina de espresso"></img>
                </div>
            </section>
      <section className="menu-section">
                <div className="container">
                    <h2 className="section-title">Nuestro menú</h2>

                    <div className="menu-layout">
                        <div className="menu-list">
                                <ProductCard name="Café Negro" price={40} inStock={true} img="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=70" />
                                <ProductCard name="Cappucino" price={75} inStock={true} img="https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=70" />
                                <ProductCard name="Latte" price={80} inStock={false} img="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=70"/>
                                <ProductCard name="Café Frío" price={85} inStock={true} img="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=70"/>
                                <ProductCard name="Latte Frío" price={90} inStock={false} img="https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=70"/>
                        </div>
    
                    </div>
                </div>
            </section>

    </>
  )
}


