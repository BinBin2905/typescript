export interface User {
    id: string;
    name: string;
    email: string;
    age: number;
}
export type UserWithoutID = Pick<User, "name" | "email" | "age">;
export declare function stripID(user: User): UserWithoutID;
//# sourceMappingURL=utils.d.ts.map