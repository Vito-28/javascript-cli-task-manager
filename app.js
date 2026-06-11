import { argv } from 'node:process';
import { validateTaskTitle, validateTaskId, validateSearchKey } from './utils/validators.js';
import {addTask, listTasks, completeTask, deleteTask, pendingTasks, searchTasks, updateTask, totalTasks, totalTasksCompleted, totalPendingTasks, completedTasks} from './services/taskService.js'
import { loadTasks } from './repository/taskRepository.js';
import { OperatorError } from './errors/OperatorError.js';
import { ValidationError } from './errors/ValidationError.js';

//node app.js add "Studiare JS"
//node app.js list
//node app.js complete 1
//node app.js delete 1
//node app.js pending
//node app.js search node
//node app.js update 3 "Nuovo titolo"
//node app.js stats
//node app.js completed

const [, , operator, ...args] = argv;

const argument = args.join(" ");


try {
    switch (operator) {
        case "add":

            if (!validateTaskTitle(argument)) {

                throw new ValidationError("title", argument);
                
            }

            await addTask({
                title: argument,
                completed: false
            });

            break;

        case "list":

            await listTasks();

            break;

        case "complete":

            if (!validateTaskId(argument)) {

                throw new ValidationError("id", argument);

            }

            await completeTask(Number(argument));

            break;

        case "delete":

            if (!validateTaskId(argument)) {

                throw new ValidationError("id", argument);

            }

            await deleteTask(Number(argument));

            break;

        case "pending":

            (await pendingTasks()).forEach(task => {
                console.log(`${task.id} | ${task.title}`);
            });

            break;

        case "search":
            
            if (!validateSearchKey(argument)) {
                throw new ValidationError("key-search", argument);
            }
            
            (await searchTasks(argument)).forEach(task => {
                console.log(`${task.id} | ${task.title}`);
            });

            break;
        
        case "update":

            const[id, ...args] = argument.split(" ");
            const title = args.join(" ");

            if(!validateTaskId(id)) {
                throw new ValidationError("id", id);
            }

            if (!validateTaskTitle(title)) {
                throw new ValidationError("title", title);
            }

            await updateTask(Number(id), title);

            break;
        
        case "stats":
            console.log(`Totali: ${await totalTasks()}`);
            console.log(`Completate: ${await totalTasksCompleted()}`);
            console.log(`Pendenti: ${await totalPendingTasks()}`);
            break;

        case "completed":

            (await completedTasks()).forEach(task => {
                console.log(`${task.id} | ${task.title}`);
            });

            break;

        default:

            throw new OperatorError(operator);

            break;

    }
} catch (error) {
    console.error(error.message);
}