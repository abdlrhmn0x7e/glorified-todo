export class InvalidTaskTitleError extends Error {
  constructor() {
    super("Invalid task title value");
    this.name = "InvalidTaskTitleError";
  }
}
