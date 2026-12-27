import { DataSource } from 'typeorm';
import { User } from '../../users/user.entity';

const usersData: Array<Pick<User, 'first_name' | 'last_name' | 'email'>> = [
  { first_name: 'Olena', last_name: 'Kovalenko', email: 'olena.kovalenko@example.com' },
  { first_name: 'Andrii', last_name: 'Shevchenko', email: 'andrii.shevchenko@example.com' },
  { first_name: 'Iryna', last_name: 'Bondarenko', email: 'iryna.bondarenko@example.com' },
  { first_name: 'Taras', last_name: 'Tkachenko', email: 'taras.tkachenko@example.com' },
  { first_name: 'Mariia', last_name: 'Kravchenko', email: 'mariia.kravchenko@example.com' },
  { first_name: 'Dmytro', last_name: 'Oliinyk', email: 'dmytro.oliinyk@example.com' },
  { first_name: 'Sofiia', last_name: 'Marchenko', email: 'sofiia.marchenko@example.com' },
  { first_name: 'Maksym', last_name: 'Melnyk', email: 'maksym.melnyk@example.com' },
  { first_name: 'Kateryna', last_name: 'Polishchuk', email: 'kateryna.polishchuk@example.com' },
  { first_name: 'Viktor', last_name: 'Lysenko', email: 'viktor.lysenko@example.com' },
];

export async function seedUsers(dataSource: DataSource): Promise<void> {
  await dataSource
    .createQueryBuilder()
    .insert()
    .into(User)
    .values(usersData)
    .orIgnore()
    .execute();

  console.log(`Seeded users (${usersData.length} records)`);
}
