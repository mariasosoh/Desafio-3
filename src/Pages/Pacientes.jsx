import './Pacientes.css'

function Pacientes() {
    const pacientes = [
        { id: 1, nome: 'João Silva', idade: 35, sexo: 'Masculino', consultas: 8 },
        { id: 2, nome: 'Maria Souza', idade: 28, sexo: 'Feminino', consultas: 2 },
        { id: 3, nome: 'Carlos Oliveira', idade: 42, sexo: 'Masculino', consultas: 3 },
        { id: 4, nome: 'Ana Santos', idade: 31, sexo: 'Feminino', consultas: 5 },
    ]

    return (
        <div className="pagina-pacientes">
            <div className="cabecalho-pacientes">
                <h1> Pacientes Cadastrados </h1>

                <PaginaLayout/>
            
            <button className="botao-novo-paciente"> Cadastrar Novo Paciente </button>
        </div>

        <table className="tabela-pacientes">
            <thead>
                <tr>
                    <th>Nome</th>
                    <th>Idade</th>
                    <th>Sexo</th>
                    <th>Consultas</th>
                </tr>
            </thead>
            <tbody>
                {pacientes.map((paciente) => (
                    <tr key={paciente.id}>
                        <td>{paciente.nome}</td>
                        <td>{paciente.idade}</td>
                        <td>{paciente.sexo}</td>
                        <td>{paciente.consultas}</td>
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
export default Pacientes