import { TaskStatus } from "~/task/domain/value-objects/task-status.vo";

export class CreateTaskCommand {
  constructor(
    public title: string,
    public description: string,
    public status: TaskStatus["value"],
  ) {}
}
