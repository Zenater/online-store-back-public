'use strict';

const { DataType } = require('sequelize-typescript');
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('devices', 'description', {
      type: Sequelize.TEXT('long'),
      allowNull: true,
    })

    await queryInterface.sequelize.query(
      `UPDATE devices SET description = '' WHERE description IS NULL;`
    )
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('devices', 'description');
  }
};
