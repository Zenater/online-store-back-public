'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.removeColumn('devices', 'image');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.addColumn('devices', 'image', {
      type: Sequelize.STRING,
      allowNull: false,
    });
  },
};
