function FormularioPaciente() {
    return (
        <form>
            <h2> Cadastro de Paciente </h2>

            <label>Nome</label>
            <imput type="text" placeholder="Digite o nome"/>

            <label>Idade</label>
            <imput type="number" id="idade" name="idade" min="0" max="120" required/>

            <label>Sexo</label>
            <imput type="checkbox" value="Feminino"/>
            <imput type="checkbox" value="Masculino"/>

            <label>Consultas</label>
            <imput type="number" id="consultas" name="consultas" min="0" max="120" required />

            <button type="button"> Salvar Paciente </button>
        </form>
    )

}

export default FormularioPaciente