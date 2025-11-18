// Exercício 1: Classe ContaBancaria
var ContaBancaria = /** @class */ (function () {
    function ContaBancaria(titular, saldo) {
        if (saldo === void 0) { saldo = 0; }
        this.titular = titular;
        this.saldo = saldo;
        console.log("\nConta de ".concat(this.titular, " criada com sucesso. Saldo inicial: R$").concat(this.saldo.toFixed(2)));
    }
    ContaBancaria.prototype.depositar = function (valor) {
        if (valor > 0) {
            this.saldo += valor;
            console.log("Dep\u00F3sito de R$".concat(valor.toFixed(2), " realizado. Novo saldo: R$").concat(this.saldo.toFixed(2)));
        }
        else {
            console.log("Erro: O valor do depósito deve ser positivo.");
        }
        return this.saldo;
    };
    ContaBancaria.prototype.sacar = function (valor) {
        if (valor > 0 && this.saldo >= valor) {
            this.saldo -= valor;
            console.log("Saque de R$".concat(valor.toFixed(2), " realizado. Novo saldo: R$").concat(this.saldo.toFixed(2)));
        }
        else if (valor <= 0) {
            console.log("Erro: O valor do saque deve ser positivo.");
        }
        else {
            console.log("Erro: Saldo insuficiente. Saldo atual: R$".concat(this.saldo.toFixed(2)));
        }
        return this.saldo;
    };
    return ContaBancaria;
}());
// Exercício 2: Classe Livro
var Livro = /** @class */ (function () {
    function Livro(titulo, autor, paginas, lido) {
        if (lido === void 0) { lido = false; }
        this.titulo = titulo;
        this.autor = autor;
        this.paginas = paginas;
        this.lido = lido;
    }
    Livro.prototype.marcarComoLido = function () {
        this.lido = true;
        console.log("\nO livro \"".concat(this.titulo, "\" foi marcado como lido."));
    };
    Livro.prototype.exibirStatus = function () {
        var status = this.lido ? "Lido" : "Não Lido";
        console.log("Livro: \"".concat(this.titulo, "\" | Autor: ").concat(this.autor, " | P\u00E1ginas: ").concat(this.paginas, " | Status: ").concat(status));
    };
    return Livro;
}());
// Exercício 3: Classe Produto
var Produto = /** @class */ (function () {
    function Produto(nome, preco, quantidade) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }
    Produto.prototype.calcularValorTotalEstoque = function () {
        return this.preco * this.quantidade;
    };
    Produto.prototype.exibirEstoqueTotal = function () {
        var total = this.calcularValorTotalEstoque();
        console.log("\nValor total do estoque de ".concat(this.nome, ": R$").concat(total.toFixed(2)));
    };
    return Produto;
}());
// Exercício 4: Classe Temperatura
var Temperatura = /** @class */ (function () {
    function Temperatura(valorCelsius) {
        this.valorCelsius = valorCelsius;
    }
    Temperatura.prototype.paraFahrenheit = function () {
        return (this.valorCelsius * 9 / 5) + 32;
    };
    Temperatura.prototype.paraKelvin = function () {
        return this.valorCelsius + 273.15;
    };
    Temperatura.prototype.exibirConversoes = function () {
        console.log("\nTemperatura Base (Celsius): ".concat(this.valorCelsius.toFixed(2), " \u00B0C"));
        console.log("Convertido para Fahrenheit: ".concat(this.paraFahrenheit().toFixed(2), " \u00B0F"));
        console.log("Convertido para Kelvin: ".concat(this.paraKelvin().toFixed(2), " K"));
    };
    return Temperatura;
}());
// Exercício 5: Classe Agenda
var Agenda = /** @class */ (function () {
    function Agenda() {
        this.compromissos = [];
    }
    /**
     // Adiciona um novo compromisso à agenda.
     * @param compromisso A descrição do compromisso.
     */
    Agenda.prototype.adicionarCompromisso = function (compromisso) {
        this.compromissos.push(compromisso);
        console.log("\nCompromisso adicionado: \"".concat(compromisso, "\""));
    };
    // Lista todos os compromissos agendados.
    Agenda.prototype.listarCompromissos = function () {
        console.log("\n--- Agenda de Compromissos ---");
        if (this.compromissos.length === 0) {
            console.log("Nenhum compromisso agendado.");
            return;
        }
        this.compromissos.forEach(function (comp, index) {
            console.log("".concat(index + 1, ". ").concat(comp));
        });
        console.log("-------------------------------");
    };
    return Agenda;
}());
// Exemplos de Uso e Teste
console.log("=======================================");
console.log("  TESTE DAS CLASSES TypeScript");
console.log("=======================================");
// Teste Exercício 1: Conta Bancária
var minhaConta = new ContaBancaria("João Silva", 1000.50);
minhaConta.depositar(500);
minhaConta.sacar(200);
minhaConta.sacar(2000); // Tentativa de saque maior que o saldo
// Teste Exercício 2: Livro
var livro1 = new Livro("O Senhor dos Anéis", "J.R.R. Tolkien", 1200);
livro1.exibirStatus();
livro1.marcarComoLido();
livro1.exibirStatus();
// Teste Exercício 3: Produto
var produtoA = new Produto("Teclado Mecânico", 350.00, 5);
produtoA.exibirEstoqueTotal();
var produtoB = new Produto("Mousepad Gamer", 50.00, 20);
produtoB.exibirEstoqueTotal();
// Teste Exercício 4: Temperatura
var tempHoje = new Temperatura(25);
tempHoje.exibirConversoes();
var tempFervura = new Temperatura(100);
tempFervura.exibirConversoes();
// Teste Exercício 5: Agenda
var agendaSemanal = new Agenda();
agendaSemanal.adicionarCompromisso("Reunião de equipe às 14h");
agendaSemanal.adicionarCompromisso("Consulta médica");
agendaSemanal.listarCompromissos();
agendaSemanal.adicionarCompromisso("Fazer exercícios");
agendaSemanal.listarCompromissos();
