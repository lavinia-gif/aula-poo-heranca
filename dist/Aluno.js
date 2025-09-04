import Pessoa from "./Pessoa.js";
class Aluno extends Pessoa {
    _matricula;
    constructor(_nome, _cpf, _email, _matricula) {
        super(_nome, _cpf, _email),
            this._matricula = _matricula;
    }
    getmatricula() {
        return this._matricula;
    }
    setmatricula(matricula) {
        this._matricula = matricula;
    }
    estudar() {
        console.log(`${this.getNome()} está estudando.`);
    }
}
export default Aluno;
//# sourceMappingURL=Aluno.js.map