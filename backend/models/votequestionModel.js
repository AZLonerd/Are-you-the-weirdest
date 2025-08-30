module.exports = (sequelize, DataTypes) => {
    const Question = sequelize.define("Question", {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true,
            autoIncrement: true,
            unique: true
        },
        text: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        optionA: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        optionB: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        optionACount: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        optionBCount: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },

    }, {
        timestamps: true
    });



    return Question;
};

