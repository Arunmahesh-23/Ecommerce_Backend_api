const asyncHandler = require('express-async-handler');
const Otp = require('../models/Otp');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const sendEmail = require('../utils/sendEmail');

const sendOtp = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) throw new Error('No user found with that email');

  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await Otp.deleteMany({ email });
  await Otp.create({ email, code, expiresAt });

  const html = `<h2>Your Stackly password reset code is ${code}</h2><p>This code will expire in 10 minutes.</p>`;
  await sendEmail(email, 'Stackly Password Reset Code', html);

  res.json({ message: 'OTP sent successfully' });
});

const verifyOtp = asyncHandler(async (req, res) => {
  const { email, code } = req.body;
  const otp = await Otp.findOne({ email, code });

  if (!otp) throw new Error('Invalid OTP');
  if (otp.expiresAt < Date.now()) throw new Error('OTP expired');

  otp.verified = true;
  await otp.save();
  res.json({ message: 'OTP verified' });
});

const resetPassword = asyncHandler(async (req, res) => {
  const { email, password, confirmPassword } = req.body;
  if (password !== confirmPassword) throw new Error('Passwords do not match');

  const otp = await Otp.findOne({ email, verified: true });
  if (!otp) throw new Error('OTP not verified');

  const user = await User.findOne({ email });
  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(password, salt);
  await user.save();

  await Otp.deleteMany({ email });

  res.json({ message: 'Password reset successful' });
});

module.exports = { sendOtp, verifyOtp, resetPassword };