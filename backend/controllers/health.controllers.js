


const healthCheck = (req,res)=>{

    res.status(200).json({
        status: "OK",
    message: "SkillSync Backend is running ",
    });
};

module.exports = healthCheck;