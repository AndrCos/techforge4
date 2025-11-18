"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("--- EXERCÍCIO 1: Veículo (Sobrescrita Simples) ---");
class Veiculo {
    mover() {
        console.log("O veículo está se movendo.");
    }
}
class Carro extends Veiculo {
    mover() {
        console.log("O carro está dirigindo.");
    }
}
class Bicicleta extends Veiculo {
    mover() {
        console.log("A bicicleta está pedalando.");
    }
}
const meuCarro = new Carro();
const minhaBicicleta = new Bicicleta();
meuCarro.mover();
minhaBicicleta.mover();
// EXERCÍCIO 2: CLASSES E MÉTODOS ABSTRATOS
console.log("\n--- EXERCÍCIO 2: Figura Geométrica (Classe Abstrata) ---");
class FiguraGeometrica {
    exibirNome() {
        console.log(`Esta é uma ${this.constructor.name}`);
    }
}
class Circulo extends FiguraGeometrica {
    constructor(raio) {
        super();
        this.raio = raio;
    }
    calcularArea() {
        return Math.PI * this.raio ** 2;
    }
}
class Quadrado extends FiguraGeometrica {
    constructor(lado) {
        super();
        this.lado = lado;
    }
    calcularArea() {
        return this.lado * this.lado;
    }
}
class Triangulo extends FiguraGeometrica {
    constructor(base, altura) {
        super();
        this.base = base;
        this.altura = altura;
    }
    calcularArea() {
        return (this.base * this.altura) / 2;
    }
}
function imprimirAreas(figuras) {
    console.log("Calculando áreas de figuras heterogêneas:");
    figuras.forEach(figura => {
        const nome = figura.constructor.name;
        const area = figura.calcularArea().toFixed(2);
        console.log(`- ${nome}: Área = ${area}`);
    });
}
const meuCirculo = new Circulo(5);
const meuQuadrado = new Quadrado(4);
const meuTriangulo = new Triangulo(6, 8);
const formas = [meuCirculo, meuQuadrado, meuTriangulo];
imprimirAreas(formas);
// EXERCÍCIO 3: POLIMORFISMO COM PROCESSAMENTO DE MÉTODOS
console.log("\n--- EXERCÍCIO 3: Pagamento (Polimorfismo de Processamento) ---");
class Pagamento {
    processar() {
        console.log("Iniciando processamento de pagamento genérico...");
    }
}
class PagamentoCartao extends Pagamento {
    constructor(numeroCartao) {
        super();
        this.numeroCartao = numeroCartao;
    }
    processar() {
        if (this.numeroCartao.length < 13 || this.numeroCartao.length > 19) {
            console.log("ERRO: Número de cartão inválido.");
            return;
        }
        console.log(`Processando pagamento com Cartão (${this.numeroCartao.substring(0, 4)}XXXXX...).`);
        console.log("Transação autorizada.");
    }
}
class PagamentoBoleto extends Pagamento {
    processar() {
        const codigoBoleto = "34191.75126 10000.000000 00000.000000 9 99990000000000";
        console.log("Processando pagamento via Boleto.");
        console.log(`Boleto gerado com sucesso! Código: ${codigoBoleto}`);
    }
}
function pagar(formaPagamento) {
    // CORRIGIDO: Asserção de tipo para resolver TS2339
    console.log(`\nChamando processar() para ${formaPagamento.constructor.name}:`);
    formaPagamento.processar();
}
const cartaoValido = new PagamentoCartao("4000123456789012");
const boleto = new PagamentoBoleto();
pagar(cartaoValido);
pagar(boleto);
// EXERCÍCIO 4: ENCAPSULAMENTO E POLIMORFISMO EM MÉTODOS COMUNS
console.log("\n--- EXERCÍCIO 4: Animal (Encapsulamento e Polimorfismo de Comportamento) ---");
class Animal {
    constructor(nome, energiaInicial = 50) {
        this.nome = nome;
        this.energia = energiaInicial;
    }
    comer(quantidade) {
        this.energia += quantidade;
        console.log(`[${this.nome}] se alimenta e ganha ${quantidade} de energia.`);
    }
    statusEnergia() {
        console.log(`[${this.nome}] - Nível de Energia: ${this.energia}🔋`);
    }
    setEnergia(valor) {
        this.energia = valor;
    }
    getEnergia() {
        return this.energia;
    }
}
class Leao extends Animal {
    constructor(nome) {
        super(nome, 80);
    }
    comer(quantidade) {
        let energiaAtual = this.getEnergia();
        if (energiaAtual < 20) {
            console.log(`[${this.nome}] está muito fraco para caçar.`);
            return;
        }
        this.setEnergia(energiaAtual - 15);
        console.log(`[${this.nome}] Caçando... (Energia -15)`);
        this.setEnergia(this.getEnergia() + quantidade + 10);
        console.log(`[${this.nome}] Caçada bem-sucedida! Ganha ${quantidade + 10} de energia.`);
    }
}
class Passaro extends Animal {
    constructor(nome) {
        super(nome, 10);
    }
    comer(quantidade) {
        console.log(`[${this.nome}] Bicando sementes...`);
        super.comer(quantidade);
    }
}
const simba = new Leao("Simba");
const piuPiu = new Passaro("Piu Piu");
simba.statusEnergia();
piuPiu.statusEnergia();
simba.comer(40);
piuPiu.comer(5);
simba.statusEnergia();
piuPiu.statusEnergia();
// EXERCÍCIO 5: CLASSE ABSTRATA COM ENCAPSULAMENTO E CÁLCULO POLIMÓRFICO
console.log("\n--- EXERCÍCIO 5: Funcionário (Classe Abstrata com Encapsulamento) ---");
class Funcionario {
    constructor(nome, salario) {
        this._nome = nome;
        this._salario = salario;
    }
    get nome() {
        return this._nome;
    }
    get salarioBase() {
        return this._salario;
    }
}
class Gerente extends Funcionario {
    constructor(nome, salario) {
        super(nome, salario);
    }
    calcularBonus() {
        return this.salarioBase * 0.10;
    }
}
class Operario extends Funcionario {
    constructor(nome, salario) {
        super(nome, salario);
    }
    calcularBonus() {
        return this.salarioBase * 0.05;
    }
}
function calcularSalarioComBonus(funcionarios) {
    console.log("Cálculo de Salário Final (com Bônus Polimórfico):");
    funcionarios.forEach(func => {
        const bonus = func.calcularBonus();
        const salarioFinal = func.salarioBase + bonus;
        console.log(`- ${func.nome} (${func.constructor.name}):`);
        console.log(`  Salário Base: R$${func.salarioBase.toFixed(2)}`);
        console.log(`  Bônus (${(bonus / func.salarioBase * 100).toFixed(0)}%): R$${bonus.toFixed(2)}`);
        console.log(`  Salário Final: R$${salarioFinal.toFixed(2)}`);
    });
}
const gerente = new Gerente("Ana Gerente", 8000.00);
const operario = new Operario("Beto Operário", 3000.00);
const equipe = [gerente, operario];
calcularSalarioComBonus(equipe);
