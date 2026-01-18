var express = require("express");
var router = express.Router();
var cors = require("cors");
var feesController = require("../controller/fees_controller");

router.use(cors());

router.get("/getFeesSlab", feesController.get_Fees_Slab);
router.post("/createFeesPayment", feesController.create_Fees_Payment);
router.get("/getFeesData", feesController.fetch_Fees_Data);
router.put("/updateFeesPayment/:id", feesController.update_Fees);
router.delete("/deleteFeesData", feesController.delete_Fees);

module.exports = router;
