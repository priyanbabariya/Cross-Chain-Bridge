import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './Dto/createUser.dto';
import { UpdateUserDto } from './Dto/updateUserDto';

@Injectable()
export class UserService {
    private user = [
  { "id": 1, "name": "Alice Johnson", "email": "alice.johnson@example.com", "age": 24, "role": "intern" },
  { "id": 2, "name": "Brian Lee", "email": "brian.lee@example.com", "age": 34, "role": "manager" },
  { "id": 3, "name": "Catherine Smith", "email": "catherine.smith@example.com", "age": 29, "role": "admin" },
  { "id": 4, "name": "David Kim", "email": "david.kim@example.com", "age": 27, "role": "intern" },
  { "id": 5, "name": "Elena Garcia", "email": "elena.garcia@example.com", "age": 41, "role": "manager" },
  { "id": 6, "name": "Frank Miller", "email": "frank.miller@example.com", "age": 31, "role": "admin" },
  { "id": 7, "name": "Grace Liu", "email": "grace.liu@example.com", "age": 22, "role": "intern" },
  { "id": 8, "name": "Henry Evans", "email": "henry.evans@example.com", "age": 45, "role": "manager" },
  { "id": 9, "name": "Isabella Torres", "email": "isabella.torres@example.com", "age": 30, "role": "admin" },
  { "id": 10, "name": "Jack Brown", "email": "jack.brown@example.com", "age": 26, "role": "intern" },
  { "id": 11, "name": "Karen Davis", "email": "karen.davis@example.com", "age": 38, "role": "manager" },
  { "id": 12, "name": "Leo Martin", "email": "leo.martin@example.com", "age": 35, "role": "admin" },
  { "id": 13, "name": "Mia Clark", "email": "mia.clark@example.com", "age": 23, "role": "intern" },
  { "id": 14, "name": "Nathan Adams", "email": "nathan.adams@example.com", "age": 42, "role": "manager" },
  { "id": 15, "name": "Olivia Perez", "email": "olivia.perez@example.com", "age": 28, "role": "admin" },
  { "id": 16, "name": "Paul Walker", "email": "paul.walker@example.com", "age": 33, "role": "intern" },
  { "id": 17, "name": "Quinn Roberts", "email": "quinn.roberts@example.com", "age": 40, "role": "manager" },
  { "id": 18, "name": "Rachel Green", "email": "rachel.green@example.com", "age": 37, "role": "admin" },
  { "id": 19, "name": "Samuel Hall", "email": "samuel.hall@example.com", "age": 25, "role": "intern" },
  { "id": 20, "name": "Tina Young", "email": "tina.young@example.com", "age": 39, "role": "manager" }
]


    static this: any;

    findAll(role?: 'intern' | 'admin' | 'manager' , age?: number) {
        if(role) {
            if(age) {
                return this.user.filter((e) => e.role == role && e.age >= age)
            }
            return this.user.filter((e) => e.role == role);
        } else {

            
            if(age) {
                return this.user.filter((e) => e.age >= age);
            }
            return this.user;
        } 
    }

    getUserById(id: number) {
        const user = this.user.find((e) => e.id == id);

        if(!user) throw new NotFoundException("user Not found");

        return user;
    }

    addUser(newUser: CreateUserDto) { 
        this.user.push({id: this.user.length , ...newUser});
        return newUser;
    }

    updateUser(id: number , newData: UpdateUserDto) {
        this.user = this.user.map((e) => {
            if(e.id == id){
                return {...e , ...newData};
            }else {
                return e;
            }
        })

        return this.user.find(e => e.id == id);
    }

    deleteUser(id: number) {
        return this.user = this.user.filter((e) => e.id != id);
    }
}
