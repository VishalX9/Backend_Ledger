
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, 
  },
});


transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Backend-Ledger" <${process.env.EMAIL_USER}>`, // sender address
      to,
      subject, 
      text, 
      html, 
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

async function sendRegistrationEmail(userEmail, name) {
const subject = 'Welcome to Backend-Ledger ';

const text = `Hi ${name},

Welcome to Backend-Ledger! 

We're thrilled to have you join us. Backend-Ledger is designed to help you manage and track your backend workflows efficiently and effortlessly.

If you ever have questions or need support, we're always here to help.

Let’s build something amazing together!

Best regards,  
The Backend-Ledger Team`;

const html = `
  <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <p>Hi <strong>${name}</strong>,</p>

    <p>Welcome to <strong>Backend-Ledger</strong>! </p>

    <p>
      We're excited to have you on board. Backend-Ledger helps you manage and track your backend workflows
      with ease and clarity.
    </p>

    <p>
      If you have any questions or need assistance, feel free to reach out — we're always happy to help.
    </p>

    <p>
      Let’s build something amazing together! 
    </p>

    <p>
      Best regards,<br/>
      <strong>The Backend-Ledger Team</strong>
    </p>
  </div>
`;

  await sendEmail(userEmail, subject, text, html);
}

async function  sendTransactionEmail(userEmail,name, amount,toAccount) {
  const subject = 'Transaction Alert: Funds Transferred';
  const text = `Hi ${name},

We wanted to let you know that a transaction has been processed on your account.

Amount: $${amount}
To Account: ${toAccount}

If you did not authorize this transaction, please contact our support team immediately.

Best regards,  
The Backend-Ledger Team`;

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <p>Hi <strong>${name}</strong>,</p>

      <p>
        We wanted to let you know that a transaction has been processed on your account.
      </p>

      <p>
        <strong>Amount:</strong> $${amount}<br/>
        <strong>To Account:</strong> ${toAccount}
      </p>

      <p>
        If you did not authorize this transaction, please contact our support team immediately.
      </p>

      <p>
        Best regards,<br/>
        <strong>The Backend-Ledger Team</strong>
      </p>
    </div>  `;
    
    await sendEmail(userEmail, subject, text, html);
}

async function  sendTransactionFailedEmail(userEmail,name, amount,toAccount) {
  const subject = 'Transaction Alert: Funds Transfer Unsuccesfull';
  const text = `Hi ${name},

We wanted to let you know that a transaction is not completed.

Amount: $${amount}
To Account: ${toAccount}

  You can try again later.

Best regards,  
The Backend-Ledger Team`;

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <p>Hi <strong>${name}</strong>,</p>

      <p>
        We wanted to let you know that a transaction is incomplete.
      </p>

      <p>
        <strong>Amount:</strong> $${amount}<br/>
        <strong>To Account:</strong> ${toAccount}
      </p>

      <p>
        for any queries , please contact our support team immediately or try again later.
      </p>

      <p>
        Best regards,<br/>
        <strong>The Backend-Ledger Team</strong>
      </p>
    </div>  `;
    
    await sendEmail(userEmail, subject, text, html);
}

module.exports = { sendRegistrationEmail , sendTransactionEmail,sendTransactionFailedEmail};