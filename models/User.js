const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  name: {
    type: String,
    maxlength: 50,
  },
  eamil: {
    type: String,
    trim: true, // trim : 스페이스를 없애주는 역할
    unique: 1,
  },
  password: {
    type: String,
    maxlength: 50,
  },
  role: {
    type: Number,
    default: 0,
  },
  image: String,
  token: {
    type: String,
  },
  tokenExp: {
    // token을 사용할 수 있는 기간
    type: Number,
  },
});

const User = mongoose.model("User", userSchema);

module.exports = { User };
