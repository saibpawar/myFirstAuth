import apiError from "../../common/utility/apiError.js"
import User from "./user.model.js"
import transporter from "../../common/mails/transporter.js"
import * as mailTemplate from "../../common/mails/templates.js"
import bcrypt from "bcryptjs"
import * as jwt from "../../common/jwt/jwt.js"

const register = async function({fname , lname, email, phone, role, password})
{
    const userByEmail = await User.findOne({email});
    const userByPhone = await User.findOne({phone});

    if(userByEmail)
    {
        throw apiError.conflict("Email already exists...");
    }
    if(userByPhone)
    {
        throw apiError.conflict("Phone no. already exists...");
    }

    const newPass = await bcrypt.hash(password, 12);

    const user = await User.create(
        {
            fname,
            lname,
            email,
            phone,
            role,
            newPass
        }
    )
    // await sendWelcomeMail(user.email);
    return user;
}

// const sendWelcomeMail = async function(mailTo)
// {
//     try
//     {
//         await transporter.sendMail(
//             {
//                 from : process.env.MAIL,
//                 to : mailTo,
//                 subject : "welcome mail",
//                 text : mailTemplate.welcomeMail
//             }
//         );
//         console.log("mail send successfully !!!");
//     }
//     catch(e) 
//     {
//         console.log(e);
//         console.log(`${process.env.MAIL}   ${process.env.APP_PASSWORD}`);
//     }
// }



const loginService = async function(user)
{
    const userByEmail = await User.findOne({email: user.email}).select("+password");

    if(!user)
    {
        throw apiError.unauthorized("email or password is wrong");
    }
    
    const isCorrect = await bcrypt.compare(user.password, userByEmail.password);
    
    if(!isCorrect)
    {
        throw apiError.unauthorized("email or password is wrong");
    }
    else
    {
        const accessToken = jwt.createAccessToken({id: userByEmail._id, role: userByEmail.role});
        const refreshToken = jwt.createRefreshToken({id: userByEmail._id, role: userByEmail.role});

        userByEmail["refreshToken"] = refreshToken;
        userByEmail.save();

        return {accessToken, refreshToken};
    }
}


export {register, loginService};