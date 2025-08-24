import z from "zod";
import { InvalidTaskStatusError } from "../errors/invalid-task-status.error";

const statusSchema = z.enum(["DONE", "PENDING"]);
export class TaskStatus {
  constructor(readonly value: "DONE" | "PENDING") {}

  static create(value: string) {
    const result = statusSchema.safeParse(value);
    if (!result.success) {
      throw new InvalidTaskStatusError();
    }

    return new TaskStatus(result.data);
  }

  equals(status: TaskStatus) {
    return this.value === status.value;
  }
}
