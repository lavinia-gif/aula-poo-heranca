import Pessoa from "./Pessoa.js";
declare class Professor extends Pessoa {
    private _nuIdProfessor;
    constructor(nome: string, cpf: number, email: string, _nuIdProfesso: number);
    getNumIdProfessor(): number;
    setIdNumProfessor(_numIdProfessor: number): void;
    darAula(): void;
}
export default Professor;
//# sourceMappingURL=Professor.d.ts.map