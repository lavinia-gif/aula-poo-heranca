import Pessoa from "./Pessoa.js";

class Professor extends Pessoa {

    private _nuIdProfessor: number;

    constructor(
        nome: string
        , cpf: number
        , email: string
        , _nuIdProfesso: number
    ) {
        super(nome, cpf, email),
            this._nuIdProfessor = _nuIdProfesso;

    }
    public getNumIdProfessor(): number {
        return this._nuIdProfessor;
    }
    public setIdNumProfessor(_numIdProfessor: number): void {
        this._nuIdProfessor = _numIdProfessor;
    }
    public darAula(): void {
        console.log(`${this.getNome()} está ensinando.`);
    }
}
export default Professor;