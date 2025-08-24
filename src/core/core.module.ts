import { Module } from "@nestjs/common";
import { PrismaModule } from "prisma/prisma.module";
import { ApplicationBootstrapOptions } from "~/common/interfaces/application-bootstrap-options.interface";

@Module({})
export class CoreModule {
  static forRoot(options: ApplicationBootstrapOptions) {
    const imports = options.driver === "orm" ? [PrismaModule] : [];
    return {
      module: CoreModule,
      imports,
    };
  }
}
