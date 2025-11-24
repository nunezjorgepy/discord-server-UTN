import ProductCard from "./Components/ProductCard/ProductCard"
import MessageContainer from "./Components/MessagesContainer/MessageContainer"
/* 
Cuando una función retorna HTML la llamamos Componente
Los componentes deben ir en UpperCamelCase
Cuando queremos usar un componente, decimos que queremos instanciar un componente
Para instanciar un componentese debe usar el componente "as a component" (como componente)
Ej: <CustomComponent/>
*/

function App() {

  return (
    <div>
      {/* <h1>Hola mundo</h1>
      <button>Hola</button>
      <ProductCard title="TV LG" price={3000} />
      <ProductCard title="TV Noblex" price={4000} />
      <ProductCard title={"TV Samsung 42\""} price={6000} />
      <ProductCard title={"TV Samsung 46\""} price={7000} /> */}

      <MessageContainer />
    </div>
  )
}



function CustomComponent() {
  return (
    <h1>Soy un Componente</h1>
  )
}

export default App