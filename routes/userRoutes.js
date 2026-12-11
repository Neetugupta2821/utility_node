const express = require('express');
const router =express.Router();
const {handelcreateuser,handleloginUser,handlelogoutUser} =require('../controller/Usercontroller');
const {productcreate,getAllProducts,getProductById,UpdateProduct} = require('../controller/Productcontroller');
const { model } = require('mongoose');
const {category} = require('../controller/Categorycontroller');
const {Cartcontroller} =require ('../controller/Cartcontroller')
const {authmiddleware} =require('../middleware/authMiddleware')
 
router.post('/createuser',handelcreateuser)
router.post('/loginuser',handleloginUser)
router.post('/logoutuser',handlelogoutUser)
router.post('/product',productcreate)
router.post('/category',category)
router.get('/getAllProducts',getAllProducts)
router.get('/getProductById/:id',getProductById)
router.put('/updateProduct/:id',UpdateProduct)
router.post('/cart/items', authmiddleware, Cartcontroller);
module.exports =router;