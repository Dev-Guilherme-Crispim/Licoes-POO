class ContaBancaria {
  constructor(titular, saldo = 0) {
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(valor) {
    if (valor <= 0) {
      console.log("Valor de depósito inválido.");
      return;
    }
    this.saldo += valor;
    console.log(`Depósito de R$ ${valor.toFixed(2)} realizado. Saldo: R$ ${this.saldo.toFixed(2)}`);
  }

  sacar(valor) {
    if (valor <= 0) {
      console.log("Valor de saque inválido.");
    } else if (valor > this.saldo) {
      console.log("Saldo insuficiente!");
    } else {
      this.saldo -= valor;
      console.log(`Saque de R$ ${valor.toFixed(2)} realizado. Saldo: R$ ${this.saldo.toFixed(2)}`);
    }
  }

  verSaldo() {
    console.log(`Titular: ${this.titular} | Saldo: R$ ${this.saldo.toFixed(2)}`);
  }
}

const conta = new ContaBancaria("Carol", 5000);
conta.verSaldo();
conta.depositar(400);
conta.sacar(600);
conta.sacar(2500);
conta.verSaldo();