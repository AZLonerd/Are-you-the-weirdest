"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert("Likes", [
      {
        id: 1,
        commentId: 2,
        userId: 1, // ✅ Add this
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        commentId: 1,
        userId: 2, // ✅ Add this
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Likes", null, {});
  }
};

