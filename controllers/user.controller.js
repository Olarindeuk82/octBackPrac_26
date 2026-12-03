const UserModel = require("../models/user.model");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken")
const nodemailer = require("nodemailer")
const cloudinary = require("cloudinary").v2;

// app.post("/register", )
cloudinary.config({
    api_key:process.env.CLOUD_API_KEY,
    cloud_name:process.env.CLOUD_API_NAME,
    api_secret:process.env.CLOUD_API_SECRET
})

let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.APP_MAIL,
        pass: process.env.MAIL_PASS,
    },
});

const APP_NAME = process.env.APP_NAME || "BrandForge";
const APP_URL = process.env.CLIENT_URL || "#";
const HERO_IMAGE = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMq8iPjrDQk4orGT-22mRdCPpLFhC8gpI0frvjGhadLw&s";

// Escape user input before putting it inside HTML
const escapeHtml = (str = "") =>
    String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const welcomeEmailTemplate = (firstname) => {
    const name = escapeHtml(firstname);
    const year = new Date().getFullYear();

    const features = [
        ["01", "Logo Studio", "Craft marks and wordmarks that feel unmistakably yours."],
        ["02", "Color Systems", "Build palettes that stay consistent across every touchpoint."],
        ["03", "Typography", "Pair typefaces that give your brand a clear, confident voice."],
        ["04", "Brand Guidelines", "Bring it all together in one guide your team can follow."],
    ].map(([num, title, desc]) => `
        <tr>
            <td style="padding:18px 0;border-top:1px solid #e5e5e5;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                        <td width="56" valign="top" style="font-family:'Courier New',Courier,monospace;font-size:13px;color:#999999;letter-spacing:1px;">${num}</td>
                        <td valign="top">
                            <p style="margin:0 0 4px;font-family:Helvetica,Arial,sans-serif;font-size:16px;font-weight:700;color:#000000;">${title}</p>
                            <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:22px;color:#555555;">${desc}</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>`).join("");

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to ${APP_NAME}</title>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f2f2f2;">
        <tr>
            <td align="center" style="padding:40px 16px;">
                <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;">

                    <!-- Header -->
                    <tr>
                        <td style="background-color:#000000;padding:28px 40px;">
                            <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:20px;font-weight:800;letter-spacing:6px;color:#ffffff;text-transform:uppercase;">${APP_NAME}</p>
                        </td>
                    </tr>

                    <!-- Hero image -->
                    <tr>
                        <td style="padding:0;background-color:#000000;font-size:0;line-height:0;">
                            <img src="${HERO_IMAGE}" alt="Welcome to ${APP_NAME}" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0;outline:none;text-decoration:none;filter:grayscale(100%);-webkit-filter:grayscale(100%);">
                        </td>
                    </tr>

                    <!-- Hero -->
                    <tr>
                        <td style="padding:56px 40px 40px;">
                            <p style="margin:0 0 16px;font-family:'Courier New',Courier,monospace;font-size:12px;letter-spacing:3px;color:#888888;text-transform:uppercase;">Welcome aboard</p>
                            <h1 style="margin:0 0 24px;font-family:Helvetica,Arial,sans-serif;font-size:40px;line-height:46px;font-weight:800;color:#000000;">Hello, ${name}.<br>Your brand starts here.</h1>
                            <p style="margin:0 0 16px;font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:26px;color:#333333;">
                                Thanks for joining ${APP_NAME}, the place where brand identities take shape. Whether you're building something new or refining what you already have, you now have everything you need to make your brand look and feel like you.
                            </p>
                            <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:26px;color:#333333;">
                                There's a lot to discover, so here's a look at what's waiting for you:
                            </p>
                        </td>
                    </tr>

                    <!-- Features -->
                    <tr>
                        <td style="padding:0 40px 16px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                ${features}
                                <tr><td style="border-top:1px solid #e5e5e5;font-size:0;line-height:0;">&nbsp;</td></tr>
                            </table>
                        </td>
                    </tr>

                    <!-- CTA -->
                    <tr>
                        <td align="left" style="padding:24px 40px 56px;">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td style="background-color:#000000;">
                                        <a href="${APP_URL}" target="_blank" style="display:inline-block;padding:16px 36px;font-family:Helvetica,Arial,sans-serif;font-size:14px;font-weight:700;letter-spacing:2px;color:#ffffff;text-decoration:none;text-transform:uppercase;">Start exploring &rarr;</a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Quote band -->
                    <tr>
                        <td style="background-color:#111111;padding:40px;">
                            <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:20px;line-height:30px;font-style:italic;color:#ffffff;">"A brand is not what you say it is. It's what they remember."</p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="padding:32px 40px;background-color:#fafafa;">
                            <p style="margin:0 0 8px;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:20px;color:#777777;">
                                You're receiving this because you just created an account on ${APP_NAME}. If that wasn't you, you can safely ignore this email.
                            </p>
                            <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:12px;color:#aaaaaa;letter-spacing:1px;">&copy; ${year} ${APP_NAME.toUpperCase()}. ALL RIGHTS RESERVED.</p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;
};
const registerUser = async (req, res) => {
    const { firstname, lastname, email, password, photo } = req.body
    try {
        if (!firstname || !lastname || !email || !password) {
            return res.status(400).send({
                message: "All fields are required"
            })
        }

        // Check for an existing account before uploading anything to Cloudinary
        const existingUser = await UserModel.findOne({ email })
        if (existingUser) {
            return res.status(400).send({
                message: "Account already exists"
            })
        }

        const saltround = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(password, saltround)

        // Photo is optional
        let photoData
        if (photo) {
            const image = await cloudinary.uploader.upload(photo, {
                resource_type: "image",
                folder: "users"
            })
            photoData = {
                public_id: image.public_id,
                secure_url: image.secure_url
            }
        }

        const user = await UserModel.create({
            firstname,
            lastname,
            email,
            password: hashedPassword,
            photo: photoData
         });

        const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET, { algorithm: "HS256", expiresIn: "7h" })

        let mailOptions = {
            from: `"${APP_NAME}" <${process.env.APP_MAIL}>`,
            to: email,
            // bcc: ["olarinde.uk@gmail.com", "bolumattew44@gmail.com", "aminahodun22@gmail.com", "faruqy124@gmail.com", "sikiruhmd@gmail.com", "petertoyins19@gmail.com", "kh9185197@gmail.com", "onifadjosh@gmail.com" , "daironimat@gmail.com"],
            subject: `Welcome to october work ${APP_NAME}, ${firstname}. Your brand starts here`,
            text: `Hello ${firstname},\n\nThanks for joining ${APP_NAME}, the place where brand identities take shape. There's a lot to discover: Logo Studio, Color Systems, Typography and Brand Guidelines.\n\nStart exploring: ${APP_URL}\n\nThe ${APP_NAME} Team`,
            html: welcomeEmailTemplate(firstname)
        };

        transporter.sendMail(mailOptions, function (error, info) {
            if (error) {
                console.log(error);
            } else {
                console.log('Email sent: ' + info.response);
            }
        });
        res.status(201).send({
            message: "Account registered successfully",
            data: {
                firstname,
                lastname,
                email,
                photo: user.photo,
                token
            }
        })
    } catch (error) {
        console.log(error);
        if (error.code == 11000) {
            return res.status(400).send({
                message: "Account already exists"
            })
        }
        console.log(error);

        res.status(400).send({
            message: "Account creation failed"
        })

    }
}

const loginUser = async (req, res) => {
    const { email, password } = req.body
    try {
        const isUser = await UserModel.findOne({ email }).select("+password")
        if (!isUser) {
            return res.status(404).send({
                message: "invalid credentials"
            })

            return
        }
        const isMatch = await bcryptjs.compare(password, isUser.password)
        if (!isMatch) {
            return res.status(400).send({
                message: "Invalid credentials"
            })

            return
        }
        const token = await jwt.sign({ id: isUser._id }, process.env.JWT_SECRET, { algorithm: "HS256", expiresIn: "7h" })
        res.status(200).send({
            message: "Login successful",
            data: {
                email,
                firstname: isUser.firstname,
                lastname: isUser.lastname,
                token
            }
        })

    } catch (error) {
        console.log(error);
        res.status(400).send({
            message: "Cannot login user by this time"
        })
    }
}

// app.get("/getUsers", )

const fetchUsers = async (req, res) => {
    try {
        const users = await UserModel.find()
        res.status(200).send({
            message: "Users fetched successfully",
            data: users
        })
    } catch (error) {
        console.log(error);
        res.status(400).send({
            message: "Cannot fetch users this time",

        })
    }
}

const fetchUserById = async (req, res) => {
    const { id } = req.params
    try {
        const user = await UserModel.findById(id)
        if (!user) {
            return res.status(404).send({
                message: "User does not exist"

            })
        }
        res.status(200).send({
            message: "User fetched successfully",
            data: user
        })
    } catch (error) {
        console.log(error);
        res.status(400).send({
            message: "Cannot fetch user this time"
        })
    }
}


const updateUser = async (req, res) => {
    const { id } = req.params
    const { firstname, lastname, email } = req.body
    try {
        const user = await UserModel.findByIdAndUpdate(id, { firstname, lastname, email }, { returnDocument: 'after' })
        if (!user) {
            return res.status(404).send({
                message: "User does not exist"
            })
        }
        res.status(200).send({
            message: "User updated successfully",
            data: user
        })
    } catch (error) {
        console.log(error);
        res.status(400).send({
            message: "Cannot update user this time"
        })
    }
}

const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await UserModel.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).send({
                message: "User does not exist"
            });
        }
        res.status(200).send({
            message: "User deleted successfully",
            data: user
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            message: "Cannot delete user this time"
        });
    }
};

//update and delete user from datbase(crude opeartion)

module.exports = {
    registerUser,
    fetchUsers,
    updateUser,
    deleteUser,
    loginUser,
    fetchUserById
}


