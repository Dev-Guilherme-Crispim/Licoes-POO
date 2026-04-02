class Livro {
  constructor(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
  }
}

const livros = [
  new Livro("Diario de um Banana", "Jeff Kinney"),
  new Livro("Harry Potter", "J.K. Rowling"),
  new Livro("Assassin`s creed", "Oliver Bowder"),
];

for (const livro of livros) {
  console.log(`Livro: ${livro.titulo} - Autor: ${livro.autor}`);
}