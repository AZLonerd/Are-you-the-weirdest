'use strict';

//npx sequelize-cli db:seed:all
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Questions', [
      {
        text: "Do you prefer cats or dogs?",
        optionA: "Cats",
        optionB: "Dogs",
        optionACount: 0,
        optionBCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        text: "Coffee or Tea?",
        optionA: "Coffee",
        optionB: "Tea",
        optionACount: 0,
        optionBCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        text: "Summer or Winter?",
        optionA: "Summer",
        optionB: "Winter",
        optionACount: 0,
        optionBCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Questions', null, {});
  }
};
