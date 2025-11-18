// Exercício 1: Classe ContaBancaria
class ContaBancaria {
    titular: string;
    saldo: number;

    constructor(titular: string, saldo: number = 0) {
        this.titular = titular;
        this.saldo = saldo;
        console.log(`\nConta de ${this.titular} criada com sucesso. Saldo inicial: R$${this.saldo.toFixed(2)}`);
    }

    depositar(valor: number): number {
        if (valor > 0) {
            this.saldo += valor;
            console.log(`Depósito de R$${valor.toFixed(2)} realizado. Novo saldo: R$${this.saldo.toFixed(2)}`);
        } else {
            console.log("Erro: O valor do depósito deve ser positivo.");
        }
        return this.saldo;
    }

    sacar(valor: number): number {
        if (valor > 0 && this.saldo >= valor) {
            this.saldo -= valor;
            console.log(`Saque de R$${valor.toFixed(2)} realizado. Novo saldo: R$${this.saldo.toFixed(2)}`);
        } else if (valor <= 0) {
            console.log("Erro: O valor do saque deve ser positivo.");
        } else {
            console.log(`Erro: Saldo insuficiente. Saldo atual: R$${this.saldo.toFixed(2)}`);
        }
        return this.saldo;
    }
}

// Exercício 2: Classe Livro
class Livro {
    titulo: string;
    autor: string;
    paginas: number;
    lido: boolean;

    constructor(titulo: string, autor: string, paginas: number, lido: boolean = false) {
        this.titulo = titulo;
        this.autor = autor;
        this.paginas = paginas;
        this.lido = lido;
    }

    marcarComoLido(): void {
        this.lido = true;
        console.log(`\nO livro "${this.titulo}" foi marcado como lido.`);
    }

    exibirStatus(): void {
        const status = this.lido ? "Lido" : "Não Lido";
        console.log(`Livro: "${this.titulo}" | Autor: ${this.autor} | Páginas: ${this.paginas} | Status: ${status}`);
    }
}

// Exercício 3: Classe Produto
class Produto {
    nome: string;
    preco: number;
    quantidade: number;

    constructor(nome: string, preco: number, quantidade: number) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }

    calcularValorTotalEstoque(): number {
        return this.preco * this.quantidade;
    }

    exibirEstoqueTotal(): void {
        const total = this.calcularValorTotalEstoque();
        console.log(`\nValor total do estoque de ${this.nome}: R$${total.toFixed(2)}`);
    }
}

// Exercício 4: Classe Temperatura
class Temperatura {
    valorCelsius: number;
    constructor(valorCelsius: number) {
        this.valorCelsius = valorCelsius;
    }

    paraFahrenheit(): number {
        return (this.valorCelsius * 9 / 5) + 32;
    }

    paraKelvin(): number {
        return this.valorCelsius + 273.15;
    }

    exibirConversoes(): void {
        console.log(`\nTemperatura Base (Celsius): ${this.valorCelsius.toFixed(2)} °C`);
        console.log(`Convertido para Fahrenheit: ${this.paraFahrenheit().toFixed(2)} °F`);
        console.log(`Convertido para Kelvin: ${this.paraKelvin().toFixed(2)} K`);
    }
}

// Exercício 5: Classe Agenda
class Agenda {
    compromissos: string[];

   
    constructor() {
        this.compromissos = [];
    }

    /**
     // Adiciona um novo compromisso à agenda.
     * @param compromisso A descrição do compromisso.
     */
    adicionarCompromisso(compromisso: string): void {
        this.compromissos.push(compromisso);
        console.log(`\nCompromisso adicionado: "${compromisso}"`);
    }

     // Lista todos os compromissos agendados.
    listarCompromissos(): void {
        console.log("\n--- Agenda de Compromissos ---");
        if (this.compromissos.length === 0) {
            console.log("Nenhum compromisso agendado.");
            return;
        }

        this.compromissos.forEach((comp, index) => {
            console.log(`${index + 1}. ${comp}`);
        });
        console.log("-------------------------------");
    }
}


// Exemplos de Uso e Teste

console.log("=======================================");
console.log("  TESTE DAS CLASSES TypeScript");
console.log("=======================================");

// Teste Exercício 1: Conta Bancária
const minhaConta = new ContaBancaria("João Silva", 1000.50);
minhaConta.depositar(500);
minhaConta.sacar(200);
minhaConta.sacar(2000); // Tentativa de saque maior que o saldo

// Teste Exercício 2: Livro
const livro1 = new Livro("O Senhor dos Anéis", "J.R.R. Tolkien", 1200);
livro1.exibirStatus();
livro1.marcarComoLido();
livro1.exibirStatus();

// Teste Exercício 3: Produto
const produtoA = new Produto("Teclado Mecânico", 350.00, 5);
produtoA.exibirEstoqueTotal();

const produtoB = new Produto("Mousepad Gamer", 50.00, 20);
produtoB.exibirEstoqueTotal();

// Teste Exercício 4: Temperatura
const tempHoje = new Temperatura(25); 
tempHoje.exibirConversoes();

const tempFervura = new Temperatura(100);
tempFervura.exibirConversoes();

// Teste Exercício 5: Agenda
const agendaSemanal = new Agenda();
agendaSemanal.adicionarCompromisso("Reunião de equipe às 14h");
agendaSemanal.adicionarCompromisso("Consulta médica");
agendaSemanal.listarCompromissos();
agendaSemanal.adicionarCompromisso("Fazer exercícios");
agendaSemanal.listarCompromissos();