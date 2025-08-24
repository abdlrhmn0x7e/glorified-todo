import { Resolver, Query, Mutation, Args } from "@nestjs/graphql";
import { TasksService } from "~/task/application/task.service";
import { CreateTaskCommand } from "~/task/application/commands/create-task.command";
import { CreateTodoInput } from "./dto/create-task.input";
import { Task } from "./dto/task.type";

@Resolver(() => Task)
export class TaskResolver {
  constructor(private readonly taskService: TasksService) {}

  @Query(() => [Task], { name: "todos" })
  findAll() {
    return this.taskService.findAll();
  }

  @Mutation(() => Task, { name: "createTodo" })
  createTodo(@Args("createTodoInput") createTodoInput: CreateTodoInput) {
    return this.taskService.create(
      new CreateTaskCommand(
        createTodoInput.title,
        createTodoInput.description,
        createTodoInput.status,
      ),
    );
  }
}
