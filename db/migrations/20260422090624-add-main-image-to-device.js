'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      await queryInterface.addColumn('devices', 'mainImageId', {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'device_images',
          key: 'id',
        },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      });
    } catch (e) {
      throw new Error(e.message);
    }
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('devices', 'mainImageId');
  },
};
