export class TaskEntity {
  constructor(
    public readonly id: number,
    public readonly title: string,
    public readonly description: string,
    public readonly status: "DONE" | "PENDING",
  ) {}
}
