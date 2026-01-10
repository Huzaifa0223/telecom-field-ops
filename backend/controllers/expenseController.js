const Expense = require('../models/Expense');

// @desc    Add a new Expense
// @route   POST /api/expenses
const addExpense = async (req, res) => {
  try {
    const { siteId, teamMember, category, amount, description } = req.body;

    const expense = await Expense.create({
      siteId,
      teamMember,
      category,
      amount,
      description
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { addExpense };