'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('devices', 'shortDesc', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: '',
    });

/*    await queryInterface.sequelize.query(
      `UPDATE devices SET shortDesc = '' WHERE shortDesc IS NOT NULL ;`,
    );*/
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('devices', 'shortDesc');
  },
};
