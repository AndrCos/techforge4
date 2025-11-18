"use strict";
// 1. Sistema de Tarefas e Projetos (Classes Abstratas e Array)
console.log("--- 1. Sistema de Tarefas e Projetos ---");
class TaskManager {
    constructor() {
        this.tasks = [];
    }
    isDuplicate(task) {
        // CORRIGIDO: O novo tsconfig.json resolve o erro TS2550: includes
        return this.tasks.map(t => t.toLowerCase()).includes(task.toLowerCase());
    }
}
class Project extends TaskManager {
    constructor(projectName) {
        super();
        this.projectName = projectName;
    }
    addTask(task) {
        const fullTask = `[${this.projectName}] - ${task}`;
        if (this.isDuplicate(fullTask)) {
            console.log(`Tarefa duplicada ignorada: ${task}`);
            return;
        }
        this.tasks.push(fullTask);
        console.log(`Tarefa adicionada ao projeto ${this.projectName}: ${task}`);
    }
    listTasks() {
        return this.tasks;
    }
}
class DailyTasks extends TaskManager {
    addTask(task) {
        const fullTask = `[Diário] - ${task}`;
        if (this.isDuplicate(fullTask)) {
            console.log(`Tarefa duplicada ignorada: ${task}`);
            return;
        }
        this.tasks.push(fullTask);
        console.log(`Tarefa diária adicionada: ${task}`);
    }
    listTasks() {
        return this.tasks;
    }
}
const projetoAlpha = new Project("Alpha");
projetoAlpha.addTask("Configurar banco de dados");
projetoAlpha.addTask("Implementar API REST");
projetoAlpha.addTask("Configurar banco de dados");
const tarefasDiarias = new DailyTasks();
tarefasDiarias.addTask("Checar e-mails");
tarefasDiarias.addTask("Revisar código");
console.log("\nTarefas do Projeto Alpha:", projetoAlpha.listTasks());
console.log("Tarefas Diárias:", tarefasDiarias.listTasks());
// 2. Inventário de Itens (Classes Abstratas e Record<string, number>)
console.log("\n--- 2. Inventário de Itens ---");
const MAX_STORE_QUANTITY = 10;
class Inventory {
    constructor() {
        this.items = {};
    }
    getInventory() {
        return { ...this.items };
    }
    listItems() {
        // CORRIGIDO: O novo tsconfig.json resolve o erro TS2550: entries
        return Object.entries(this.items)
            .map(([item, quantity]) => `${item}: ${quantity} unidades`);
    }
}
class WarehouseInventory extends Inventory {
    addItem(item, quantity) {
        this.items[item] = (this.items[item] || 0) + quantity;
        console.log(`[Depósito] Adicionado ${quantity} de ${item}. Total: ${this.items[item]}`);
    }
    removeItem(item) {
        if (this.items[item]) {
            delete this.items[item];
            console.log(`[Depósito] Item ${item} removido totalmente.`);
        }
    }
}
class StoreInventory extends Inventory {
    addItem(item, quantity) {
        const currentQuantity = this.items[item] || 0;
        const newTotal = currentQuantity + quantity;
        if (newTotal > MAX_STORE_QUANTITY) {
            const added = MAX_STORE_QUANTITY - currentQuantity;
            this.items[item] = MAX_STORE_QUANTITY;
            console.log(`[Loja] Adicionado ${added} de ${item}. Limite atingido (${MAX_STORE_QUANTITY}).`);
            return;
        }
        this.items[item] = newTotal;
        console.log(`[Loja] Adicionado ${quantity} de ${item}. Total: ${this.items[item]}`);
    }
    removeItem(item) {
        if (this.items[item]) {
            delete this.items[item];
            console.log(`[Loja] Item ${item} removido totalmente.`);
        }
    }
}
const deposito = new WarehouseInventory();
deposito.addItem("Lâmpada LED", 100);
deposito.addItem("Cabo HDMI", 50);
const loja = new StoreInventory();
loja.addItem("Lâmpada LED", 8);
loja.addItem("Lâmpada LED", 5);
console.log("\nItens no Depósito:", deposito.listItems());
console.log("Itens na Loja:", loja.listItems());
// 3. Gerenciador de Favoritos (Classes Abstratas e Array.sort())
console.log("\n--- 3. Gerenciador de Favoritos ---");
class FavoriteManager {
    constructor() {
        this.favorites = [];
    }
    isAlreadyFavorite(item) {
        // CORRIGIDO: O novo tsconfig.json resolve o erro TS2550: includes
        return this.favorites.map(f => f.toLowerCase()).includes(item.toLowerCase());
    }
}
class MoviesFavoriteManager extends FavoriteManager {
    addFavorite(item) {
        if (this.isAlreadyFavorite(item)) {
            console.log(`Filme duplicado ignorado: ${item}`);
            return;
        }
        this.favorites.push(item);
        this.favorites.sort((a, b) => a.localeCompare(b));
        console.log(`Filme adicionado e lista ordenada: ${item}`);
    }
    getFavorites() {
        return this.favorites;
    }
}
class BooksFavoriteManager extends FavoriteManager {
    addFavorite(item) {
        if (this.isAlreadyFavorite(item)) {
            console.log(`Livro duplicado ignorado: ${item}`);
            return;
        }
        this.favorites.unshift(item);
        console.log(`Livro adicionado no início da lista: ${item}`);
    }
    getFavorites() {
        return this.favorites;
    }
}
const filmes = new MoviesFavoriteManager();
filmes.addFavorite("Pulp Fiction");
filmes.addFavorite("Inception");
filmes.addFavorite("Matrix");
filmes.addFavorite("pulp fiction");
const livros = new BooksFavoriteManager();
livros.addFavorite("O Guia do Mochileiro das Galáxias");
livros.addFavorite("Neuromancer");
console.log("\nFilmes Favoritos (Ordenado):", filmes.getFavorites());
console.log("Livros Favoritos (Novo no Início):", livros.getFavorites());
// 4. Sistema de Votação (Classes Abstratas e Polimorfismo)
console.log("\n--- 4. Sistema de Votação ---");
class VoteSystem {
    constructor() {
        this.votes = {};
    }
}
class Election extends VoteSystem {
    voteFor(candidate) {
        this.votes[candidate] = (this.votes[candidate] || 0) + 1;
        console.log(`Voto registrado para ${candidate} na Eleição.`);
    }
    getResults() {
        return this.votes;
    }
}
class Poll extends VoteSystem {
    voteFor(candidate) {
        this.votes[candidate] = (this.votes[candidate] || 0) + 1;
        console.log(`Voto registrado para ${candidate} na Pesquisa.`);
    }
    getResults() {
        // CORRIGIDO: O novo tsconfig.json resolve o erro TS2550: entries
        return Object.entries(this.votes)
            .map(([candidate, votes]) => ({ candidate, votes }))
            .sort((a, b) => b.votes - a.votes);
    }
}
const eleicao = new Election();
eleicao.voteFor("Candidato A");
eleicao.voteFor("Candidato B");
eleicao.voteFor("Candidato A");
eleicao.voteFor("Candidato C");
const pesquisa = new Poll();
pesquisa.voteFor("Opção X");
pesquisa.voteFor("Opção Y");
pesquisa.voteFor("Opção X");
console.log("\nResultados da Eleição (Objeto):", eleicao.getResults());
console.log("Resultados da Pesquisa (Ordenado):", pesquisa.getResults());
