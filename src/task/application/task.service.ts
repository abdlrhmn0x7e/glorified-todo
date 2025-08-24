import { Injectable } from "@nestjs/common";
import { CommandBus, QueryBus } from "@nestjs/cqrs";

import { GetTasksQuery } from "./queries/get-tasks.query";
import { CreateTaskCommand } from "./commands/create-task.command";

@Injectable()
export class TasksService {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  findAll() {
    return this.queryBus.execute(new GetTasksQuery());
  }

  create(command: CreateTaskCommand) {
    return this.commandBus.execute(command);
  }
}
