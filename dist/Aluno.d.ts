import Pessoa from "./Pessoa.js";
declare class Aluno extends Pessoa {
    private _matricula;
    constructor(_nome: string, _cpf: number, _email: string, _matricula: number);
    getmatricula(): number;
    setmatricula(matricula: number): void;
    estudar(): void;
}
export default Aluno;
//# sourceMappingURL=Aluno.d.ts.map