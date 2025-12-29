import { getAllUsers } from "../usersDAL"

const validateuser = async (req, res, next) => {
    if ((req.body.username) && (req.body.password)) {
        const users = await getAllUsers()
        const user = users.find(user => user.username === req.body.username && user.password === req.body.password)
        if (user) {
            try {
                res.json({ massege: "Login successful" })
            } catch (error) {
                res.status().json({error})
            }
        }
        else {
            res.json({ massege: "Wrong username or password"  })
        }
    }
    else res.sendStatus(400)
}

const validateuserToNext = async (req, res, next) => {
    if ((req.body.username) && (req.body.password)) {
        const users = await getAllUsers()
        const user = users.find(user => user.username === req.body.username && user.password === req.body.password)
        if (user) {
            try {
                next()
            } catch (error) {
                res.status().json({error})
            }
        }
        else res.sendStatus(401)
    }
    else res.sendStatus(400)
}

const isUserExsist = async (req, res, next) => {
    const users = await getAllUsers()
    const user = users.find(user => (user.username === user.username === req.body.username))
    if (user) {
        try {
            next()
        } catch (error) {
            console.error(error);
            res.status().json({error})
        }
    }
    else res.sendStatus(404);
}

export {
    validateuserToNext,
    validateuser,
    isUserExsist
}