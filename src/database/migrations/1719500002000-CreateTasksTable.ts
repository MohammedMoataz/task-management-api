import { MigrationInterface, QueryRunner, Table, TableForeignKey, TableIndex } from 'typeorm';

export class CreateTasksTable1719500002000 implements MigrationInterface {
  name = 'CreateTasksTable1719500002000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'tasks',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true, default: 'uuid_generate_v4()' },
          { name: 'title', type: 'varchar', isNullable: false },
          { name: 'description', type: 'text', isNullable: true },
          { name: 'status', type: 'enum', enum: ['pending', 'in_progress', 'done'], isNullable: false, default: "'pending'" },
          { name: 'priority', type: 'enum', enum: ['low', 'medium', 'high'], isNullable: false, default: "'medium'" },
          { name: 'due_date', type: 'timestamp', isNullable: true },
          { name: 'project_id', type: 'uuid', isNullable: false },
          { name: 'created_at', type: 'timestamp', isNullable: false, default: 'now()' },
          { name: 'updated_at', type: 'timestamp', isNullable: false, default: 'now()' },
        ],
      }),
      true,
    );
    await queryRunner.createForeignKey(
      'tasks',
      new TableForeignKey({
        name: 'FK_tasks_project',
        columnNames: ['project_id'],
        referencedTableName: 'projects',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
    await queryRunner.createIndex('tasks', new TableIndex({ name: 'IDX_tasks_project_id', columnNames: ['project_id'] }));
    await queryRunner.createIndex('tasks', new TableIndex({ name: 'IDX_tasks_status', columnNames: ['status'] }));
    await queryRunner.createIndex('tasks', new TableIndex({ name: 'IDX_tasks_priority', columnNames: ['priority'] }));
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropIndex('tasks', 'IDX_tasks_priority');
    await queryRunner.dropIndex('tasks', 'IDX_tasks_status');
    await queryRunner.dropIndex('tasks', 'IDX_tasks_project_id');
    await queryRunner.dropForeignKey('tasks', 'FK_tasks_project');
    await queryRunner.dropTable('tasks', true);
  }
}
