import { Module } from "@nestjs/common";
import { TaskRepository } from "~/task/application/ports/task.repository";
import { OrmTaskRespository } from "./repositories/task.repository";

@Module({
  providers: [
    {
      provide: TaskRepository,
      useClass: OrmTaskRespository,
    },
  ],
  exports: [TaskRepository],
})
export class OrmTaskPersistenceModule {}
