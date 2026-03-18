const logger = (req, res, next) => {
  const date = new Date();
  const newUser = {
    createdAt: date.toISOString(),
  };

  res.status(201).json({
    success: true,
    date: newUser,
  });

  next();
};

export default logger;
