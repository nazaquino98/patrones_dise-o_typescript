import { ISubscriber } from "../interfaces/ISubscriber";

export class Student implements ISubscriber {
  constructor(private name: string) {}

  getName(): string {
    return this.name;
  }

  update(task: string): void {
    console.log(`El alumno ${this.name} recibió la tarea: "${task}"`);
  }
}
