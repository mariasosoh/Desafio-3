import './Medicos.css'
import PaginaLayout from './PaginaLayout'

function Medicos() {
    const medicos = [
        {id: 1, nome: 'Dr. João Silva', idade: 45, especialidade: 'Cardiologia' },
        {id: 2, nome: 'Dra. Maria Souza', idade: 38, especialidade: 'Pediatria' },
        {id: 3, nome: 'Dr. Carlos Oliveira', idade: 52, especialidade: 'Ortopedia' },
        {id: 4, nome: 'Dra. Ana Santos', idade: 31, especialidade: 'Dermatologia' },
    ]

    return (
        <div className="pagina-medicos">
            <div className="cabecalho-medicos">
                <h1> Médicos Cadastrados </h1>
                <button className="botao-novo-medico"> Cadastrar Novo Médico </button>
        </div>

            <PaginaLayout/>

            <table className="tabela-medicos">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Idade</th>
                        <th>Especialidade</th>
                    </tr>
                </thead>
                <tbody>
                    {medicos.map((medico) => (
                        <tr key={medico.id}>
                            <td>{medico.nome}</td>
                            <td>{medico.idade}</td>
                            <td>{medico.especialidade}</td>
                        <td>
                    <button className="botao-editar"> Editar </button>
                    <button className="botao-excluir"> Excluir </button>
                    </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

<footer> Desenvolvido por Maria Sophia </footer>

export default Medicos