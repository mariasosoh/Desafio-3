import { useNavigate } from 'react-router-dom'
import './MenuLateral.css'
import CartaoIndicador from './CartaoIndicador'

function MenuLteral() {
    const navegar = useNavigate()

    function sair() {
      navegar('/')
    }

    return (
        <aside className="menu-lateral">
            <h2> Menu </h2>
            <ul>
              <li>
                <a href="#">Dashboard</a>
              </li>
              <li>
                <a href="#">Pacientes</a>
              </li>
              <li>
                <a href="#">Medicos</a>
              </li>
            </ul>

              <br></br>
              <button onClick={sair}> Sair </button>
          
        </aside>
    )
}

export default MenuLteral