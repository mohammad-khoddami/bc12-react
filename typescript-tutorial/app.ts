// function sum(a: number, b: number): number {
//     return a + b;
// }
// console.log(sum(2, 3));

// let userName: string;
// userName = "nima";

// let isAdmin: boolean = false;
// let user: null = null;
// let user1: undefined = undefined;

// let status1 = "loading";

// type statusType = "loading" | "success" | "failed";
// let status1:statusType = "success";

type User = {
    name: string;
    age: number;
    isLogin: boolean;
    loginDate?: string;
    ab?: number | string;
};

const user: User = {
    name: "nima",
    age: 12,
    isLogin: true,
    loginDate: "14050603",
    ab: "vfldm",
};

const user2: User = {
    name: "nima",
    age: 12,
    isLogin: true,
};

type myArray = (string | number)[];
let array: myArray;
array = ["fjnf", "fnfd", 5151];

function sum(a: number, b: number) {
    console.log(a + b);
}

sum(3, 4);

interface Person {
    name: string;
    age: number;
    hasCar: boolean;
}
