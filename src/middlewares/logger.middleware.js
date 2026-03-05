const logger = (req, res, next) => {
  const { name, age, gender } = req.body;
  const date = new Date();
  const newUser = {
    id: Date.now(),
    name: name,
    age: age,
    gender: gender,
    dateAdded: date.toISOString(),
  };

  res.status(201).json({
    success: true,
    date: newUser,
  });

  next();
};

export default logger;
