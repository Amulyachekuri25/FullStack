const express=require("express")
const router=express.Router()

const {createOrder} =require("../controllers/order.controller")
const {getOrders} =require("../controllers/order.controller")
const {getOrderById,updateOrder,deleteOrder} =require("../controllers/Order.controller")
router.post("/",createOrder);
router.get("/",getOrders);
router.get("/:id",getOrderById);
router.put("/:id",updateOrder);
router.delete("/:id",deleteOrder);
module.exports=router;
