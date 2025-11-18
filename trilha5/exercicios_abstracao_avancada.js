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
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
// 1. Sistema de Tarefas e Projetos (Classes Abstratas e Array)
console.log("--- 1. Sistema de Tarefas e Projetos ---");
var TaskManager = /** @class */ (function () {
    function TaskManager() {
        this.tasks = [];
    }
    TaskManager.prototype.isDuplicate = function (task) {
        return this.tasks.map(function (t) { return t.toLowerCase(); }).includes(task.toLowerCase());
    };
    return TaskManager;
}());
var Project = /** @class */ (function (_super) {
    __extends(Project, _super);
    function Project(projectName) {
        var _this = _super.call(this) || this;
        _this.projectName = projectName;
        return _this;
    }
    Project.prototype.addTask = function (task) {
        var fullTask = "[".concat(this.projectName, "] - ").concat(task);
        if (this.isDuplicate(fullTask)) {
            console.log("Tarefa duplicada ignorada: ".concat(task));
            return;
        }
        this.tasks.push(fullTask);
        console.log("Tarefa adicionada ao projeto ".concat(this.projectName, ": ").concat(task));
    };
    Project.prototype.listTasks = function () {
        return this.tasks;
    };
    return Project;
}(TaskManager));
var DailyTasks = /** @class */ (function (_super) {
    __extends(DailyTasks, _super);
    function DailyTasks() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    DailyTasks.prototype.addTask = function (task) {
        var fullTask = "[Di\u00E1rio] - ".concat(task);
        if (this.isDuplicate(fullTask)) {
            console.log("Tarefa duplicada ignorada: ".concat(task));
            return;
        }
        this.tasks.push(fullTask);
        console.log("Tarefa di\u00E1ria adicionada: ".concat(task));
    };
    DailyTasks.prototype.listTasks = function () {
        return this.tasks;
    };
    return DailyTasks;
}(TaskManager));
var projetoAlpha = new Project("Alpha");
projetoAlpha.addTask("Configurar banco de dados");
projetoAlpha.addTask("Implementar API REST");
projetoAlpha.addTask("Configurar banco de dados");
var tarefasDiarias = new DailyTasks();
tarefasDiarias.addTask("Checar e-mails");
tarefasDiarias.addTask("Revisar código");
console.log("\nTarefas do Projeto Alpha:", projetoAlpha.listTasks());
console.log("Tarefas Diárias:", tarefasDiarias.listTasks());
// 2. Inventário de Itens (Classes Abstratas e Record<string, number>)
console.log("\n--- 2. Inventário de Itens ---");
var MAX_STORE_QUANTITY = 10;
var Inventory = /** @class */ (function () {
    function Inventory() {
        this.items = {};
    }
    Inventory.prototype.getInventory = function () {
        return __assign({}, this.items);
    };
    Inventory.prototype.listItems = function () {
        return Object.entries(this.items)
            .map(function (_a) {
            var item = _a[0], quantity = _a[1];
            return "".concat(item, ": ").concat(quantity, " unidades");
        });
    };
    return Inventory;
}());
var WarehouseInventory = /** @class */ (function (_super) {
    __extends(WarehouseInventory, _super);
    function WarehouseInventory() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    WarehouseInventory.prototype.addItem = function (item, quantity) {
        this.items[item] = (this.items[item] || 0) + quantity;
        console.log("[Dep\u00F3sito] Adicionado ".concat(quantity, " de ").concat(item, ". Total: ").concat(this.items[item]));
    };
    WarehouseInventory.prototype.removeItem = function (item) {
        if (this.items[item]) {
            delete this.items[item];
            console.log("[Dep\u00F3sito] Item ".concat(item, " removido totalmente."));
        }
    };
    return WarehouseInventory;
}(Inventory));
var StoreInventory = /** @class */ (function (_super) {
    __extends(StoreInventory, _super);
    function StoreInventory() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    StoreInventory.prototype.addItem = function (item, quantity) {
        var currentQuantity = this.items[item] || 0;
        var newTotal = currentQuantity + quantity;
        if (newTotal > MAX_STORE_QUANTITY) {
            var added = MAX_STORE_QUANTITY - currentQuantity;
            this.items[item] = MAX_STORE_QUANTITY;
            console.log("[Loja] Adicionado ".concat(added, " de ").concat(item, ". Limite atingido (").concat(MAX_STORE_QUANTITY, ")."));
            return;
        }
        this.items[item] = newTotal;
        console.log("[Loja] Adicionado ".concat(quantity, " de ").concat(item, ". Total: ").concat(this.items[item]));
    };
    StoreInventory.prototype.removeItem = function (item) {
        if (this.items[item]) {
            delete this.items[item];
            console.log("[Loja] Item ".concat(item, " removido totalmente."));
        }
    };
    return StoreInventory;
}(Inventory));
var deposito = new WarehouseInventory();
deposito.addItem("Lâmpada LED", 100);
deposito.addItem("Cabo HDMI", 50);
var loja = new StoreInventory();
loja.addItem("Lâmpada LED", 8);
loja.addItem("Lâmpada LED", 5);
console.log("\nItens no Depósito:", deposito.listItems());
console.log("Itens na Loja:", loja.listItems());
// 3. Gerenciador de Favoritos (Classes Abstratas e Array.sort())
console.log("\n--- 3. Gerenciador de Favoritos ---");
var FavoriteManager = /** @class */ (function () {
    function FavoriteManager() {
        this.favorites = [];
    }
    FavoriteManager.prototype.isAlreadyFavorite = function (item) {
        return this.favorites.map(function (f) { return f.toLowerCase(); }).includes(item.toLowerCase());
    };
    return FavoriteManager;
}());
var MoviesFavoriteManager = /** @class */ (function (_super) {
    __extends(MoviesFavoriteManager, _super);
    function MoviesFavoriteManager() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    MoviesFavoriteManager.prototype.addFavorite = function (item) {
        if (this.isAlreadyFavorite(item)) {
            console.log("Filme duplicado ignorado: ".concat(item));
            return;
        }
        this.favorites.push(item);
        this.favorites.sort(function (a, b) { return a.localeCompare(b); });
        console.log("Filme adicionado e lista ordenada: ".concat(item));
    };
    MoviesFavoriteManager.prototype.getFavorites = function () {
        return this.favorites;
    };
    return MoviesFavoriteManager;
}(FavoriteManager));
var BooksFavoriteManager = /** @class */ (function (_super) {
    __extends(BooksFavoriteManager, _super);
    function BooksFavoriteManager() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    BooksFavoriteManager.prototype.addFavorite = function (item) {
        if (this.isAlreadyFavorite(item)) {
            console.log("Livro duplicado ignorado: ".concat(item));
            return;
        }
        this.favorites.unshift(item);
        console.log("Livro adicionado no in\u00EDcio da lista: ".concat(item));
    };
    BooksFavoriteManager.prototype.getFavorites = function () {
        return this.favorites;
    };
    return BooksFavoriteManager;
}(FavoriteManager));
var filmes = new MoviesFavoriteManager();
filmes.addFavorite("Pulp Fiction");
filmes.addFavorite("Inception");
filmes.addFavorite("Matrix");
filmes.addFavorite("pulp fiction");
var livros = new BooksFavoriteManager();
livros.addFavorite("O Guia do Mochileiro das Galáxias");
livros.addFavorite("Neuromancer");
console.log("\nFilmes Favoritos (Ordenado):", filmes.getFavorites());
console.log("Livros Favoritos (Novo no Início):", livros.getFavorites());
// 4. Sistema de Votação (Classes Abstratas e Polimorfismo)
console.log("\n--- 4. Sistema de Votação ---");
var VoteSystem = /** @class */ (function () {
    function VoteSystem() {
        this.votes = {};
    }
    return VoteSystem;
}());
var Election = /** @class */ (function (_super) {
    __extends(Election, _super);
    function Election() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Election.prototype.voteFor = function (candidate) {
        this.votes[candidate] = (this.votes[candidate] || 0) + 1;
        console.log("Voto registrado para ".concat(candidate, " na Elei\u00E7\u00E3o."));
    };
    Election.prototype.getResults = function () {
        return this.votes;
    };
    return Election;
}(VoteSystem));
var Poll = /** @class */ (function (_super) {
    __extends(Poll, _super);
    function Poll() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Poll.prototype.voteFor = function (candidate) {
        this.votes[candidate] = (this.votes[candidate] || 0) + 1;
        console.log("Voto registrado para ".concat(candidate, " na Pesquisa."));
    };
    Poll.prototype.getResults = function () {
        return Object.entries(this.votes)
            .map(function (_a) {
            var candidate = _a[0], votes = _a[1];
            return ({ candidate: candidate, votes: votes });
        })
            .sort(function (a, b) { return b.votes - a.votes; });
    };
    return Poll;
}(VoteSystem));
var eleicao = new Election();
eleicao.voteFor("Candidato A");
eleicao.voteFor("Candidato B");
eleicao.voteFor("Candidato A");
eleicao.voteFor("Candidato C");
var pesquisa = new Poll();
pesquisa.voteFor("Opção X");
pesquisa.voteFor("Opção Y");
pesquisa.voteFor("Opção X");
console.log("\nResultados da Eleição (Objeto):", eleicao.getResults());
console.log("Resultados da Pesquisa (Ordenado):", pesquisa.getResults());
