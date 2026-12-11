import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CampoTexto from '../Components/CampoTexto'
import Botao from '../Components/Botao'
import './Login.css'

function Login() {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    const navegar = useNavigate()

    function entrar(evento) {
        evento.preventDefault()
        if (email === 'admin@clinica.com' && senha === 'admin123') {
            navegar('/dashboard')
        } else {
            alert('Email ou senha incorretos. Tente novamente.')
        }
    }

    return (
        <div className="pagina-login">
            <form className="formulario-login" onSubmit={entrar}>
                <h1> Sistema de Controle de Pessoas</h1>

                <h2> Faça login para continuar </h2>

                <CampoTexto 
                    label="Email" 
                    tipo="email" 
                    valor={email}
                    onChange={evento => setEmail(evento.target.value)}
                />
                <CampoTexto 
                    label="Senha" 
                    tipo="password" 
                    valor={senha}
                    onChange={evento => setSenha(evento.target.value)}
                />
                <Botao type="submit"> Entrar</Botao>
            </form>
        </div>

       
    )
}

 <footer> Desenvolvido por Maria Sophia</footer>

export default Login