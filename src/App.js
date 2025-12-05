import './app.css';
import {db} from './firebaseConnection';
import { collection, addDoc } from 'firebase/firestore'
import {useState} from 'react'

 function App() {

  const [titulo, setTitulo] = useState('')
  const [autor, setAutor] = useState('')


  async function handleAdd() {
    await addDoc(collection(db,"posts") , {
      titulo: titulo,
      autor: autor,
    })

    .then( () => {
      //caso dê tudo certo ira executar o codigo a baixo...
      alert(`Você adicionou um post !`)
      setAutor('')
      setTitulo('')
    } )

    .catch( (error) => {
      // caso dê qlqr tipo de erro vai cair neste codigo.
      alert(`A adição do seu post falhou ! ${error}`)
    } )

  }

  return (
    <div className="App">
      <h1>Hello, World!</h1>

      <div>
        <label>Titulo:</label>
        <input onChange={(e) => setTitulo(e.target.value)} value={titulo} placeholder="Titulo do post" type="text" />

        <label>Autor:</label>
        <input onChange={ (e) => setAutor(e.target.value) } value={autor} placeholder="Autor do post" type="text" />

        <button onClick={handleAdd}>Enviar</button>
      </div>
    </div>
  );
}

export default App;
