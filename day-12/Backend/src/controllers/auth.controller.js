const userModel = require("../model/userModel");
const bcrypt = require("bcrypt");
const jsonwebtoken = require("jsonwebtoken");

async function registerUser(req, res) {
  const { userName, email, password } = req.body;

  const isUserAlreadyExist = await userModel.findOne({
    $or: [{ userName }, { email }],
  });

  if (isUserAlreadyExist) {
    return res.status(409).json({
      message:
        isUserAlreadyExist.email === email
          ? "Email already exist"
          : "userName already exist",
    });
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    userName,
    email,
  });

  const token = jsonwebtoken.sign(
    {
      id: user._id,
      userName: user.userName,
    },
    process.env.JSON_WEB_TOKEN,
    { expiresIn: "1d" },
  );

  res.cookie("Token", token);

  return res.status(201).json({
    message: "user registered successfully",
    user,
  });
}

async function loginUser(req, res) {
    const { userName, email, password } = req.body

    const isUserAlreadyRegistered = await userModel.findOne(
        {
            $or: 
        }
    )

}


module.exports = {
  registerUser,
  loginUser
};
