"use strict";

// Run with: npx sequelize-cli db:seed:all
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert("Comments", [
      {
        content: "I love dogs!",
        likecount: 2,
        parentid: null,
        userid: 1,
        questionid: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        content: "Cats are better",
        likecount: 1,
        parentid: 1,
        userid: 2,
        questionid: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        content: "bruhhh",
        likecount: 1,
        parentid: 1,
        userid: 2,
        questionid: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("Comments", null, {});
  }
};
