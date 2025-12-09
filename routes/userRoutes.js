const express = require('express')
const router = express.Router()
const {addUser,getAllUsers} = require('../controllers/userController')
const {authorize} = require('../midleware/role')
const {authenticate} = require('../midleware/authanticate')


router.post('/',express.urlencoded(),addUser('user'))
// router.post('/addAdmin', authenticate,addUser('admin'))
router.get('/',authorize('admin') ,authenticate,getAllUsers)

module.exports = router