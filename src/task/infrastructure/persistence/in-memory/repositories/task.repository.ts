/* eslint-disable @typescript-eslint/require-await */
import { TaskRepository } from "~/task/application/ports/task.repository";
import { TaskMapper } from "../mapper/task.mapper";
import { Task } from "~/task/domain/entities/task.entity";
import { TaskEntity } from "../entities/task.entity";

export class InMemoryTaskRepository implements TaskRepository {
  private readonly tasks = new Map<number, TaskEntity>();
  constructor() {}

  async findAll() {
    const entites = Array.from(this.tasks.values());
    return entites.map((entity) => TaskMapper.toDomain(entity));
  }

  async create(task: Task) {
    const persistenceModel = TaskMapper.toPersistance(task);

    // get the latest id value and increment it
    const lastEntity = Array.from(this.tasks.values()).pop();
    const id = lastEntity && lastEntity.id ? lastEntity.id + 1 : 1;
    const newEntity = {
      id,
      ...persistenceModel,
    };

    this.tasks.set(id, newEntity);
    return TaskMapper.toDomain(newEntity);
  }
}
