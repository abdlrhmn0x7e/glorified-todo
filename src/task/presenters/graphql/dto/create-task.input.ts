import { InputType, Field } from "@nestjs/graphql";
import { TaskStatus } from "./task-status.enum";

@InputType()
export class CreateTodoInput {
  @Field({ description: "Todo Title" })
  title: string;

  @Field({ description: "Todo Description" })
  description: string;

  @Field(() => TaskStatus, { description: "Todo Status(Done/Pending)" })
  status: TaskStatus;
}
