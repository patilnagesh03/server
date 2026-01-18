const ROLE = require("../models/role.model");
const USER = require("../models/user.model");
const sequelize = require("../config/sequelize.config");

// FUNCTION/QUIRY TO FETCH ALL THE ROLES FROM ROLE TABLE.

const getRole = async (req, res) => {
  try {
    const roles = await ROLE.findAll();
    res.status(200).json(roles);
  } catch (error) {
    console.error("Error fetching roles:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// FUNCTION/QUERY TO CREATE A USER/INSTANCE.

const createUser = async (req, res) => {
  try {
    const existingUser = await USER.findOne({
      where: { email_id: req.body.email },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const role_name = req.body.role_id;
    const role_record = await ROLE.findOne({
      where: { role_name },
    });

    const role_id = role_record.role_id;

    const user = await USER.create({
      name: req.body.name,
      dob: req.body.dob,
      role_id: role_id,
      contact: req.body.contact,
      email_id: req.body.email,
    });

    return res.status(201).json({
      success: true,
      data: { user },
    });
  } catch (error) {
    console.error("Create User Error:", error);
  }
};

// FUNTION/QUERY TO FETCH A DATA FROM ONE/SINGLE TABLES

// const getUsersData = async (req, res) => {
//   try {
//     const usersData = await sequelize.query(
//       `SELECT user_id, name, role_id, email_id, contact FROM demo_users`
//     );
//     // const usersData = await USER.findAll();
//     res.status(200).json(usersData);
//   } catch (error) {
//     console.error("Error fetching departments:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// FUNTION/QUERY TO FETCH A DATA FROM TWO DIFFERENT TABLES

// const getUsersData = async (req, res) => {
//   try {
//     const [rows] = await sequelize.query(
//       // `SELECT user_id, name, role_id, email_id, contact FROM demo_users`
//       ` SELECT
//   u.user_id,
//   u.name,
//   u.role_id,
//   u.dob,
//   r.role_name,
//   u.email_id,
//   u.contact
// FROM demo_users u
// LEFT JOIN role r
//   ON u.role_id = r.role_id;`
//     );

//     res.status(200).json(rows); // ✅ ONLY rows
//   } catch (error) {
//     console.error("Error fetching users:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// FUNCTION/QUERY TO FETCH A DATA FROM TWO DIFFERENT TABLES BASED ON SEARCH PARAM

const getUsersData = async (req, res) => {
  try {
    // const { search = "" } = req.query;

    // const query = `
    //   SELECT
    //     u.user_id,
    //     u.name,
    //     u.email_id,
    //     u.contact,
    //     u.dob,
    //     r.role_name
    //   FROM demo_users u
    //   LEFT JOIN role r ON u.role_id = r.role_id
    //   WHERE
    //     (:search = '' OR
    //      LOWER(u.name) LIKE LOWER(:searchLike) OR
    //      LOWER(u.email_id) LIKE LOWER(:searchLike) OR
    //      LOWER(r.role_name) LIKE LOWER(:searchLike))
    //   ORDER BY u.user_id DESC
    // `;

    // const [rows] = await sequelize.query(query, {
    //   replacements: {
    //     search,
    //     searchLike: `%${search}%`,
    //   },
    // });

    // res.status(200).json(rows);

    const { search = "" } = req.query;

    const [rows] = await sequelize.query(
      `SELECT * FROM fn_search_users(:search)`, // DB FUNCTION FOR SEARCH AND FETCH THE USER DATA
      {
        replacements: { search },
      }
    );

    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// DELETE USER

const deleteUsers = async (req, res) => {
  try {
    const { user_ids } = req.body;

    if (!Array.isArray(user_ids) || user_ids.length === 0) {
      return res.status(400).json({ message: "No users selected" });
    }

    const response = await USER.destroy({
      where: {
        user_id: user_ids,
      },
    });

    res.status(200).json(response);
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// UPDATE USER

const updateUser = async (req, res) => {
  const { id } = req.params;
  const role_name = req.body.role_id;
  const role_record = await ROLE.findOne({
    where: { role_name },
  });

  const role_id = role_record.role_id;

  await USER.update(
    {
      name: req.body.name,
      dob: req.body.dob,
      role_id: role_id,
      contact: req.body.contact,
      email_id: req.body.email,
    },
    {
      where: { user_id: id },
    }
  );

  res.status(200).json({ message: "User updated successfully" });
};

module.exports = {
  getRole,
  createUser,
  getUsersData,
  deleteUsers,
  updateUser,
};
