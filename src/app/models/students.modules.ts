export class Student{
    id: string;
    name: string;
    dateOfBirth: Date;
    phone?:number;

    constructor(obj: any){
        this.id = obj.id;
        this.name = obj.name;
        this.dateOfBirth = obj.dateOfBirth;
        this.phone = obj.phone;
    }
}