module.exports = (sequelize, DataTypes) => {
    const Like = sequelize.define("Like", {
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            default: null,
        },
        commentId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    }, {
        timestamps: true,

    });



    return Like;
};
