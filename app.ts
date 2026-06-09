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