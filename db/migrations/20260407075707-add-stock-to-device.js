'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('devices', 'stock', {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0,
    });
    await queryInterface.sequelize.query(`
      ALTER TABLE devices
      ADD CONSTRAINT check_stock_non_negative
      CHECK (stock >= 0)
    `);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('devices', 'stock');
  },
};
