class Animal {
  constructor(nome) {
    this.nome = nome;
  }

  falar() {
    console.log(`${this.nome} faz algum som.`);
  }
}

class Cachorro extends Animal {
  falar() {
    console.log(`${this.nome} diz: Au Au!`);
  }
}

class Calopsita extends Animal {
  falar() {
    console.log(`${this.nome} diz: piu piu piu`);
  }
}

const cachorro = new Cachorro("Heros");
const calopsita = new Calopsita("Dragon");

cachorro.falar();
calopsita.falar();