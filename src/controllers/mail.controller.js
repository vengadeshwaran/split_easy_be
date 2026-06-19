const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.MAIL_PORT || '587'),
  secure: process.env.MAIL_SECURE === 'true',
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

const sendMail = async (req, res) => {
  const { to, subject, html, text } = req.body;

  if (!to || !subject) {
    return res.status(400).json({ error: 'Fields "to" and "subject" are required.' });
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.MAIL_FROM || `SplitEasy <${process.env.MAIL_USER}>`,
      to,
      subject,
      text: text || '',
      html: html || '',
    });
    res.json({ success: true, messageId: info.messageId });
  } catch (err) {
    console.error('[Mail] Send error:', err.message);
    res.status(500).json({ error: err.message });
  }
};

const verifyMail = async (_req, res) => {
  try {
    await transporter.verify();
    res.json({ ok: true, host: process.env.MAIL_HOST, user: process.env.MAIL_USER });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
};

module.exports = { sendMail, verifyMail };
