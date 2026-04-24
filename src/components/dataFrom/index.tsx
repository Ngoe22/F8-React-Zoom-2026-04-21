import type {Product} from "../../utils/Types"

const productNames = [
    "Áo thun nam",
    "Áo sơ mi nữ",
    "Quần jean",
    "Giày thể thao",
    "Dép sandal",
    "Túi xách",
    "Balo du lịch",
    "Mũ lưỡi trai",
    "Đồng hồ",
    "Kính mát",
    "Áo khoác",
    "Váy dài",
    "Quần short",
];

const statuses: Product["status"][] = ["success", "pending", "cancel"];

function randomDate() {
    const start = new Date(2026, 3, 1).getTime();
    const end = Date.now();

    return  new Date(start + Math.random() * (end - start)).getTime();
}

function randomPrice() {
    return Math.floor(Math.random() * 900000) + 100000;
}

function randomName() {
    const base = productNames[Math.floor(Math.random() * productNames.length)];
    const suffix = Math.floor(Math.random() * 1000);
    return `${base} ${suffix}`;
}

function randomStatus(): Product["status"] {
    return statuses[Math.floor(Math.random() * statuses.length)];
}

function getProducts(n: number): Product[] {
    return Array.from({ length: n }, (_, i) => ({
        id: i + 1,
        name: randomName(),
        timeStamp: randomDate(),
        price: randomPrice(),
        status: randomStatus(),
    }));
}

export default  getProducts