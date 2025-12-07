import { IsEmail, IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateUserDto { 
    @IsString()
    @IsNotEmpty()
    name: string;
    @IsEmail()
    email: string;
    @IsNotEmpty()
    @IsNumber()
    age: number;
    @IsEnum(["intern" , "manager" , "admin"] , {message: "enter a valid role"})
    role: "intern" | "manager" | "admin";
}