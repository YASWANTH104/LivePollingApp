const pollService = require('../services/pollService');

const getHistory = async (req, res) => {
  try {
    const polls = await pollService.getPollHistory();
    res.json(polls);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch poll history' });
  }
};

const createHistory = async (req, res) => {
  try {
    const poll = await pollService.createPollHistory(req.body);
    res.status(201).json({ message: 'Poll saved to history', poll });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save poll to history' });
  }
};

module.exports = {
  getHistory,
  createHistory,
};
