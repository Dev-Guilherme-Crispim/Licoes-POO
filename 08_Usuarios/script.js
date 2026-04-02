class Usuario {
  #senha;

  constructor(nome, senha) {
    this.nome = nome;
    this.#senha = senha;
  }

  verificarSenha(senhaDigitada) {
    if (senhaDigitada === this.#senha) {
      console.log("Acesso permitido!");
    } else {
      console.log("Senha incorreta. Acesso negado.");
    }
  }
}

const usuario = new Usuario("GLM_777", "senha5679");
usuario.verificarSenha("senha5679");
usuario.verificarSenha("errada");