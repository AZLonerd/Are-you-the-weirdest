module.exports = {
    HOST: "localhost",
    USER: "root",
    PASSWORD: "Zyaccnn122004",
    DB: "votingapp",
    dialect: "mysql",

    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    dialectOptions: {
        ssl: {
            require: false,
            rejectUnauthorized: false,
        }
    }
}

