class Pessoas {
    constructor(Nome, Idade) {
        this.Nome = Nome;
        this.Idade = Idade;
    }

    apresentação() {
        console.log(`Salve, na paz? meu nome é ${this.Nome} e tenho ${this.Idade} anos.`);
    }
}

const pessoa1 = new Pessoas("Yan", 20);
const pessoa2 = new Pessoas("Levy", 15);

pessoa1.apresentação();
pessoa2.apresentação();
