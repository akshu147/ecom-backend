require("dotenv").config()
const testop = (req, res) => {
  try {
    res.cookie('chut', "a;lsdjkfas;kldjfas;lkdjfa;lskjfas;lkfjas;lkfjas;ldfjk", {
      httpOnly: false, // Allow frontend JavaScript to access
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000 // 15 minutes
    })
    console.log('i love you')
    res.status(200).json({ message: 'success' })
  } catch (err) {
    console.log(err.message)
    res.status(500).json({ message: 'something went worng' })
  }
}
module.exports = { testop }
