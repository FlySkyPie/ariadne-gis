import createDb from 'knex';

/**
 * @todo Add case handler to check file and tables before run schemas
 */
export const init_db = async (filename: string) => {
    const kenx = createDb({
        client: 'better-sqlite3',
        connection: {
            filename,
        },
        useNullAsDefault: true,
    });

    await kenx.schema.createTable('districts', function (table) {
        table.increments();
        table.string('name');
    });

    await kenx.schema.createTable('squads', function (table) {
        table.increments();
        table.string('name');
    });

    await kenx.schema.createTable('villages', function (table) {
        table.increments();
        table.string('name');
    });

    await kenx.schema.createTable('bureau_codes', function (table) {
        table.increments();
        table.string('name');
    });

    await kenx.schema.createTable('vehicles', function (table) {
        table.increments();
        table.string('name');
    });

    await kenx.schema.createTable('paths', function (table) {
        table.increments();
        table.string('name');
    });

    await kenx.schema.createTable('sites', function (table) {
        table.increments();

        table.integer('district_id').unsigned().notNullable();
        table.integer('village_id').unsigned().notNullable();
        table.integer('squad_id').unsigned().notNullable();
        table.integer('bureau_code_id').unsigned().notNullable();
        table.integer('vehicle_id').unsigned().notNullable();
        table.integer('path_id').unsigned().notNullable();

        table.integer('trip');
        table.string('arrival_time');
        table.string('departure_time');
        table.string('address');
        table.float('longitude');
        table.float('latitude');

        table.foreign('district_id').references('id').inTable('districts').onDelete('CASCADE');
        table.foreign('village_id').references('id').inTable('villages').onDelete('CASCADE');
        table.foreign('squad_id').references('id').inTable('villages').onDelete('CASCADE');
        table.foreign('bureau_code_id').references('id').inTable('bureau_codes').onDelete('CASCADE');
        table.foreign('vehicle_id').references('id').inTable('vehicles').onDelete('CASCADE');
        table.foreign('path_id').references('id').inTable('paths').onDelete('CASCADE');
    });

    await kenx.destroy();
};
