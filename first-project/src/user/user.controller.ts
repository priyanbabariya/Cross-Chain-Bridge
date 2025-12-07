import { Body, Controller, Delete, Get, Param, Patch, Post, Query , ParseIntPipe, ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './Dto/createUser.dto';
import { UpdateUserDto } from './Dto/updateUserDto';

@Controller('user')
export class UserController {

    constructor(private readonly userService: UserService) {}
 
    @Get() 
    findAll(@Query('role') role?: 'intern' | 'admin' | 'manager' , @Query('age') age?: number ) {
        return this.userService.findAll(role , age);
    }

    @Get("intern")
    findIntern() {
        return "intern 2";
    }

    @Get(":id")
    findById(@Param("id" , ParseIntPipe) id: number) {
        return this.userService.getUserById(id);
    }

    @Post()
    addUser(@Body(ValidationPipe) user: CreateUserDto) {
        return this.userService.addUser(user);
    }

    @Patch(":id")
    updateUser(@Param("id" , ParseIntPipe) id: number , @Body(ValidationPipe) newData: UpdateUserDto) {
        return this.userService.updateUser(id , newData)
    }

    @Delete(":id")
    deleteUser(@Param("id" , ParseIntPipe) id:number){
        return this.userService.deleteUser(id);
    }

}

// dto    
 