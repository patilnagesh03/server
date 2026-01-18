const sequelize = require("../config/sequelize.config");
const FEES_SLAB = require("../models/fees_slab.model");
const FEES = require("../models/fees.model");
const USER = require("../models/user.model");
const { Where } = require("sequelize/lib/utils");

// FUNCTION/QUIRY TO FETCH ALL THE FEES SLAB FROM FEES_SLAB TABLE.

const getFeesSlab = async (req, res) => {
  try {
    const feesSlab = await FEES_SLAB.findAll();
    res.status(200).json(feesSlab);
  } catch (error) {
    console.error("Error fetching fees slab:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// FUNCTION/QUIRY TO CREATE FEES.

const createFeesPayment = async (req, res) => {
  try {
    const fees_slab_amt = req.body.fees_slab;
    // console.log("Fee slab amt", fees_slab_amt);

    const name = req.body.user_id;
    // 1️⃣ Fetch slab ID from amount
    const slab = await FEES_SLAB.findOne({
      where: { fees_slab_amt },
    });

    const user = await USER.findOne({
      where: { name },
    });

    if (!slab || !user) {
      return res.status(400).json({
        error: "Invalid fees slab amount",
      });
    }

    const fees_slab_id = slab.fees_slab_id;
    const uid = user.user_id;

    // 3️⃣ Insert into fees_management
    const payment = await FEES.create({
      user_id: uid,
      fees_slab_id: fees_slab_id,
      fee_concession: req.body.fee_concession,
      amount_after_concession: req.body.amount_after_concession,
      amount_paid: req.body.amount_paid,
      amount_pending: req.body.amount_pending,
      payment_date: req.body.payment_date,
      description: req.body.description,
    });

    res.status(201).json(payment);
  } catch (error) {
    console.error("Create payment failed:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// QUERY TO FETCH THE FEES RECORDS
// const fetchFeesData = async (req, res) => {
//   try {
//     const [feesData] = await sequelize.query(
//       `
//       SELECT
//     fm.fee_payment_id,
//     du.name               AS user_name,
//     fs.fees_slab_amt      AS fees_slab,
//     fm.fee_concession,
//     fm.amount_after_concession,
//     fm.amount_paid,
//     fm.amount_pending,
//     fm.payment_date,
//     fm.description
// FROM fees_management fm
// JOIN demo_users du
//     ON du.user_id = fm.user_id
// JOIN fees_slab fs
//     ON fs.fees_slab_id = fm.fees_slab_id
// ORDER BY fm.fee_payment_id DESC;

//       `
//     );
//     res.status(200).json(feesData);
//   } catch (error) {
//     console.error("Error fetching fees Data:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// FETCH THE FEES RECORDS FROM THE DB.
const fetchFeesData = async (req, res) => {
  try {
    const { search = "" } = req.query;

    const [feeRows] = await sequelize.query(
      `SELECT * FROM fn_search_fees_payments(:search)`, // DB FUNCTION FOR SEARCH AND FETCH THE FEES DATA
      {
        replacements: { search },
      }
    );

    res.status(200).json(feeRows);
  } catch (error) {
    console.error("Error fetching fees records:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// UPDATE USER

const updateFeesData = async (req, res) => {
  try {
    const { id } = req.params;

    const fees_slab_amt = req.body.fees_slab;

    const name = req.body.user_id;
    const slab = await FEES_SLAB.findOne({
      where: { fees_slab_amt },
    });

    const user = await USER.findOne({
      where: { name },
    });

    if (!slab || !user) {
      return res.status(400).json({
        error: "Invalid fees slab amount",
      });
    }

    const fees_slab_id = slab.fees_slab_id;
    const uid = user.user_id;

    await FEES.update(
      {
        user_id: uid,
        fees_slab_id: fees_slab_id,
        fee_concession: req.body.fee_concession,
        amount_after_concession: req.body.amount_after_concession,
        amount_paid: req.body.amount_paid,
        amount_pending: req.body.amount_pending,
        payment_date: req.body.payment_date,
        description: req.body.description,
      },
      { where: { fee_payment_id: id } }
    );

    res.status(200).json({ message: "Fees updated successfully" });
  } catch (error) {
    console.error("Update payment failed:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//DELETE USER
const deleteFeesData = async (req, res) => {
  try {
    const { fees_ids } = req.body;

    if (!Array.isArray(fees_ids) || fees_ids.length === 0) {
      return res.status(400).json({ message: "No fees selected" });
    }

    await FEES.destroy({
      where: {
        fee_payment_id: fees_ids,
      },
    });

    res.status(200).json({ message: "Fees data deleted successfully" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  getFeesSlab,
  createFeesPayment,
  fetchFeesData,
  updateFeesData,
  deleteFeesData,
};
