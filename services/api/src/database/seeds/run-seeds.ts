import dataSource from '../data-source';
import { seedUsers } from './users.seed';
import { seedProducts } from './products.seed';
import { seedOrders } from './orders.seed';

async function runSeeds(): Promise<void> {
  await dataSource.initialize();
  try {
    await seedUsers(dataSource);
    await seedProducts(dataSource);
    await seedOrders(dataSource);
  } finally {
    await dataSource.destroy();
  }
}

runSeeds().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
