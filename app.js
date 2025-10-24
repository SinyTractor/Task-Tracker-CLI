// const { log } = require('console');
const fs = require('fs');
const path = require('path');
const crypto = require('node:crypto');


// получаем путь к нажему джисону
const pathTotracker = path.join(__dirname, "tracker.json");

const command = process.argv[2];
if (!command) {console.log("");
  console.log("Добро пожаловать в Task Tracker CLI!");
  console.log("Введите команду или используйте 'help' для справки.");
  console.log("Всегда начинайте вашу команду с 'node app.js'");
  console.log("");
  return;
};


function readTodo() {
    if (fs.existsSync(pathTotracker)) {
        const data = fs.readFileSync(pathTotracker,"utf-8")
       return JSON.parse(data);
    }
    return []
};
 function writeTodo(todo) {
    fs.writeFileSync(pathTotracker, JSON.stringify(todo, null, 2));
};

// реализуем команду эдд, которую потом будем записывать в джсон
function addTodo(description, status) {
const uuid = crypto.randomUUID();
// Crypto: randomUUID() method  -рандом айди 
        const todos = readTodo(); // читаем массив задач
        const newTodo = {
            id: uuid,
            description: description,
            status: status,
        };
    todos.push(newTodo); // добавляем в массив
    writeTodo(todos); // сохраняем в файл
        console.log(`Задача "${description}" успешно добавлена, статус: ${status}`);
}
// const command = process.argv[2];
const description = process.argv[3];
const status = (process.argv[4] || "todo").toLowerCase();
if (
    command === "add" && description 
) {
    addTodo(description, status);
}
function deleteById () {
    const idToDelete = process.argv[3];
    let dataObj = readTodo();
    const filtration = dataObj.filter(task => task.id !== idToDelete);
    const taskToDelete = dataObj.find(task => task.id === idToDelete );
    if (
        dataObj.length == filtration.length
    ) {
        console.log("");
        console.log("Задачи с таким ID не найдено ИЛИ некорректный ID");
        console.log("");
    }
     else { 
        writeTodo(filtration);
        console.log("");
        
        console.log(`Задача с ID: ${taskToDelete.id} удалена`);
        console.log("");
    };
    // нужно прописать иф с введенным и айди предмета в массиве
};
if (command === "delete") {
    deleteById()
    
};

// выводим общий лист дел
function list () {
    let dataObj = readTodo();
    dataObj.forEach(task => {
        console.log("Задча:",task.description);
        console.log("Статус:",task.status);
        console.log("ID:",task.id);
        console.log(" ");
    });

    // dataObj — массив задач
// forEach() — метод массива, перебирает все элементы
// function(task) — функция, которая будет вызвана для каждой задачи
// task — это параметр, куда попадает один объект из массива
};
 if ( command === "list" ) {
        list()
    };

function updateStatus() {
const dataStatus =  readTodo();
// let dataStatus = JSON.parse(data);
let idFromUser = process.argv[3];
let newStatus = process.argv[4];
// можно будет сделать так чтобы при повторении статуса он говорил типа уже такой
if (!newStatus) {
    console.log("");
    console.log("Введите новый корректный статус задачи (todo или done)")
    console.log("");return};
dataStatus.forEach(task =>
{ if (
        task.id === idFromUser 
    ) {

if (task.status === newStatus) {
    console.log("У этой задачи уже есть такой статус!");
    return
    
}


        task.status = newStatus
        writeTodo(dataStatus)
        console.log("");
        console.log(`Статус задачи "${task.description}" изменен на: ${newStatus}`)
        console.log("");
    };
});
};
if (
    command === "update"
) {
    updateStatus()
};
function listTodo () {
    const data = readTodo();
    if(!data.some(task => 
                task.status === "todo".toLowerCase()
                ))
            {
                console.log("Задач со статусом todo не найдено");
                return;
            };
    data.forEach(task => {
        if (
            task.status === "todo".toLowerCase()
        ) {
            console.log("Задача в процессе: ",task.description);
        }
    });
};
if (
    command === "todo-list".toLowerCase()
    
) {
    listTodo()
};

// исправить вызов функции и написать нормальную фильтрацию по туду и дан
// решила сделать 2 отдельные функции пока что

function listDone () {
    const data = readTodo();
    if(!data.some(task => 
                task.status === "done".toLowerCase()
                ))
            {
                console.log("Задач со статусом done не найдено")
                return
            };
            
    data.forEach(task => {
        if (
            task.status === "done".toLowerCase()
        ) {
            console.log("Выполненные задачи:",task.description);
        };
    });
};
if (
    command === "done-list".toLowerCase()
) {
    listDone()
};
if (
    command !== "add"
    && command !== "delete"
    && command !== "list"
    &&  command !== "update"
    &&  command !== "todo-list"
    &&  command !== "done-list"
    &&  command !== "help"
) {
    console.log("");
    
    console.log("Введите существующую команду (для подсказки используйте help).");
     console.log("");
};

function commandList () {
console.log("");

console.log("Список доступных команд: ");
console.log("");
console.log("add + задача => Добавляет новую задачу");

console.log("delete + ID задачи => Удаляет существующую задачу");
console.log("list => Выводит список текущих задач с ID и статусом");
console.log("update + ID + статус => Обновляет статус задачи");
console.log("todo-list => Выводит список задач со статусом todo");
console.log("done-list => Выводит список задач со статусом done");
console.log("help => Выводит список доступных команд");
console.log("");
}
if (command === "help") {
    commandList()
}