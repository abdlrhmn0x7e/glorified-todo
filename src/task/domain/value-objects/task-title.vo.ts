import z from "zod";
import { InvalidTaskTitleError } from "../errors/invalid-task-title.error";

const titleSchema = z.string().trim().min(1).max(200);
export class TaskTitle {
  constructor(readonly value: string) {}

  static create(value: string) {
    const result = titleSchema.safeParse(value);
    if (!result.success) {
      throw new InvalidTaskTitleError();
    }

    return new TaskTitle(result.data);
  }

  equals(status: TaskTitle) {
    return this.value === status.value;
  }
}
