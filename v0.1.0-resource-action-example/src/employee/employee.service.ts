import { Injectable, NotFoundException } from "@nestjs/common";

export interface Employee {
  id: number;

  name: string;
}

@Injectable()
export class EmployeeService {
  private readonly employees: Employee[] = [
    { id: 1, name: "Ada Lovelace" },
    { id: 2, name: "Grace Hopper" },
  ];

  findAll(): Employee[] {
    return this.employees;
  }

  create(name: string): Employee {
    const nextId = this.employees.reduce(
      (max, employee) => Math.max(max, employee.id),
      0,
    ) + 1;

    const employee: Employee = {
      id: nextId,
      name,
    };

    this.employees.push(employee);

    return employee;
  }

  remove(id: number): { deleted: boolean } {
    const index = this.employees.findIndex((employee) => employee.id === id);

    if (index === -1) {
      throw new NotFoundException(`Employee ${id} not found.`);
    }

    this.employees.splice(index, 1);

    return { deleted: true };
  }
}
