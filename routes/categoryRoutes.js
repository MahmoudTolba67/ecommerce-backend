const express = require('express')
const router = express.Router()
const {upload} = require('../midleware/upload')
const {addCategory,getAllCategory,deleteCategory} = require('../controllers/categoryController')
const {authorize} = require('../midleware/role')
const {authenticate} = require('../midleware/authanticate')

router.post('/', upload.single('img') ,addCategory)
router.delete('/:id',deleteCategory)
router.get('/',getAllCategory)

module.exports = router