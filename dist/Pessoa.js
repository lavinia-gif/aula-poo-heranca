class Pessoa {
    nome;
    cpf;
    email;
    constructor(_nome, _cpf, _email) {
        this.nome = _nome;
        this.cpf = _cpf;
        this.email = _email;
    }
    getNome() {
        return this.nome;
    }
    getCpf() {
        return this.cpf;
    }
    getEmail() {
        return this.email;
    }
    setNome(nome) {
        this.nome = nome;
    }
    setCpf(cpf) {
        this.cpf = cpf;
    }
    setEmail(email) {
        this.email = email;
    }
    apresentar() {
        console.log(`Olá,meu nome é ${this.nome} `);
    }
}
export default Pessoa;
//# sourceMappingURL=Pessoa.js.map