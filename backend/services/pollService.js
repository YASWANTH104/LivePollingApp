const Poll = require('../models/Poll');

class PollService {
  constructor() {
    this.currentPoll = null;
    this.pollTimer = null;
  }

  createPoll(pollData) {
    if (this.currentPoll) {
      throw new Error('A poll is already active.');
    }

    this.currentPoll = {
      ...pollData,
      answers: [],
      createdAt: new Date(),
      endedAt: null,
    };

    return this.currentPoll;
  }

  submitAnswer(answerData) {
    if (!this.currentPoll) return this.currentPoll;

    const duplicateAnswer = this.currentPoll.answers.some(
      (answer) => answer.studentName === answerData.studentName
    );
    if (duplicateAnswer) return this.currentPoll;

    this.currentPoll.answers.push({ ...answerData, answeredAt: new Date() });
    return this.currentPoll;
  }

  getCurrentPoll() {
    return this.currentPoll;
  }

  setPollTimer(timerRef) {
    this.pollTimer = timerRef;
  }

  clearPollTimer() {
    if (this.pollTimer) {
      clearTimeout(this.pollTimer);
      this.pollTimer = null;
    }
  }

  async endPoll() {
    if (!this.currentPoll) return null;

    this.currentPoll.endedAt = new Date();

    try {
      const poll = new Poll(this.currentPoll);
      await poll.save();
      console.log('Poll saved to history');
    } catch (err) {
      console.error('Failed to save poll:', err);
    }

    const endedPoll = this.currentPoll;
    this.currentPoll = null;
    this.pollTimer = null;
    return endedPoll;
  }

  async getPollHistory() {
    return Poll.find({ endedAt: { $exists: true } }).sort({ endedAt: -1 });
  }

  async createPollHistory(pollData) {
    const poll = new Poll(pollData);
    await poll.save();
    return poll;
  }
}

module.exports = new PollService();
