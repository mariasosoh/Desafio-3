import LinhaPaciente from "./LinhaPacientes"

function TabelaPacientes() {
    const pacientes = [
        {id: 1, nome: "João", idade: 35, sexo: "Masculino", consultas: 8 },
        {id: 2, nome: "Maria", idade: 28, sexo: "Feminino", consultas: 2 },
        {id: 3, nome: "Carlos", idade: 42, sexo: "Masculino", consultas: 3 },
        {id: 4, nome: "Ana", idade: 31, sexo: "Feminino", consultas: 5 },
    ]

    return (
        <table>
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
          <LinhaPaciente key={paciente.id} paciente={paciente}/>
            ))}  
        </tbody>
      </table>  
    )
}

<footer> Desenvolvido por Maria Sophia </footer>

export default TabelaPacientes