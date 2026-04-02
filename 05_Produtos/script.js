class Produto {
  constructor(nome, preco, quantidade) {
    this.nome = nome;
    this.preco = preco;
    this.quantidade = quantidade;
  }

  calcularTotal() {
    return this.preco * this.quantidade;
  }
}

const produto1 = new Produto("QIX Golden", 450, 2);
console.log(`Produto: ${produto1.nome} | Total: R$ ${produto1.calcularTotal().toFixed(2)}`);