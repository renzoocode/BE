"use strict";

/**
 * Seeder for inserting default users into the "Users" table.
 *
 * This file defines two lifecycle methods:
 * - `up`: Runs when seeder is applied, inserting predefined users.
 * - `down`: Runs when seeder is reverted, deleting the inserted users.
 *
 * It uses bcrypt to securely hash user passwords and uuid to generate
 * unique IDs for each user record.
 */

const bcrypt = require("bcryptjs"); // Library for hashing passwords securely
const { v4: uuidv4 } = require("uuid"); // Library for generating unique UUID v4 values

module.exports = {
  /**
   * Run the seeder (inserts records).
   * This will insert a default doctor user into the Users table.
   *
   * @param {Object} queryInterface - Sequelize interface for database operations
   */
  async up(queryInterface) {
    // Hash a sample password ("password123") with bcrypt
    const hashedPassword = await bcrypt.hash("password123", 10);

    // Insert only the doctor user
    await queryInterface.bulkInsert(
      "Users",
      [
        {
          id: uuidv4(),
          username: "doctor",
          email: "doctor@example.com",
          password: hashedPassword,
          role: "doctor",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  /**
   * Revert the seeder (deletes records).
   * This will delete the doctor user inserted by the `up` method.
   *
   * @param {Object} queryInterface - Sequelize interface for database operations
   */
  async down(queryInterface) {
    // Delete only the doctor user
    await queryInterface.bulkDelete("Users", { username: "doctor" }, {});
  },
};
