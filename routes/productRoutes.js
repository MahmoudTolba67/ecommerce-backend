const express = require('express')
const router = express.Router()
const {addProduct ,deleteProduct,getAllProduct,getProductBySlug,getProductsForSubCategory} = require('../controllers/productController')
const {upload} = require('../midleware/upload')
const {authorize} = require('../midleware/role');
const { authenticate } = require('../midleware/authanticate');

router.post('/', upload.single('img'),addProduct )
router.get('/',getAllProduct )
router.get('/:slug',authenticate ,authorize('admin'),getProductBySlug )
router.get('/subcategory/:id',authenticate ,authorize('user'),getProductsForSubCategory )
router.delete('/:id' ,authenticate ,authorize('admin'), deleteProduct )

module.exports = router