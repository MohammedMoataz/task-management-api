import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateUsersTable1719500000000 implements MigrationInterface {
  name = 'CreateUsersTable1719500000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'users',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true, default: 'uuid_generate_v4()' },
          { name: 'name', type: 'varchar', isNullable: false },
          { name: 'email', type: 'varchar', isNullable: false },
          { name: 'password_hash', type: 'varchar', isNullable: false },
          { name: 'role', type: 'enum', enum: ['admin', 'member'], isNullable: false, default: "'member'" },
          { name: 'created_at', type: 'timestamp', isNullable: false, default: 'now()' },
          { name: 'updated_at', type: 'timestamp', isNullable: false, default: 'now()' },
        ],
        uniques: [{ name: 'UQ_users_email', columnNames: ['email'] }],
      }),
      true,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('users', true);
  }
}
