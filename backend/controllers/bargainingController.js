const bargainingService = require('../services/bargainingService');

async function listSessions(req, res, next) {
  try {
    const result = await bargainingService.listSessions(req.user, req.query);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

async function startSession(req, res, next) {
  try {
    const session = await bargainingService.startOrResumeSession(req.user, req.body.productId);
    res.status(201).json({ success: true, data: session });
  } catch (err) {
    next(err);
  }
}

async function getMessages(req, res, next) {
  try {
    const messages = await bargainingService.getSessionMessages(req.params.id, req.user);
    res.status(200).json({ success: true, data: messages });
  } catch (err) {
    next(err);
  }
}

async function sendMessage(req, res, next) {
  try {
    const message = await bargainingService.sendTextMessage(req.params.id, req.user, req.body.content);
    res.status(201).json({ success: true, data: message });
  } catch (err) {
    next(err);
  }
}

async function proposeOffer(req, res, next) {
  try {
    const offer = await bargainingService.proposeOffer(req.params.id, req.user, req.body);
    res.status(201).json({ success: true, data: offer });
  } catch (err) {
    next(err);
  }
}

async function respondOffer(req, res, next) {
  try {
    const result = await bargainingService.respondToOffer(req.params.id, req.user, req.body);
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

async function withdrawOffer(req, res, next) {
  try {
    const offer = await bargainingService.withdrawOffer(req.params.id, req.user);
    res.status(200).json({ success: true, data: offer });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listSessions,
  startSession,
  getMessages,
  sendMessage,
  proposeOffer,
  respondOffer,
  withdrawOffer,
};
