const nodemailer = require('nodemailer');

const canSendMail = () =>
  Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );

let cachedTransport = null;

const createSmtpTransport = () => ({
  transporter: nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: String(process.env.SMTP_SECURE) === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  }),
  mode: 'smtp',
  from: process.env.MAIL_FROM || process.env.SMTP_USER,
});

const createEtherealTransport = async () => {
  const testAccount = await nodemailer.createTestAccount();

  console.log(`Ethereal email ready: ${testAccount.user}`);

  return {
    transporter: nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    }),
    mode: 'ethereal',
    from: process.env.MAIL_FROM || `PulseBoard <${testAccount.user}>`,
  };
};

const getTransport = async () => {
  if (cachedTransport) {
    return cachedTransport;
  }

  cachedTransport = canSendMail() ? createSmtpTransport() : await createEtherealTransport();
  return cachedTransport;
};

const sendFeedbackConfirmation = async (feedback) => {
  const { transporter, mode, from } = await getTransport();

  const info = await transporter.sendMail({
    from,
    to: feedback.email,
    subject: 'Thanks for your feedback',
    text: [
      `Hi ${feedback.name},`,
      '',
      'Thanks for sharing your feedback with us.',
      '',
      `Summary: ${feedback.message}`,
      `Intent: ${feedback.intent}`,
      '',
      'We appreciate your time and will review it shortly.',
    ].join('\n'),
  });

  const previewUrl = nodemailer.getTestMessageUrl(info) || '';

  return {
    enabled: true,
    sent: true,
    provider: mode,
    previewUrl,
    message:
      mode === 'ethereal'
        ? 'Confirmation email sent to the built-in Ethereal inbox for development preview.'
        : 'A confirmation email was sent to your inbox.',
  };
};

module.exports = { sendFeedbackConfirmation };
