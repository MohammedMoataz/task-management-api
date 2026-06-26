import { MigrationInterface, QueryRunner, Table, TableForeignKey, TableIndex } from 'typeorm';

export class CreateProjectsTable1719500001000 implements MigrationInterface {
  name = 'CreateProjectsTable1719500001000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'projects',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true, default: 'uuid_generate_v4()' },
          { name: 'title', type: 'varchar', isNullable: false },
          { name: 'description', type: 'text', isNullable: true },
          { name: 'status', type: 'enum', enum: ['active', 'archived', 'completed'], isNullable: false, default: "'active'" },
          { name: 'owner_id', type: 'uuid', isNullable: false },
          { name: 'created_at', type: 'timestamp', isNullable: false, default: 'now()' },
          { name: 'updated_at', type: 'timestamp', isNullable: false, default: 'now()' },
        ],
      }),
      true,
    );
    await queryRunner.createForeignKey(
      'projects',
      new TableForeignKey({
        name: 'FK_projects_owner',
        columnNames: ['owner_id'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
    await queryRunner.createIndex('projects', new TableIndex({ name: 'IDX_projects_owner_id', columnNames: ['owner_id'] }));
    await queryRunner.createIndex('projects', new TableIndex({ name: 'IDX_projects_status', columnNames: ['status'] }));
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropIndex('projects', 'IDX_projects_status');
    await queryRunner.dropIndex('projects', 'IDX_projects_owner_id');
    await queryRunner.dropForeignKey('projects', 'FK_projects_owner');
    await queryRunner.dropTable('projects', true);
  }
}
