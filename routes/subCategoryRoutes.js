const express = require('express')
const router = express.Router()
const {addSubCategory,deleteSubCategory,getAllSubCategory,getSubCategorysForCategory,getOneSubCategory,updateSubCategory} = require('../controllers/subCategoryController')
const {upload} = require('../midleware/upload')
const { authenticate } = require('../midleware/authanticate')
const { authorize } = require('../midleware/role')

router.post('/' ,upload.single('img')  , addSubCategory)
router.delete('/:id' ,deleteSubCategory)
router.get('/',getAllSubCategory)
router.get('/:id',getOneSubCategory)
router.patch('/:id',upload.single('img'),updateSubCategory)
router.get('/category/:id',getSubCategorysForCategory)
module.exports = router 