import { loadTasks, saveTasks } from "../repository/taskRepository.js"

export const addTask = async (task) => {
    const tasks = await loadTasks();

    // const taskResult = tasks.find(item => item.id === tasks.length + 1);

    // console.log(taskResult);

    // if(taskResult) {
    //     tasks.push({id: (taskResult.id + 1), ...task});
    // } else {
    //     tasks.push({id: (tasks.length + 1), ...task});
    // }

    const nextId = tasks.length === 0 ? 1 : Math.max(...tasks.map(t => t.id)) + 1;

    tasks.push({id: nextId, ...task});

    await saveTasks(tasks);
};

export const listTasks = async () => (await loadTasks()).forEach((item, index) => console.log(`${item.id} | ${item.title} | ${item.completed}`));

export const completeTask = async (id) => {
    const tasks = await loadTasks();

    const task = tasks.find(item => item.id === id);

    if (!task) {
        throw new Error("Task not found");
    }

    task.completed = true;

    await saveTasks(tasks);
};

export const deleteTask = async (id) => {
    const tasks = await loadTasks();
    const task = tasks.find(item => item.id === id);

    if (!task) {
        throw new Error("Task not found");
    }

    const updatedTasks = tasks.filter(
        item => item.id !== id
    );

    await saveTasks(updatedTasks);
};

export const pendingTasks = async () => (await loadTasks()).filter(task => !task.completed);

export const searchTasks = async (key) => {
    return (await loadTasks()).filter(task => task.title.toLowerCase().includes(key.toLowerCase()));
};

export const updateTask = async (id, updateTitle) => {
    const tasks = await loadTasks();
    const task = tasks.find(item => item.id === id);

    if(!task) {
        throw new Error("Task not found");
    } 

    task.title = updateTitle;

    await saveTasks(tasks);
};

export const totalTasks = async () => {
    const tasks = await loadTasks();

    return tasks.length;

};

export const totalTasksCompleted = async () => {
    const tasks = await loadTasks();

    return tasks.reduce(
        (acc, task) => acc + (task.completed ? 1 : 0),
        0
    );
};

export const totalPendingTasks = async () => {
    const tasks = await loadTasks();

    return tasks.reduce(
        (acc, task) => acc + (!task.completed ? 1 : 0),
        0
    );
};

export const completedTasks = async () => (await loadTasks()).filter(task => task.completed);