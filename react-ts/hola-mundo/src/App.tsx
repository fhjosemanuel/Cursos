import './App.css'

const name = 'Manuel Flores';
const element = <h1>Hello, {name}</h1>;

function App() {

  return (
    <>
      <div className="jsx-ejercicio">
        {name}
        {element}
      </div>
    </>
  )
}

export default App
