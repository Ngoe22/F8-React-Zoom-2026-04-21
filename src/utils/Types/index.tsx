interface Product   {
    id: number;
    name: string;
    timeStamp: number;
    price: number;
    status: "success" | "pending" | "cancel";
    [key: string]: string | number;
}

export type {Product}