import Aluno from "./Aluno.js";
import Professor from "./Professor.js";
//instanciando o professor
let prof = new Professor("Victória Oliveira da Silva", 98765432113, "Victoria_Oliviera@outbook.com", 12345);
let a1 = new Aluno("Alessandra Silva Bernades", 54321567893, "Alessandra@diclace.com.br", 2023001);
let a2 = new Aluno("Ana Luiza silva", 43215679807, "AnaLu@email.com.br", 2023002);
prof.apresentar();
prof.darAula();
a1.apresentar();
a1.estudar();
a2.apresentar();
a2.estudar();
//# sourceMappingURL=main.js.map