export const validateTaskTitle = (title) => title !== null && title !== undefined && title.trim().length >= 3;

export const validateTaskId = (id) => !Number.isNaN(Number(id)) && Number(id) > 0;

export const validateSearchKey = (key) => key?.trim().length > 0;