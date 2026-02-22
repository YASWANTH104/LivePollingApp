const pollService = require('../services/pollService');
const { isDBConnected } = require('../utils/database');

const getHistory = async (req, res) => {
  if (!isDBConnected()) {
    return res.status(503).json({
      error: 'Database unavailable. Please try again shortly.',
    });
  }

  try {
    const polls = await pollService.getPollHistory();
    res.json(polls);
  } catch (err) {
    console.error('Failed to fetch poll history:', err.message);
    res.status(500).json({ error: 'Failed to fetch poll history' });
  }
};

const createHistory = async (req, res) => {
  if (!isDBConnected()) {
    return res.status(503).json({
      error: 'Database unavailable. Please try again shortly.',
    });
  }

  try {
    const poll = await pollService.createPollHistory(req.body);
    res.status(201).json({ message: 'Poll saved to history', poll });
  } catch (err) {
    console.error('Failed to save poll history:', err.message);
    res.status(500).json({ error: 'Failed to save poll to history' });
  }
};

module.exports = {
  getHistory,
  createHistory,
};
