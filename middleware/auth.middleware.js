const jwt = require("jsonwebtoken")
const verifyAuth = async (req, res, next) => {
    const token = req.headers["authorization"]?.split(" ")[1] ? req.headers["authorization"]?.split(" ")[1] : req.headers["authorization"]?.split(" ")[0]
    try {
      const User =  await jwt.verify(token, process.env.JWT_SECRET, function(err,decoded){
        console.log(token);
        
             if (err){
                console.log(err)
                res.status(401).send({
                    message:"User Unautorized!"
                })
                return
            }
            req.user = decoded;
            console.log(decoded);
            next();
            
        });
    } catch (error) {
        console.log(error);

        res.status(401).send({
            message:"User Unauthorized!",
        })

     }
};
module.exports=verifyAuth