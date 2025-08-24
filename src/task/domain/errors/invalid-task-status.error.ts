export class InvalidTaskStatusError extends Error {
  constructor() {
    super("Invalid task status value");
    this.name = "InvalidTaskStatusError";
  }
}
