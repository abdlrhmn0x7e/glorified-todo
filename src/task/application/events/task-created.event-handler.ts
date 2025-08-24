import { Logger } from "@nestjs/common";
import { EventsHandler, IEventHandler } from "@nestjs/cqrs";
import { TaskCreatedEvent } from "~/task/domain/events/task-created.event";

@EventsHandler(TaskCreatedEvent)
export class TaskCreatedEventHandler
  implements IEventHandler<TaskCreatedEvent>
{
  private readonly logger = new Logger(TaskCreatedEventHandler.name);

  handle(event: TaskCreatedEvent) {
    this.logger.log("A task has been created: ", JSON.stringify(event));
  }
}
