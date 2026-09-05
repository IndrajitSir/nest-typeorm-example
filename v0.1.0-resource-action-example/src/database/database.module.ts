import { Module } from "@nestjs/common";

import { DataSource } from "typeorm";

import { dataSource } from "../data-source";

import { DatabaseBootstrap } from "./database.bootstrap";

@Module({
  providers: [
    {
      provide: DataSource,
      useValue: dataSource,
    },

    DatabaseBootstrap,
  ],
})
export class DatabaseModule {}
