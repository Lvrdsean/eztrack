export const getUsers = (req, res) => {
  res.json([{ id: 1, name: "Angela Bonsol" }, { id: 2, name: "Gaurav Divekar" }]);
};

export const createUser = (req, res) => {
  const { name } = req.body;
  res.status(201).json({ message: `User '${name}' created successfully!` });
};
