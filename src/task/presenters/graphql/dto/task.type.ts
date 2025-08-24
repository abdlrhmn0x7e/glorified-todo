import { Field, ID, ObjectType } from "@nestjs/graphql";
import { TaskStatus } from "./task-status.enum";

@ObjectType()
export class Task {
  @Field(() => ID, { description: "Task id" })
  id: number;

  @Field()
  title: string;

  @Field()
  description: string;

  @Field(() => TaskStatus)
  status: TaskStatus;
}
