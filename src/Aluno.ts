import Pessoa from "./Pessoa.js";

class Aluno extends Pessoa {
    private _matricula: number;
   


        constructor(
            _nome:string,
             _cpf:number,
             _email:string,
             _matricula:number

        ) {

            super(_nome, _cpf, _email),
            this._matricula = _matricula;    
        }
         public getmatricula(): number {
            return this._matricula;
        }
     
        
         public setmatricula(matricula: number):void {
            this._matricula = matricula;
        }
        public estudar(): void {
            console.log(`${this. getNome()} está estudando.`);
        }
    }
    


export default Aluno;