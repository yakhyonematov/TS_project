// 1

import { Food, Course } from "./type";

const menu: Food[] = [
  { id: 1, name: "Palov", price: 45000, category: "Milliy", available: true },
  { id: 2, name: "Lag'mon", price: 38000, category: "Milliy", available: true },
  {
    id: 3,
    name: "Margarita Pitsa",
    price: 75000,
    category: "Fast Food",
    available: false,
  },
  {
    id: 4,
    name: "Chizburger",
    price: 32000,
    category: "Fast Food",
    available: true,
  },
  {
    id: 5,
    name: "Sezar Salati",
    price: 28000,
    category: "Salatlar",
    available: true,
  },
  {
    id: 6,
    name: "Tom Yam Sho'rva",
    price: 65000,
    category: "Osiyo",
    available: false,
  },
];

function showFoods(): void {
  menu.forEach((food) => {
    const holati = food.available ? "Mavjud" : "Tugagan";
    console.log(
      `${food.id}. ${food.name} - ${food.price} so'm [Kategoriya: ${food.category}] (${holati})`
    );
  });
}

function findAvailableFoods(): Food[] {
  return menu.filter((food) => food.available === true);
}

function findFoodsByCategory(category: string): Food[] {
  return menu.filter(
    (food) => food.category.toLowerCase() === category.toLowerCase()
  );
}

function calculateTotalPrice(foodIds: number[]): number {
  let total = 0;
  foodIds.forEach((id) => {
    const food = menu.find((f) => f.id === id);
    if (food) {
      total += food.price;
    }
  });
  return total;
}

function getMostExpensiveFood(): Food | null {
  if (menu.length === 0) return null;
  return menu.reduce((maxFood, currentFood) => {
    return currentFood.price > maxFood.price ? currentFood : maxFood;
  }, menu[0]);
}


// 2

const courses: Course[] = [
  {
    id: 1,
    title: "JavaScript Asoslari",
    teacher: "Anvar Aliyev",
    students: 150,
    price: 200000,
  },
  {
    id: 2,
    title: "TypeScript Chuqurlashtirilgan",
    teacher: "Shaxzod Karimov",
    students: 85,
    price: 350000,
  },
  {
    id: 3,
    title: "React va Next.js",
    teacher: "Anvar Aliyev",
    students: 210,
    price: 400000,
  },
  {
    id: 4,
    title: "HTML/CSS Boshlang'ich",
    teacher: "Dilnoza Umarova",
    students: 300,
  },
  { id: 5, title: "Full stack", teacher: "Alibek Olimov", students: 95 },
];

function showCourses(): void {
  courses.forEach((course) => {
    const narxi = course.price !== undefined ? `${course.price} so'm` : "Tekin";
    console.log(
      `${course.id}. "${course.title}" - Ustoz: ${course.teacher}, O'quvchilar: ${course.students}, Narxi: ${narxi}`
    );
  });
}

function findPopularCourses(): Course[] {
  return courses.filter((course) => course.students > 100);
}

function calculateTotalStudents(): number {
  return courses.reduce((total, course) => total + course.students, 0);
}

function findCourseByTeacher(teacher: string): Course[] {
  return courses.filter(
    (course) => course.teacher.toLowerCase() === teacher.toLowerCase()
  );
}

function getFreeCourses(): Course[] {
  return courses.filter((course) => course.price === undefined);
}



//1
let user:[string, number];
user = ["Yahyo", 34]

let user1:[string, number];
user1 = ["Yahyo", 34]

let user2: [string, number];
user2 = ["Yahyo", 34];



//2

let location: [latitude: number, longtitude: number];
location = [23,34];


//6

type Product = { name: string, quantity: number };
const product: Product = { name:"Phone", quantity: 32 }

interface Book {
  name: string, 
  author: string, 
  page: number
}


//3
type Products = { name: string, price: number, quantity: number };
const products1: Products = { name: "computer", price: 349999, quantity: 43 };
const products2: Products = { name: "clothes", price: 345, quantity: 23 };
const products3: Products = { name: "books", price: 334, quantity: 34 };

//4

let role: "admin" | "user" | "teacher"
role = "admin"
role = "user"
role = "teacher"

//5

enum Role { Pending, Success, Cancelled }
const r: Role = Role.Pending
const r1: Role = Role.Success
const r2: Role = Role.Cancelled

//7
function showData<T>(data: T): T {
  console.log(data);
  return data;
}

showData<string>("Salom TypeScript");
showData<number>(2026);
showData<boolean>(true);

//8
class Student {
  public name: string;
  public age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

const student = new Student("Ali", 20);
console.log(student.name);
console.log(student.age);

//9
class Employee {
  public readonly id: number;
  protected salary: number;
  private password: string;

  constructor(id: number, salary: number, password: string) {
    this.id = id;
    this.salary = salary;
    this.password = password;
  }
}

class Manager extends Employee {
  testProtected() {
    console.log(this.salary);
  }
}

const emp = new Employee(1, 5000, "1234");
console.log(emp.id);

//10

enum Subject {
    Math = "Matematika",
    Physics = "Fizika",
    English = "Ingliz tili"
}

type TeacherInfo<T> = {
    id: number;
    name: string;
    subject: T;
};

class Teacher {
    public readonly id: number;
    public name: string;
    protected subject: Subject;

    constructor(id: number, name: string, subject: Subject) {
        this.id = id;
        this.name = name;
        this.subject = subject;
    }

    public getSubject(): Subject {
        return this.subject;
    }
}

function printTeacherDetails<T extends Teacher>(teacher: T): TeacherInfo<Subject> {
    const info: TeacherInfo<Subject> = {
        id: teacher.id,
        name: teacher.name,
        subject: teacher.getSubject()
    };
    console.log(`${info.id} - ${info.name} - ${info.subject}`);
    return info;
}

const teacher1 = new Teacher(1, "Abdulloh", Subject.Math);
const teacher2 = new Teacher(2, "Yahyo", Subject.English);
const teacher3 = new Teacher(3, "Jasur ", Subject.Physics);

printTeacherDetails(teacher1);
printTeacherDetails(teacher2);
printTeacherDetails(teacher3);










