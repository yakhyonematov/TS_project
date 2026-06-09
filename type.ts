export interface Food {
  id: number;
  name: string;
  price: number;
  category: string;
  available: boolean;
}


export interface Course {
  id: number;
  title: string;
  teacher: string;
  students: number;
  price?: number;
}