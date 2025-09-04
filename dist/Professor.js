import Pessoa from "./Pessoa.js";
class Professor extends Pessoa {
    _nuIdProfessor;
    constructor(nome, cpf, email, _nuIdProfesso) {
        super(nome, cpf, email),
            this._nuIdProfessor = _nuIdProfesso;
    }
    getNumIdProfessor() {
        return this._nuIdProfessor;
    }
    setIdNumProfessor(_numIdProfessor) {
        this._nuIdProfessor = _numIdProfessor;
    }
    darAula() {
        console.log(`${this.getNome()} está ensinando.`);
    }
}
export default Professor;
//# sourceMappingURL=Professor.js.map