const nodemailer = require("nodemailer")

const mailSender = async (email, title, body) => {
  try {
    const port = Number(process.env.MAIL_PORT) || 587
    let transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port,
      secure: port === 465,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    })

    let info = await transporter.sendMail({
      from: `"SkillCrafters" <${process.env.MAIL_USER}>`, // sender address
      to: `${email}`, // list of receivers
      subject: `${title}`, // Subject line
      html: `${body}`, // html body
    })
    console.log(info.response)
    return info
  } catch (error) {
    console.log("Mail send error:", error.message)
    throw error
  }
}

module.exports = mailSender
