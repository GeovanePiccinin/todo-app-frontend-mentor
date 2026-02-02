export class TodoNotFoundError extends Error {
  constructor() {
    super("Todo not found");
  }
}
