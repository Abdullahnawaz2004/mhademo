import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Add CORS headers for testing if needed, though Vercel handles this for same-origin
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { name, client_name, email, phone, contact_number, country, subject, project_name, company_name, quantity, material, sector, message, specifications } = req.body;

  const senderName = name || client_name || 'Website User';
  const phoneNumber = phone || contact_number || 'Not provided';
  const emailSubject = subject || project_name || 'New Website Enquiry / Quote Request';

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"mhaindustry.com enquiry" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    replyTo: email,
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
    res.status(500).json({ success: false, error: 'Failed to send email', details: error.message });
  }
}
