const pollService = require('../services/pollService');

module.exports = function registerPollSocketHandler(io) {
  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('create_poll', (pollData) => {
      try {
        const poll = pollService.createPoll(pollData);
        io.emit('poll_started', poll);

        const pollTimer = setTimeout(async () => {
          const endedPoll = await pollService.endPoll();
          if (endedPoll) {
            io.emit('poll_ended', endedPoll);
          }
        }, pollData.duration * 1000);

        pollService.setPollTimer(pollTimer);
      } catch (error) {
        socket.emit('error', error.message);
      }
    });

    socket.on('submit_answer', (answerData) => {
      const poll = pollService.submitAnswer(answerData);
      if (poll) {
        io.emit('poll_update', poll);
      }
    });

    socket.on('get_current_poll', () => {
      const currentPoll = pollService.getCurrentPoll();
      if (currentPoll) {
        socket.emit('poll_started', currentPoll);
      }
    });
  });
};
