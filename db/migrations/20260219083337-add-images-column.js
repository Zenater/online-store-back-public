'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('devices', 'images', {
      type: Sequelize.ARRAY(Sequelize.STRING),
      allowNull: true,
    })

    await queryInterface.sequelize.query(
      `UPDATE devices SET images = '{}' WHERE images IS NULL;`
    )
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('devices', 'images')
  }
}
