const express=require("express");

const authController=require("../controllers/auth.controller");

const router=express.Router();

/*POST-> route:  /api/auth/register */ 
router.post("/register",authController.userRegisterController)



/*POST-> route:  /api/auth/login */ 
router.post("/login",authController.userLoginController)



module.exports=router;