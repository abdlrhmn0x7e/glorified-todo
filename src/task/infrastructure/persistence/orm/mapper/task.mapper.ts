import { Task as PrismaTask } from "@prisma/client";
import { Task } from "~/task/domain/entities/task.entity";
import { TaskStatus } from "~/task/domain/value-objects/task-status.vo";
import { TaskTitle } from "~/task/domain/value-objects/task-title.vo";

export class TaskMapper {
  static toDomain(task: PrismaTask) {
    return new Task(
      TaskTitle.create(task.title),
      task.description,
      TaskStatus.create(task.status),
      task.id,
    );
  }

  static toPersistance(task: Task) {
    return {
      id: task.id,
      title: task.title.value,
      description: task.description,
      status: task.status.value,
    };
  }
}
