// EXERCÍCIO 1: HERANÇA E SOBRESCRITA SIMPLES
export {};

console.log("--- EXERCÍCIO 1: Veículo (Sobrescrita Simples) ---");

class Veiculo {
    mover(): void {
        console.log("O veículo está se movendo.");
    }
}

class Carro extends Veiculo {
    mover(): void {
        console.log("O carro está dirigindo.");
    }
}

class Bicicleta extends Veiculo {
    mover(): void {
        console.log("A bicicleta está pedalando.");
    }
}

const meuCarro = new Carro();
const minhaBicicleta = new Bicicleta();

meuCarro.mover();      
minhaBicicleta.mover(); 

// EXERCÍCIO 2: CLASSES E MÉTODOS ABSTRATOS
console.log("\n--- EXERCÍCIO 2: Figura Geométrica (Classe Abstrata) ---");

abstract class FiguraGeometrica {
    abstract calcularArea(): number;

    exibirNome(): void {
        console.log(`Esta é uma ${(this.constructor as any).name}`);
    }
}

class Circulo extends FiguraGeometrica {
    private raio: number;
    constructor(raio: number) {
        super();
        this.raio = raio;
    }
    calcularArea(): number {
        return Math.PI * this.raio ** 2;
    }
}

class Quadrado extends FiguraGeometrica {
    private lado: number;
    constructor(lado: number) {
        super();
        this.lado = lado;
    }
    calcularArea(): number {
        return this.lado * this.lado;
    }
}

class Triangulo extends FiguraGeometrica {
    private base: number;
    private altura: number;
    constructor(base: number, altura: number) {
        super();
        this.base = base;
        this.altura = altura;
    }
    calcularArea(): number {
        return (this.base * this.altura) / 2;
    }
}

function imprimirAreas(figuras: FiguraGeometrica[]): void {
    console.log("Calculando áreas de figuras heterogêneas:");
    figuras.forEach(figura => {
        const nome = (figura.constructor as any).name;
        const area = figura.calcularArea().toFixed(2);
        console.log(`- ${nome}: Área = ${area}`);
    });
}

const meuCirculo = new Circulo(5);
const meuQuadrado = new Quadrado(4);
const meuTriangulo = new Triangulo(6, 8);

const formas: FiguraGeometrica[] = [meuCirculo, meuQuadrado, meuTriangulo];
imprimirAreas(formas);

// EXERCÍCIO 3: POLIMORFISMO COM PROCESSAMENTO DE MÉTODOS
console.log("\n--- EXERCÍCIO 3: Pagamento (Polimorfismo de Processamento) ---");

class Pagamento {
    processar(): void {
        console.log("Iniciando processamento de pagamento genérico...");
    }
}

class PagamentoCartao extends Pagamento {
    private numeroCartao: string;
    constructor(numeroCartao: string) {
        super();
        this.numeroCartao = numeroCartao;
    }
    
    processar(): void {
        if (this.numeroCartao.length < 13 || this.numeroCartao.length > 19) {
            console.log("ERRO: Número de cartão inválido.");
            return;
        }
        console.log(`Processando pagamento com Cartão (${this.numeroCartao.substring(0, 4)}XXXXX...).`);
        console.log("Transação autorizada.");
    }
}

class PagamentoBoleto extends Pagamento {
    processar(): void {
        const codigoBoleto = "34191.75126 10000.000000 00000.000000 9 99990000000000";
        console.log("Processando pagamento via Boleto.");
        console.log(`Boleto gerado com sucesso! Código: ${codigoBoleto}`);
    }
}

function pagar(formaPagamento: Pagamento): void {
    // CORRIGIDO: Asserção de tipo para resolver TS2339
    console.log(`\nChamando processar() para ${(formaPagamento.constructor as any).name}:`);
    formaPagamento.processar();
}

const cartaoValido = new PagamentoCartao("4000123456789012");
const boleto = new PagamentoBoleto();

pagar(cartaoValido);
pagar(boleto);


// EXERCÍCIO 4: ENCAPSULAMENTO E POLIMORFISMO EM MÉTODOS COMUNS
console.log("\n--- EXERCÍCIO 4: Animal (Encapsulamento e Polimorfismo de Comportamento) ---");

class Animal {
    private energia: number;
    nome: string;

    constructor(nome: string, energiaInicial: number = 50) {
        this.nome = nome;
        this.energia = energiaInicial;
    }

    comer(quantidade: number): void {
        this.energia += quantidade;
        console.log(`[${this.nome}] se alimenta e ganha ${quantidade} de energia.`);
    }

    statusEnergia(): void {
        console.log(`[${this.nome}] - Nível de Energia: ${this.energia}🔋`);
    }

    protected setEnergia(valor: number): void {
        this.energia = valor;
    }
    
    protected getEnergia(): number {
        return this.energia;
    }
}

class Leao extends Animal {
    constructor(nome: string) {
        super(nome, 80); 
    }
    
    comer(quantidade: number): void {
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
    constructor(nome: string) {
        super(nome, 10); 
    }
    
    comer(quantidade: number): void {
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

abstract class Funcionario {
    private _nome: string;
    private _salario: number;

    constructor(nome: string, salario: number) {
        this._nome = nome;
        this._salario = salario;
    }

    abstract calcularBonus(): number;

    public get nome(): string {
        return this._nome;
    }

    public get salarioBase(): number {
        return this._salario;
    }
}

class Gerente extends Funcionario {
    constructor(nome: string, salario: number) {
        super(nome, salario);
    }
    
    calcularBonus(): number {
        return this.salarioBase * 0.10;
    }
}

class Operario extends Funcionario {
    constructor(nome: string, salario: number) {
        super(nome, salario);
    }
    
    calcularBonus(): number {
        return this.salarioBase * 0.05;
    }
}


function calcularSalarioComBonus(funcionarios: Funcionario[]): void {
    console.log("Cálculo de Salário Final (com Bônus Polimórfico):");
    funcionarios.forEach(func => {
        const bonus = func.calcularBonus(); 
        const salarioFinal = func.salarioBase + bonus;
        
        console.log(`- ${func.nome} (${(func.constructor as any).name}):`);
        console.log(`  Salário Base: R$${func.salarioBase.toFixed(2)}`);
        console.log(`  Bônus (${(bonus / func.salarioBase * 100).toFixed(0)}%): R$${bonus.toFixed(2)}`);
        console.log(`  Salário Final: R$${salarioFinal.toFixed(2)}`);
    });
}

const gerente = new Gerente("Ana Gerente", 8000.00);
const operario = new Operario("Beto Operário", 3000.00);

const equipe: Funcionario[] = [gerente, operario];
calcularSalarioComBonus(equipe);