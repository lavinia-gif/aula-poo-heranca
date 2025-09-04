declare class Pessoa {
    private nome;
    private cpf;
    private email;
    constructor(_nome: string, _cpf: number, _email: string);
    getNome(): string;
    getCpf(): number;
    getEmail(): string;
    setNome(nome: string): void;
    setCpf(cpf: number): void;
    setEmail(email: string): void;
    apresentar(): void;
}
export default Pessoa;
//# sourceMappingURL=Pessoa.d.ts.map