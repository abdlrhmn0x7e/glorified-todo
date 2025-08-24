import { Task } from "~/task/domain/entities/task.entity";

export abstract class TaskRepository {
  abstract findAll(): Promise<Task[]>;
  abstract create(task: Task): Promise<Task>;
}
