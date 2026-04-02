class Carro {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
    this.velocidade = 0;
  }

  acelerar() {
    this.velocidade += 10;
    console.log(`Acelerando... Velocidade atual: ${this.velocidade} km/h`);
  }

  frear() {
    this.velocidade = Math.max(0, this.velocidade - 5);
    console.log(`Freando... Velocidade atual: ${this.velocidade} km/h`);
  }

  mostrarVelocidade() {
    console.log(`Velocidade atual do ${this.marca} ${this.modelo}: ${this.velocidade} km/h`);
  }
}

const carro1 = new Carro("Audi", "A3");
carro1.acelerar();
carro1.acelerar();
carro1.frear();
carro1.mostrarVelocidade();