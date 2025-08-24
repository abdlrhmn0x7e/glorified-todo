import { Module } from "@nestjs/common";
import { OrmTaskPersistenceModule } from "./persistence/orm/orm-persistence.module";
import { InMemoryTaskPersistenceModule } from "./persistence/in-memory/in-memory-persistence.module";

@Module({})
export class TaskInfrastructureModule {
  static use(driver: "orm" | "in-memory") {
    const persistenceModule =
      driver === "orm"
        ? OrmTaskPersistenceModule
        : InMemoryTaskPersistenceModule;

    return {
      module: TaskInfrastructureModule,
      imports: [persistenceModule],
      exports: [persistenceModule],
    };
  }
}
