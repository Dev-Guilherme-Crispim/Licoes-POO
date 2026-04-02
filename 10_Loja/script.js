class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }
}

class Carrinho {
  constructor() {
    this.produtos = [];
  }

  adicionarProduto(produto) {
    this.produtos.push(produto);
    console.log(`Produto adicionado: ${produto.nome} - R$ ${produto.preco.toFixed(2)}`);
  }

  mostrarCarrinho() {
    console.log("\n🛒 Carrinho de Compras:");
    for (const p of this.produtos) {
      console.log(`  - ${p.nome}: R$ ${p.preco.toFixed(2)}`);
    }
  }

  calcularTotal() {
    const total = this.produtos.reduce((soma, p) => soma + p.preco, 0);
    console.log(`\n Total da compra: R$ ${total.toFixed(2)}`);
    return total;
  }
}

const camisa = new Produto("QIX Golde", 450);
const calca = new Produto("QIX Chorão", 350);

const carrinho = new Carrinho();
carrinho.adicionarProduto(camisa);
carrinho.adicionarProduto(calca);
carrinho.mostrarCarrinho();
carrinho.calcularTotal();