import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3001; // Hardcoded to 3001 to prevent conflicts with Vite on port 3000

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

app.post('/api/send-email', async (req, res) => {
  const { name, client_name, email, phone, contact_number, country, subject, project_name, company_name, quantity, material, sector, message, specifications } = req.body;

  const senderName = name || client_name || 'Website User';
  const phoneNumber = phone || contact_number || 'Not provided';
  const emailSubject = subject || project_name || 'New Website Enquiry / Quote Request';

  const mailOptions = {
    from: `"mhaindustry.com enquiry" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER, // Send to the configured email
    replyTo: email, // Reply to the person who filled out the form
    subject: `New Enquiry from ${senderName}: ${emailSubject}`,
    text: `You have received a new submission from the website.

Name: ${senderName}
Email: ${email}
Contact Number: ${phoneNumber}
Country: ${country || 'N/A'}
${company_name ? `Company: ${company_name}\n` : ''}${project_name ? `Project Name / ID: ${project_name}\n` : ''}${quantity ? `Target Quantity: ${quantity}\n` : ''}${material ? `Primary Material: ${material}\n` : ''}${sector ? `Project Sector: ${sector}\n` : ''}${subject ? `Subject: ${subject}\n` : ''}
Details / Message:
${message || specifications || 'N/A'}
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, error: 'Failed to send email' });
  }
});

// Serve static files in production with optimized caching headers
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist'), {
    maxAge: '1y',
    immutable: true
  }));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
