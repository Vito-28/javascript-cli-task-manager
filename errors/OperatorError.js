export class OperatorError extends Error {
    constructor(operator) {
        super(`Unknown command: ${operator}`);
    }
}