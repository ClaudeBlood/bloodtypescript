import typia from "typia"; import type { User } from "./types.js";
export const is = typia.createIs<User>(); export const validate = typia.createValidate<User>();
