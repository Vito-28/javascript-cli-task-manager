import {readFile, writeFile} from "fs/promises";

export const loadTasks = async () => {
    try {
        const data = await readFile("./data/tasks.json", "utf8");
        const tasks = JSON.parse(data);

        return tasks;
    } catch (error) {

        if(error.code === "ENOENT") {
            await writeFile("./data/tasks.json", JSON.stringify([], null, 2));
            return [];
        }

        throw error;
    }
};

export const saveTasks = async (tasks) => {
    try {
        await writeFile("./data/tasks.json", JSON.stringify(tasks, null, 2));
    } catch (error) {
        throw error;
    }
};