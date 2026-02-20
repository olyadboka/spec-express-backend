let users = [];
let autoIncreamenterForId = 0;

//CREATE USER

export const createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name) {
    return next({ status: 400, message: "Name required" });
  }
  const newUser = {
    id: idCounter++,
    name,
    email: email,
  };

  users.push(newUser);

  res.status(201).json(newUser);
};

//GET ALL USER

export const getAllUsers = (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));

  if (!user) {
    return next({ status: 404, message: "User not found" });
  }

  res.json(user);
};

// GET A SINGLE USER BY ID

export const getAUser = (req, res) => {
  const { name, email } = req.body;

  if (!name) {
    return next({ status: 400, message: "Name required" });
  }

  const newUser = {
    id: autoIncreamenterForId++,
    name,
    email: email || null,
  };

  users.push(newUser);

  res.status(201).json(newUser);
};

// UPDATE  USER BY ID

export const updateUserById = (req, res, next) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));

  if (!user) {
    return next({ status: 404, message: "User not found" });
  }

  const { name, email } = req.body;

  if (!name) {
    return next({ status: 400, message: "Name required" });
  }

  user.name = name;
  user.email = email || null;

  res.json(user);
};

// DELETE USER BY ID

export const deleteUserById = (req, res) => {
  const index = users.findIndex((u) => u.id === parseInt(req.params.id));

  if (index === -1) {
    return next({ status: 404, message: "User not found" });
  }

  const deletedUser = users.splice(index, 1);

  res.json({ success: true, message: "User has been successfully deleted" });
};
