var ItemLoja = /** @class */ (function () {
    function ItemLoja(id, nome, preco) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
        console.log("\n[Ex. 1] Item \"".concat(this.nome, "\" (").concat(this.id, ") criado com sucesso."));
    }
    return ItemLoja;
}());
var p1 = new ItemLoja(101, "Monitor Gamer 27'", 1200.50);
var Texto = /** @class */ (function () {
    function Texto(titulo, conteudo) {
        this.titulo = titulo;
        this.conteudo = conteudo;
    }
    Texto.prototype.exibir = function () {
        return "T\u00EDtulo: ".concat(this.titulo, ", Conte\u00FAdo: ").concat(this.conteudo);
    };
    return Texto;
}());
var artigo = new Texto("Introdução ao TS", "TypeScript é um superset tipado de JavaScript.");
console.log("\n[Ex. 2] Texto Formatado: ".concat(artigo.exibir()));
var Loja = /** @class */ (function () {
    function Loja() {
        this.produtos = [];
        this.cadastrarProdutosIniciais();
    }
    Loja.prototype.cadastrarProdutosIniciais = function () {
        this.produtos.push({ codigo: 1, nome: "Headset Pro" });
        this.produtos.push({ codigo: 2, nome: "Mouse Óptico" });
        this.produtos.push({ codigo: 3, nome: "Webcam Full HD" });
    };
    Loja.prototype.buscarProdutoPorCodigo = function (codigo) {
        return this.produtos.find(function (produto) { return produto.codigo === codigo; });
    };
    return Loja;
}());
var minhaLoja = new Loja();
var produtoEncontrado = minhaLoja.buscarProdutoPorCodigo(2);
var produtoNaoEncontrado = minhaLoja.buscarProdutoPorCodigo(99);
console.log("\n[Ex. 3] Busca por C\u00F3digo (2): ".concat(produtoEncontrado ? produtoEncontrado.nome : "Não encontrado"));
console.log("[Ex. 3] Busca por C\u00F3digo (99): ".concat(produtoNaoEncontrado ? produtoNaoEncontrado.nome : "Não encontrado"));
var Biblioteca = /** @class */ (function () {
    function Biblioteca() {
        this.livros = [
            { titulo: "A Arte da Guerra", autor: "Sun Tzu", disponivel: true },
            { titulo: "Dom Casmurro", autor: "Machado de Assis", disponivel: false },
            { titulo: "O Monge e o Executivo", autor: "James C. Hunter", disponivel: true },
            { titulo: "1984", autor: "George Orwell", disponivel: true },
        ];
    }
    Biblioteca.prototype.buscarLivrosDisponiveis = function () {
        return this.livros.filter(function (livro) { return livro.disponivel === true; });
    };
    return Biblioteca;
}());
var bibliotecaSimples = new Biblioteca();
var disponiveis = bibliotecaSimples.buscarLivrosDisponiveis();
console.log("\n[Ex. 4] Livros Dispon\u00EDveis (Total: ".concat(disponiveis.length, "):"));
disponiveis.forEach(function (livro) { return console.log("- ".concat(livro.titulo, " (Autor: ").concat(livro.autor, ")")); });
var BibliotecaGestao = /** @class */ (function () {
    function BibliotecaGestao() {
        this.livros = [
            { titulo: "Neuromancer", autor: "William Gibson", genero: "Ficção Científica", disponivel: true },
            { titulo: "It: A Coisa", autor: "Stephen King", genero: "Terror", disponivel: false },
            { titulo: "O Iluminado", autor: "Stephen King", genero: "Terror", disponivel: true },
            { titulo: "Duna", autor: "Frank Herbert", genero: "Ficção Científica", disponivel: true },
            { titulo: "Memórias Póstumas de Brás Cubas", autor: "Machado de Assis", genero: "Romance", disponivel: true },
        ];
    }
    BibliotecaGestao.prototype.filtrarPorGenero = function (genero) {
        var generoLowerCase = genero.toLowerCase();
        return this.livros.filter(function (livro) { return livro.genero.toLowerCase() === generoLowerCase; });
    };
    BibliotecaGestao.prototype.buscarPorAutor = function (autor) {
        var autorLowerCase = autor.toLowerCase();
        return this.livros.filter(function (livro) { return livro.autor.toLowerCase().includes(autorLowerCase); });
    };
    BibliotecaGestao.prototype.obterLivrosDisponiveisOrdenados = function () {
        var disponiveis = this.livros.filter(function (livro) { return livro.disponivel; });
        return disponiveis.sort(function (a, b) { return a.titulo.localeCompare(b.titulo); });
    };
    return BibliotecaGestao;
}());
var bibliotecaGestao = new BibliotecaGestao();
console.log("\n[Ex. 5] Testes de Filtros e Ordenação:");
var terror = bibliotecaGestao.filtrarPorGenero("Terror");
console.log("- Livros de Terror: ".concat(terror.map(function (l) { return l.titulo; }).join(", ")));
var king = bibliotecaGestao.buscarPorAutor("Stephen King");
console.log("- Livros de Stephen King: ".concat(king.map(function (l) { return l.titulo; }).join(", ")));
var disponiveisOrdenados = bibliotecaGestao.obterLivrosDisponiveisOrdenados();
console.log("\n- Livros Disponíveis Ordenados (por Título):");
disponiveisOrdenados.forEach(function (l) { return console.log("  > ".concat(l.titulo, " (").concat(l.genero, ")")); });
