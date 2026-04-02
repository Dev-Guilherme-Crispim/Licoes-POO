class Aluno {
  constructor(nome, nota1, nota2) {
    this.nome = nome;
    this.nota1 = nota1;
    this.nota2 = nota2;
  }

  calcularMedia() {
    const media = (this.nota1 + this.nota2) / 2;
    const situacao = media >= 7 ? "Aprovado" : "Reprovado";
    console.log(`Aluno: ${this.nome} | Média: ${media.toFixed(1)} | ${situacao}`);
  }
}

const aluno1 = new Aluno("Gustavo", 4, 5);
const aluno2 = new Aluno("Beatriz", 9, 10);

aluno1.calcularMedia();
aluno2.calcularMedia();