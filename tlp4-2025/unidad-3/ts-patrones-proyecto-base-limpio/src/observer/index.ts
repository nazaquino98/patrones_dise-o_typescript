import { Professor } from "./clases/Professor";
import { Student } from "./clases/Student";

export async function runObserver() {
  const professor = new Professor();

  const student1 = new Student("Nazarena");
  const student2 = new Student("Brandon");
  const student3 = new Student("Axel");

  professor.subscribe(student1);
  professor.subscribe(student2);
  professor.subscribe(student3);

  professor.publish("Resolver ejercicios de matemáticas");

  professor.unsubscribe(student2);

  professor.publish("Leer unidad 3 de programación");
}
