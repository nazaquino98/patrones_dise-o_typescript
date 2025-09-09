import { IPublisher } from "../interfaces/IPublisher";
import { ISubscriber } from "../interfaces/ISubscriber";
import { Student } from "./Student";

export class Professor implements IPublisher{
subscribers: ISubscriber[] = [];

subscribe(subscriber: ISubscriber): void{
    this.subscribers.push(subscriber);
    console.log("\nUn alumno se ha suscripto");
}

unsubscribe(subscriber: ISubscriber): void {
    this.subscribers = this.subscribers.filter(subs => subs !== subscriber);
    console.log(`\nEl alumno `);
}

publish(task: string): void {
    console.log(`\nEl profesor publicó una tarea nueva: ${task}`);
    this.subscribers.forEach(subscriber => subscriber.update(task))

}
}