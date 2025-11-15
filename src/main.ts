console.log('#19. TypeScript homework example file')

export function sumArray(numbers: number[]): number {
  const sum: number = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0)
  return sum
}

console.log(sumArray([1, 2, 3, 4])) // Повинно вивести 10
console.log(sumArray([])) // Повинно вивести 0


export type User = {
  name: string
  age: number
  isActive: boolean
}

export function createUser(
  name: string,
  age: number,
  isActive: boolean = true
): User {
  return {
    name,
    age,
    isActive
  }
}

const newUser = createUser('Анна', 25, true)
console.log(newUser)


export enum OrderStatus {
    Pending = 'Pending',
    Shipped = 'Shipped',
    Delivered = 'Delivered',
    Cancelled = 'Cancelled'
}


export function getOrderStatus(status: OrderStatus): string {
  switch (status) {
    case OrderStatus.Pending:
      return 'Замовлення очікує на обробку';
    case OrderStatus.Shipped:
      return 'Замовлення було відправлено';
    case OrderStatus.Delivered:
      return 'Замовлення доставлено';
    case OrderStatus.Cancelled:
      return 'Замовлення скасовано';
    default:
      throw new Error('Невідомий статус замовлення');
    }
}

// Приклад виклику функції
console.log(getOrderStatus(OrderStatus.Pending))
console.log(getOrderStatus(OrderStatus.Shipped))
console.log(getOrderStatus(OrderStatus.Delivered))
console.log(getOrderStatus(OrderStatus.Cancelled))


