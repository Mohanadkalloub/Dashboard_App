export interface IProduct {
  id: number;
  name: string;
  status: "Active" | "Inactive";
}

export const productsData: IProduct[] = [
  {
    id: 1,
    name: "Website Redesign",
    status: "Active",
  },
  {
    id: 2,
    name: "Mobile App",
    status: "Inactive",
  },
];
