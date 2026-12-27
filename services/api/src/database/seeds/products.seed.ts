import { DataSource } from 'typeorm';
import { Product } from '../../products/product.entity';

const productsData: Array<Pick<Product, 'name' | 'code'>> = [
  { name: 'Laptop Pro 14', code: 'PRD-001' },
  { name: 'Wireless Mouse', code: 'PRD-002' },
  { name: 'Mechanical Keyboard', code: 'PRD-003' },
  { name: '27-inch Monitor', code: 'PRD-004' },
  { name: 'USB-C Docking Station', code: 'PRD-005' },
  { name: 'Noise Cancelling Headphones', code: 'PRD-006' },
  { name: 'HD Webcam', code: 'PRD-007' },
  { name: 'External SSD 1TB', code: 'PRD-008' },
  { name: 'Desk Lamp LED', code: 'PRD-009' },
  { name: 'Laptop Stand', code: 'PRD-010' },
];

export async function seedProducts(dataSource: DataSource): Promise<void> {
  await dataSource
    .createQueryBuilder()
    .insert()
    .into(Product)
    .values(productsData)
    .orIgnore()
    .execute();

  console.log(`Seeded products (${productsData.length} records)`);
}
