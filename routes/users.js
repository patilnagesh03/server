var express = require("express");
var router = express.Router();
var cors = require("cors");
var userController = require("../controller/user_controller");

/* GET users listing. */
router.use(cors());

router.post("/createUser", userController.createUser);
router.get("/getRole", userController.getRole);
router.get("/getUsersData", userController.getUsersData);
router.put("/updateUser/:id", userController.updateUser);
router.delete("/deleteUser", userController.deleteUsers);
module.exports = router;
