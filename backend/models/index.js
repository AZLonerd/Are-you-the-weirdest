const dbConfig = require("../config/dbConfig.js");
const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize(
    dbConfig.DB,
    dbConfig.USER,
    dbConfig.PASSWORD,
    {
        host: dbConfig.HOST,
        dialect: dbConfig.dialect,
        operatorsAliases: false,
        pool: {
            max: dbConfig.pool.max,
            min: dbConfig.pool.min,
            acquire: dbConfig.pool.acquire,
            idle: dbConfig.pool.idle,
        },
    }
);


sequelize
    .authenticate()
    .then(() => console.log("Database connected..."))
    .catch((err) => console.log("Connection error: ", err));

const db = {};


db.User = require("./userModel.js")(sequelize, DataTypes);
db.Question = require("./votequestionModel.js")(sequelize, DataTypes);
db.Comment = require("./commentsModel.js")(sequelize, DataTypes);
db.Like = require("./likeModel.js")(sequelize, DataTypes);


db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Optional sync
// db.sequelize.sync({ force: true }).then(() => {
//   console.log("Re-sync done");
// });

db.Comment.belongsTo(db.User, {
    foreignKey: "userId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
});

db.User.hasMany(db.Comment, {
    foreignKey: "userId"
});

db.Comment.belongsTo(db.Question, {
    foreignKey: "questionId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
});

db.Question.hasMany(db.Comment, {
    foreignKey: "questionId"
});

db.Comment.belongsTo(db.Comment, {
    as: "parent",
    foreignKey: "parentId",
    onDelete: "SET NULL",
    onUpdate: "CASCADE"
});

db.Comment.hasMany(db.Comment, {
    as: "replies",
    foreignKey: "parentId",
    onUpdate: "CASCADE"
});

db.Like.belongsTo(db.User, {
    foreignKey: 'userId',
    onUpdate: "CASCADE"
});

db.Like.belongsTo(db.Comment, {
    foreignKey: 'commentId',
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
});

db.User.hasMany(db.Like, {
    foreignKey: "userId"
});

module.exports = db;
