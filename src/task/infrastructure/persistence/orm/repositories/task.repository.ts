import { PrismaService } from "prisma/prisma.service";

import { TaskRepository } from "~/task/application/ports/task.repository";
import { TaskMapper } from "../mapper/task.mapper";
import { Task } from "~/task/domain/entities/task.entity";
import { Injectable } from "@nestjs/common";

@Injectable()
export class OrmTaskRespository implements TaskRepository {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const tasks = await this.prisma.task.findMany({});
    const domainTasks = tasks.map((task) => TaskMapper.toDomain(task));

    return domainTasks;
  }

  async create(task: Task) {
    const createdTask = await this.prisma.task.create({
      data: TaskMapper.toPersistance(task),
    });

    return TaskMapper.toDomain(createdTask);
  }
}
