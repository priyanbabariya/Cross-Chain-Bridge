import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class EmployeesService {

  constructor(private readonly dtabaseService: DatabaseService) {}

  create(createEmployeeDto) {
    return this.dtabaseService.user.create({
        data: createEmployeeDto,
      }
    )
  }

  findAll(role?: 'intern' | 'manager' | 'admin') {
   if(role) return this.dtabaseService.user.findMany({
      where: {
        role,
      }
    });

    return this.dtabaseService.user.findMany();
  }

  findOne(id: number) {
    return this.dtabaseService.user.findMany({
      where: {
        id,
      }
    });
  }

  update(id: number, updateEmployeeDto) {
    return this.dtabaseService.user.update(
      {
        where: {
          id,
        },
        data: updateEmployeeDto,
      }
    );
  }

  remove(id: number) {
    return this.dtabaseService.user.delete({
      where: {
        id,
      }
    });
  }
}
