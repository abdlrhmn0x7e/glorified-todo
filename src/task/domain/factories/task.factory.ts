import { Injectable } from "@nestjs/common";
import { Task } from "../entities/task.entity";
import { TaskStatus } from "../value-objects/task-status.vo";
import { TaskTitle } from "../value-objects/task-title.vo";

@Injectable()
export class TaskFactory {
  create(title: string, description: string, status: string, id?: number) {
    const taskStatus = TaskStatus.create(status);
    const taskTitle = TaskTitle.create(title);

    return new Task(taskTitle, description, taskStatus, id);
  }
}
