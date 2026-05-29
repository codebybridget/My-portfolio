const express = require("express")
const router = express.Router()
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

const Admin = require("../models/Admin")

const SECRET = "portfolio-secret"

/* LOGIN */

router.post("/login", async (req,res)=>{

  const {email,password} = req.body

  const admin = await Admin.findOne({email})

  if(!admin){
    return res.status(401).json({message:"Invalid email"})
  }

  const validPassword = await bcrypt.compare(password,admin.password)

  if(!validPassword){
    return res.status(401).json({message:"Invalid password"})
  }

  const token = jwt.sign(
    {id:admin._id},
    SECRET,
    {expiresIn:"1d"}
  )

  res.json({
    token
  })

})

module.exports = router