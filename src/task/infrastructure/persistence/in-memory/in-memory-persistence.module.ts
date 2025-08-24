import { Module } from "@nestjs/common";
import { TaskRepository } from "~/task/application/ports/task.repository";
import { InMemoryTaskRepository } from "./repositories/task.repository";

@Module({
  providers: [
    {
      provide: TaskRepository,
      useClass: InMemoryTaskRepository,
    },
  ],
  exports: [TaskRepository],
})
export class InMemoryTaskPersistenceModule {}
