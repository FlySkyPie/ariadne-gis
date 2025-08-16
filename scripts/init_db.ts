import createDb from 'knex';
import fs from 'fs';

/**
 * Check if database file and tables exist before creating schemas
 */
export const init_db = async (filename: string) => {
    // Check if database file exists
    const fileExists = fs.existsSync(filename);
    
    const knex = createDb({
        client: 'better-sqlite3',
        connection: {
            filename,
        },
        useNullAsDefault: true,
    });

    // Helper function to check if a table exists
    const tableExists = async (tableName: string): Promise<boolean> => {
        if (!fileExists) return false;
        try {
            return await knex.schema.hasTable(tableName);
        } catch (error) {
            return false;
        }
    };

    // Create districts table if it doesn't exist
    if (!(await tableExists('districts'))) {
        await knex.schema.createTable('districts', function (table) {
            table.increments();
            table.string('name');
        });
    }

    // Create squads table if it doesn't exist
    if (!(await tableExists('squads'))) {
        await knex.schema.createTable('squads', function (table) {
            table.increments();
            table.string('name');
        });
    }

    // Create villages table if it doesn't exist
    if (!(await tableExists('villages'))) {
        await knex.schema.createTable('villages', function (table) {
            table.increments();
            table.string('name');
        });
    }

    // Create bureau_codes table if it doesn't exist
    if (!(await tableExists('bureau_codes'))) {
        await knex.schema.createTable('bureau_codes', function (table) {
            table.increments();
            table.string('name');
        });
    }

    // Create vehicles table if it doesn't exist
    if (!(await tableExists('vehicles'))) {
        await knex.schema.createTable('vehicles', function (table) {
            table.increments();
            table.string('name');
        });
    }

    // Create paths table if it doesn't exist
    if (!(await tableExists('paths'))) {
        await knex.schema.createTable('paths', function (table) {
            table.increments();
            table.string('name');
        });
    }

    // Create sites table if it doesn't exist
    if (!(await tableExists('sites'))) {
        await knex.schema.createTable('sites', function (table) {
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
            table.foreign('squad_id').references('id').inTable('squads').onDelete('CASCADE');
            table.foreign('bureau_code_id').references('id').inTable('bureau_codes').onDelete('CASCADE');
            table.foreign('vehicle_id').references('id').inTable('vehicles').onDelete('CASCADE');
            table.foreign('path_id').references('id').inTable('paths').onDelete('CASCADE');
        });
    }

    await knex.destroy();
};
