import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport(
    {
        secure: true,
        host : "smtp.gmail.com",
        port: 465,
        auth : {
            user: process.env.MAIL,
            pass: process.env.APP_PASSWORD 
        }
    }
);

export default transporter;