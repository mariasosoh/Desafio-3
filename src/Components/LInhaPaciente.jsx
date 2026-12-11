function LinhaPaciente({ nome, idade, sexo, consultas }) {
    return (
        <tr>
            <td>{nome}</td>
            <td>{idade}</td>
            <td>{sexo}</td>
            <td>{consultas}</td>
        </tr>
    );
}

export default LinhaPaciente