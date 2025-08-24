import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { Module } from "@nestjs/common";
import { join } from "path";

import { GraphQLModule } from "@nestjs/graphql";
import { TaskModule } from "./task/application/task.module";
import { CoreModule } from "./core/core.module";
import { ApplicationBootstrapOptions } from "./common/interfaces/application-bootstrap-options.interface";
import { TaskInfrastructureModule } from "./task/infrastructure/task-infrastructure.module";
import { CqrsModule } from "@nestjs/cqrs";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [
    CoreModule,
    CqrsModule.forRoot(),
    ConfigModule.forRoot(),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      graphiql: true,
      autoSchemaFile: join(process.cwd(), "src/schema.gql"),
    }),
  ],
})
export class AppModule {
  static register(options: ApplicationBootstrapOptions) {
    return {
      module: AppModule,
      imports: [
        CoreModule.forRoot(options),
        TaskModule.withInfrastructure(
          TaskInfrastructureModule.use(options.driver),
        ),
      ],
    };
  }
}
