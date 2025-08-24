import { registerEnumType } from "@nestjs/graphql";

export enum TaskStatus {
  DONE = "DONE",
  PENDING = "PENDING",
}

registerEnumType(TaskStatus, {
  name: "TaskStatus",
  description: "Task Status",
});
