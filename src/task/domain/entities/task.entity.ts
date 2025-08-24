import { TaskStatus } from "../value-objects/task-status.vo";
import { TaskTitle } from "../value-objects/task-title.vo";

export class Task {
  constructor(
    public title: TaskTitle,
    public description: string,
    public status: TaskStatus,
    public id?: number,
  ) {}
}
