class Pessoa {

    private nome: string;
    private cpf: number;
    private email: string;
 
     constructor(
     _nome: string,
     _cpf: number,
     _email: string
     ){
        this.nome =_nome;
        this.cpf =_cpf;
        this.email =_email;
    }
    getNome(): string {
        return this.nome;

    }
    getCpf(): number {
        return this.cpf;
    }
    getEmail(): string {
        return this.email;
    }
    setNome(nome: string): void {
        this.nome = nome;
    }
    setCpf(cpf: number): void {
        this.cpf = cpf;
    }
    setEmail(email: string): void {
        this.email = email;
    }
    public apresentar(): void {
        console.log(`Olá,meu nome é ${this.nome} `);
}

}
export default Pessoa;