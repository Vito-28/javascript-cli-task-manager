export class ValidationError extends Error {
    constructor(property , input) {
        super(`Invalid task ${property}: ${input}`);
    }
}