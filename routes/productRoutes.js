const express = require('express')
const router = express.Router()
const {addProduct ,updateProduct,getOneProduct,deleteProduct,getProductsBySearchQuery,getAllProduct,getProductBySlug,bestSeller,getProductsForSubCategory} = require('../controllers/productController')
const {upload} = require('../midleware/upload')
const {authorize} = require('../midleware/role');
const { authenticate } = require('../midleware/authanticate');

router.post('/', upload.single('img'),addProduct )
router.patch('/:id', upload.single('img'),updateProduct )
router.get('/',getAllProduct )
router.get('/subcategory/:id',getProductsForSubCategory )
router.get('/bestseller',bestSeller )
router.get('/search',getProductsBySearchQuery )
router.get('/:slug',getProductBySlug )
router.delete('/:id' ,authenticate ,authorize('admin'), deleteProduct )



module.exports = router