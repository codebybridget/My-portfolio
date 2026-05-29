const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const Admin = require("./models/Admin")

require("dotenv").config()

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err))

async function createAdmin() {

  try {

    const existingAdmin = await Admin.findOne({
      email: "admin@portfolio.com"
    })

    if (existingAdmin) {
      console.log("Admin already exists")
      process.exit()
    }

    const hashedPassword = await bcrypt.hash("admin123", 10)

    const admin = new Admin({
      email: "admin@portfolio.com",
      password: hashedPassword
    })

    await admin.save()

    console.log("Admin created successfully")

    process.exit()

  } catch (error) {

    console.error(error)

    process.exit(1)

  }

}

createAdmin()