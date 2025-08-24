import { CommandHandler, EventBus, ICommandHandler } from "@nestjs/cqrs";
import { CreateTaskCommand } from "./create-task.command";
import { TaskRepository } from "../ports/task.repository";
import { TaskFactory } from "~/task/domain/factories/task.factory";
import { TaskCreatedEvent } from "~/task/domain/events/task-created.event";

@CommandHandler(CreateTaskCommand)
export class CreateTaskCommandHandler
  implements ICommandHandler<CreateTaskCommand>
{
  constructor(
    private readonly taskRespository: TaskRepository,
    private readonly taskFactory: TaskFactory,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateTaskCommand) {
    const task = this.taskFactory.create(
      command.title,
      command.description,
      command.status,
    );
    const createdTask = await this.taskRespository.create(task);
    this.eventBus.publish(new TaskCreatedEvent(createdTask));

    return {
      id: createdTask.id,
      title: createdTask.title.value,
      description: createdTask.description,
      status: createdTask.status.value,
    };
  }
}
