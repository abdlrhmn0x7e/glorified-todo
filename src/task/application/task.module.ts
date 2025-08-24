import { DynamicModule, Module, Type } from "@nestjs/common";
import { TaskResolver } from "~/task/presenters/graphql/task.resolver";
import { TaskFactory } from "../domain/factories/task.factory";
import { CreateTaskCommandHandler } from "./commands/create-task.comand-handler";
import { GetTasksQueryHandler } from "./queries/get-tasks.query-handler";
import { TasksService } from "./task.service";
import { TaskCreatedEventHandler } from "./events/task-created.event-handler";

@Module({
  providers: [
    TasksService,
    TaskFactory,
    TaskResolver,
    CreateTaskCommandHandler,
    GetTasksQueryHandler,
    TaskCreatedEventHandler,
  ],
})
export class TaskModule {
  static withInfrastructure(infrastructureModule: Type | DynamicModule) {
    return {
      module: TaskModule,
      imports: [infrastructureModule],
    };
  }
}
