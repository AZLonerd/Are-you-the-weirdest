"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert("Users", [
      {
        id: 1,
        username: "alice",
        passwordHash: "hashed_pw1",
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        username: "bob",
        passwordHash: "hashed_pw2",
        isVerified: false,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Users", null, {});
  }
};
