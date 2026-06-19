const express = require('express');
const router = express.Router();
const { sendMail, verifyMail } = require('../controllers/mail.controller');

router.post('/send-mail', sendMail);
router.get('/mail-verify', verifyMail);

module.exports = router;
