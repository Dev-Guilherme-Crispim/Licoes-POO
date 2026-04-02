
class Veiculo {
  constructor(marca, ano) {
    this.marca = marca;
    this.ano = ano;
  }

  info() {
    console.log(`Marca: ${this.marca} | Ano: ${this.ano}`);
  }
}

class Carro extends Veiculo {
  constructor(marca, ano, portas) {
    super(marca, ano);
    this.portas = portas;
  }

  info() {
    super.info();
    console.log(`Tipo: Carro | Portas: ${this.portas}`);
  }
}

class Moto extends Veiculo {
  constructor(marca, ano, cilindradas) {
    super(marca, ano);
    this.cilindradas = cilindradas;
  }

  info() {
    super.info();
    console.log(`Tipo: Moto | Cilindradas: ${this.cilindradas}cc`);
  }
}

const meuCarro = new Carro("Toyota Supra mk4", 1994, 2);
const minhaMoto = new Moto("Yamaha MT-09", 2023, 847);

meuCarro.info();
console.log("---");
minhaMoto.info();
