const express = require('express')

const { voteQuestion } = require("../Controller/Votequestion.controller")

const RandomQuestion = require("../utils/RandomQuestion")
const db = require("../models")
const Question = db.Question
const voteQuestionroute = express.Router();
const sequelize = db.sequelize;

const rateLimiter = require("../Ratelimiter")
//after user clicks next button after they see results of a vote
// this api will be called, the backend will retrive the total 
//number of questions from database and randomly pick one except for the current question

voteQuestionroute.get("/question/handlenext/:questionid", rateLimiter({ secondsWindow: 30, allowedhits: 5 }), async (req, res) => {
    try {
        const questionid = req.params.questionid;
        //select count(*) from question

        const totalquestion = await Question.count();
        console.log(totalquestion)

        if (questionid === "initial") {
            const newQuestionnum = RandomQuestion(1, totalquestion, questionid)
            console.log("wow")
            return res.json({ nextQuestion: newQuestionnum, success: true }); // ✅ return
        }

        const newQuestionnum = RandomQuestion(1, totalquestion, questionid)

        res.json({ nextQuestion: newQuestionnum, sucess: "true" })
    } catch (err) {
        console.log(err)
        console.log("error happened")
    }

})

voteQuestionroute.get("/question/:id", rateLimiter({ secondsWindow: 60, allowedhits: 10 }), async (req, res) => {
    try {
        const questionid = Number(req.params.id);
        const results = await sequelize.query(
            "SELECT * FROM questions WHERE id = :id",
            {
                replacements: { id: questionid },
                type: sequelize.QueryTypes.SELECT
            }
        );

        if (!results || results.length === 0) {
            return res.status(404).json({ message: "Cannot find question with this ID" });
        }

        res.json({ question: results[0] });
    } catch (err) {
        console.error("an error happened", err);
        res.status(500).json({ message: "Server error" });
    }
});

//add vote count to option


voteQuestionroute.post("/addvotecounttodb/:id", rateLimiter({ secondsWindow: 60, allowedhits: 10 }), async (req, res) => {
    const result = req.body.OptionAorB
    const questionid = Number(req.params.id);

    if (!result) {
        res.status(404).json({ message: "nothing sent" })
    }

    if (result === "A") {
        const results = await sequelize.query(
            "update questions set optionACount = optionACount + 1 where id = :id",
            {
                replacements: { id: questionid },
                type: sequelize.QueryTypes.UPDATE
            }
        );
        res.json({ results })
    } else if (result === "B") {
        const results = await sequelize.query(
            "update questions set optionBCount = optionBCount + 1 where id = :id",
            {
                replacements: { id: questionid },
                type: sequelize.QueryTypes.UPDATE
            }

        );
        res.json({ results })

    } else {
        res.json({ message: "did not add to the database" })
    }


})

voteQuestionroute.post("/question/ifpercentageright/:id", rateLimiter({ secondsWindow: 60, allowedhits: 10 }), async (req, res) => {
    const id = req.params.id;

    let percent = Number(req.body.percentage); // make sure it's a number
    try {
        const results = await sequelize.query(
            "SELECT * FROM questions WHERE id = :id",
            {
                replacements: { id: id },
                type: sequelize.QueryTypes.SELECT
            }
        );

        if (results.length === 0) {
            return res.status(404).json({ message: "Question not found" });
        }

        const optionACount = results[0].optionACount;
        const optionBCount = results[0].optionBCount;
        const totalvotes = optionACount + optionBCount;

        if (totalvotes === 0) {
            return res.status(400).json({ message: "No votes yet" });
        }

        let optionAPercentage = Math.round((optionACount / totalvotes) * 100);
        let optionBPercentage = 100 - optionAPercentage;

        // figure out which is less
        let whichoneisLess, lesspercentage;
        if (optionBCount < optionACount) {
            whichoneisLess = "B";
            lesspercentage = optionBPercentage;
        } else if (optionACount < optionBCount) {
            whichoneisLess = "A";
            lesspercentage = optionAPercentage;
        } else {
            whichoneisLess = "equal";
            lesspercentage = optionAPercentage;
        }
        if (percent >= lesspercentage - 3 && percent <= lesspercentage + 3) {
            res.json({ message: "Your answer is within 3%!", lesspercentage });
        } else {
            res.json({ message: "Your answer is NOT within 3%", lesspercentage });
        }

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error happened" });
    }
});





module.exports = voteQuestionroute