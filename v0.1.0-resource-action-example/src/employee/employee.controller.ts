import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from "@nestjs/common";

import { Authorization, AuthorizationGuard } from "@indrajitsir/nest-auth-core";

import { EmployeeService } from "./employee.service";

@Controller("employees")
@UseGuards(AuthorizationGuard)
export class EmployeeController {
  constructor(
    private readonly employeeService: EmployeeService,
  ) {}

  @Authorization({ resource: "employee", action: "READ" })
  @Get()
  findAll() {
    return this.employeeService.findAll();
  }

  @Authorization({ resource: "employee", action: "CREATE" })
  @Post()
  create(@Body() body: { name: string }) {
    return this.employeeService.create(body.name);
  }

  @Authorization({ resource: "employee", action: "DELETE" })
  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.employeeService.remove(Number(id));
  }
}
