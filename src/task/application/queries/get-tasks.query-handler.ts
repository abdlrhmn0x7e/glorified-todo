import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { GetTasksQuery } from "./get-tasks.query";
import { TaskRepository } from "../ports/task.repository";

@QueryHandler(GetTasksQuery)
export class GetTasksQueryHandler implements IQueryHandler<GetTasksQuery> {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(_query: GetTasksQuery) {
    const tasks = await this.taskRepository.findAll();
    return tasks.map((task) => ({
      id: task.id,
      title: task.title.value,
      description: task.description,
      status: task.status.value,
    }));
  }
}
