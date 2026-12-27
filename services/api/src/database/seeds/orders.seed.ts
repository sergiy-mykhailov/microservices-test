import { DataSource } from 'typeorm';
import { Order } from '../../orders/order.entity';

const ordersData: Array<Pick<Order, 'order_number' | 'name' | 'submited' | 'completed'>> = [
  { order_number: 'ORD-0001', name: 'Office Setup #1', submited: true, completed: true },
  { order_number: 'ORD-0002', name: 'Developer Kit', submited: true, completed: false },
  { order_number: 'ORD-0003', name: 'Remote Worker Bundle', submited: true, completed: true },
  { order_number: 'ORD-0004', name: 'Design Studio Gear', submited: false, completed: false },
  { order_number: 'ORD-0005', name: 'Conference Room Audio', submited: true, completed: false },
  { order_number: 'ORD-0006', name: 'QA Testing Devices', submited: false, completed: false },
  { order_number: 'ORD-0007', name: 'New Hire Starter Pack', submited: true, completed: true },
  { order_number: 'ORD-0008', name: 'Storage Upgrade', submited: true, completed: false },
  { order_number: 'ORD-0009', name: 'Lighting Replacement', submited: false, completed: false },
  { order_number: 'ORD-0010', name: 'Executive Desk Bundle', submited: true, completed: true },
];

export async function seedOrders(dataSource: DataSource): Promise<void> {
  await dataSource
    .createQueryBuilder()
    .insert()
    .into(Order)
    .values(ordersData)
    .orIgnore()
    .execute();

  console.log(`Seeded orders (${ordersData.length} records)`);
}
