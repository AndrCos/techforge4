var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// EXERCÍCIO 1: HERANÇA E SOBRESCRITA SIMPLES
console.log("--- EXERCÍCIO 1: Veículo (Sobrescrita Simples) ---");
var Veiculo = /** @class */ (function () {
    function Veiculo() {
    }
    Veiculo.prototype.mover = function () {
        console.log("O veículo está se movendo.");
    };
    return Veiculo;
}());
var Carro = /** @class */ (function (_super) {
    __extends(Carro, _super);
    function Carro() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Carro.prototype.mover = function () {
        console.log("O carro está dirigindo.");
    };
    return Carro;
}(Veiculo));
var Bicicleta = /** @class */ (function (_super) {
    __extends(Bicicleta, _super);
    function Bicicleta() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Bicicleta.prototype.mover = function () {
        console.log("A bicicleta está pedalando.");
    };
    return Bicicleta;
}(Veiculo));
var meuCarro = new Carro();
var minhaBicicleta = new Bicicleta();
meuCarro.mover();
minhaBicicleta.mover();
// EXERCÍCIO 2: CLASSES E MÉTODOS ABSTRATOS
console.log("\n--- EXERCÍCIO 2: Figura Geométrica (Classe Abstrata) ---");
var FiguraGeometrica = /** @class */ (function () {
    function FiguraGeometrica() {
    }
    FiguraGeometrica.prototype.exibirNome = function () {
        console.log("Esta \u00E9 uma ".concat(this.constructor.name));
    };
    return FiguraGeometrica;
}());
var Circulo = /** @class */ (function (_super) {
    __extends(Circulo, _super);
    function Circulo(raio) {
        var _this = _super.call(this) || this;
        _this.raio = raio;
        return _this;
    }
    Circulo.prototype.calcularArea = function () {
        return Math.PI * Math.pow(this.raio, 2);
    };
    return Circulo;
}(FiguraGeometrica));
var Quadrado = /** @class */ (function (_super) {
    __extends(Quadrado, _super);
    function Quadrado(lado) {
        var _this = _super.call(this) || this;
        _this.lado = lado;
        return _this;
    }
    Quadrado.prototype.calcularArea = function () {
        return this.lado * this.lado;
    };
    return Quadrado;
}(FiguraGeometrica));
var Triangulo = /** @class */ (function (_super) {
    __extends(Triangulo, _super);
    function Triangulo(base, altura) {
        var _this = _super.call(this) || this;
        _this.base = base;
        _this.altura = altura;
        return _this;
    }
    Triangulo.prototype.calcularArea = function () {
        return (this.base * this.altura) / 2;
    };
    return Triangulo;
}(FiguraGeometrica));
function imprimirAreas(figuras) {
    console.log("Calculando áreas de figuras heterogêneas:");
    figuras.forEach(function (figura) {
        var nome = figura.constructor.name;
        var area = figura.calcularArea().toFixed(2);
        console.log("- ".concat(nome, ": \u00C1rea = ").concat(area));
    });
}
var meuCirculo = new Circulo(5);
var meuQuadrado = new Quadrado(4);
var meuTriangulo = new Triangulo(6, 8);
var formas = [meuCirculo, meuQuadrado, meuTriangulo];
imprimirAreas(formas);
// EXERCÍCIO 3: POLIMORFISMO COM PROCESSAMENTO DE MÉTODOS
console.log("\n--- EXERCÍCIO 3: Pagamento (Polimorfismo de Processamento) ---");
var Pagamento = /** @class */ (function () {
    function Pagamento() {
    }
    Pagamento.prototype.processar = function () {
        console.log("Iniciando processamento de pagamento genérico...");
    };
    return Pagamento;
}());
var PagamentoCartao = /** @class */ (function (_super) {
    __extends(PagamentoCartao, _super);
    function PagamentoCartao(numeroCartao) {
        var _this = _super.call(this) || this;
        _this.numeroCartao = numeroCartao;
        return _this;
    }
    PagamentoCartao.prototype.processar = function () {
        if (this.numeroCartao.length < 13 || this.numeroCartao.length > 19) {
            console.log("ERRO: Número de cartão inválido.");
            return;
        }
        console.log("Processando pagamento com Cart\u00E3o (".concat(this.numeroCartao.substring(0, 4), "XXXXX...)."));
        console.log("Transação autorizada.");
    };
    return PagamentoCartao;
}(Pagamento));
var PagamentoBoleto = /** @class */ (function (_super) {
    __extends(PagamentoBoleto, _super);
    function PagamentoBoleto() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    PagamentoBoleto.prototype.processar = function () {
        var codigoBoleto = "34191.75126 10000.000000 00000.000000 9 99990000000000";
        console.log("Processando pagamento via Boleto.");
        console.log("Boleto gerado com sucesso! C\u00F3digo: ".concat(codigoBoleto));
    };
    return PagamentoBoleto;
}(Pagamento));
function pagar(formaPagamento) {
    console.log("\nChamando processar() para ".concat(formaPagamento.constructor.name, ":"));
    formaPagamento.processar();
}
var cartaoValido = new PagamentoCartao("4000123456789012");
var boleto = new PagamentoBoleto();
pagar(cartaoValido);
pagar(boleto);
// EXERCÍCIO 4: ENCAPSULAMENTO E POLIMORFISMO EM MÉTODOS COMUNS
console.log("\n--- EXERCÍCIO 4: Animal (Encapsulamento e Polimorfismo de Comportamento) ---");
var Animal = /** @class */ (function () {
    function Animal(nome, energiaInicial) {
        if (energiaInicial === void 0) { energiaInicial = 50; }
        this.nome = nome;
        this.energia = energiaInicial;
    }
    Animal.prototype.comer = function (quantidade) {
        this.energia += quantidade;
        console.log("[".concat(this.nome, "] se alimenta e ganha ").concat(quantidade, " de energia."));
    };
    Animal.prototype.statusEnergia = function () {
        console.log("[".concat(this.nome, "] - N\u00EDvel de Energia: ").concat(this.energia, "\uD83D\uDD0B"));
    };
    Animal.prototype.setEnergia = function (valor) {
        this.energia = valor;
    };
    Animal.prototype.getEnergia = function () {
        return this.energia;
    };
    return Animal;
}());
var Leao = /** @class */ (function (_super) {
    __extends(Leao, _super);
    function Leao(nome) {
        return _super.call(this, nome, 80) || this;
    }
    Leao.prototype.comer = function (quantidade) {
        var energiaAtual = this.getEnergia();
        if (energiaAtual < 20) {
            console.log("[".concat(this.nome, "] est\u00E1 muito fraco para ca\u00E7ar."));
            return;
        }
        this.setEnergia(energiaAtual - 15);
        console.log("[".concat(this.nome, "] Ca\u00E7ando... (Energia -15)"));
        this.setEnergia(this.getEnergia() + quantidade + 10);
        console.log("[".concat(this.nome, "] Ca\u00E7ada bem-sucedida! Ganha ").concat(quantidade + 10, " de energia."));
    };
    return Leao;
}(Animal));
var Passaro = /** @class */ (function (_super) {
    __extends(Passaro, _super);
    function Passaro(nome) {
        return _super.call(this, nome, 10) || this;
    }
    Passaro.prototype.comer = function (quantidade) {
        console.log("[".concat(this.nome, "] Bicando sementes..."));
        _super.prototype.comer.call(this, quantidade);
    };
    return Passaro;
}(Animal));
var simba = new Leao("Simba");
var piuPiu = new Passaro("Piu Piu");
simba.statusEnergia();
piuPiu.statusEnergia();
simba.comer(40);
piuPiu.comer(5);
simba.statusEnergia();
piuPiu.statusEnergia();
// EXERCÍCIO 5: CLASSE ABSTRATA COM ENCAPSULAMENTO E CÁLCULO POLIMÓRFICO
console.log("\n--- EXERCÍCIO 5: Funcionário (Classe Abstrata com Encapsulamento) ---");
var Funcionario = /** @class */ (function () {
    function Funcionario(nome, salario) {
        this._nome = nome;
        this._salario = salario;
    }
    Object.defineProperty(Funcionario.prototype, "nome", {
        get: function () {
            return this._nome;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Funcionario.prototype, "salarioBase", {
        get: function () {
            return this._salario;
        },
        enumerable: false,
        configurable: true
    });
    return Funcionario;
}());
var Gerente = /** @class */ (function (_super) {
    __extends(Gerente, _super);
    function Gerente(nome, salario) {
        return _super.call(this, nome, salario) || this;
    }
    Gerente.prototype.calcularBonus = function () {
        return this.salarioBase * 0.10;
    };
    return Gerente;
}(Funcionario));
var Operario = /** @class */ (function (_super) {
    __extends(Operario, _super);
    function Operario(nome, salario) {
        return _super.call(this, nome, salario) || this;
    }
    Operario.prototype.calcularBonus = function () {
        return this.salarioBase * 0.05;
    };
    return Operario;
}(Funcionario));
function calcularSalarioComBonus(funcionarios) {
    console.log("Cálculo de Salário Final (com Bônus Polimórfico):");
    funcionarios.forEach(function (func) {
        var bonus = func.calcularBonus(); // Polimorfismo: chama a versão correta (Gerente ou Operario)
        var salarioFinal = func.salarioBase + bonus;
        console.log("- ".concat(func.nome, " (").concat(func.constructor.name, "):"));
        console.log("  Sal\u00E1rio Base: R$".concat(func.salarioBase.toFixed(2)));
        console.log("  B\u00F4nus (".concat((bonus / func.salarioBase * 100).toFixed(0), "%): R$").concat(bonus.toFixed(2)));
        console.log("  Sal\u00E1rio Final: R$".concat(salarioFinal.toFixed(2)));
    });
}
var gerente = new Gerente("Ana Gerente", 8000.00);
var operario = new Operario("Beto Operário", 3000.00);
var equipe = [gerente, operario];
calcularSalarioComBonus(equipe);
