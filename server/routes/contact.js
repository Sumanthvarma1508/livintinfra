const express = require('express');
const Joi = require('joi');
const { supabase } = require('../config/supabase');
const { sendEmail } = require('../config/email');

const router = express.Router();

// Validation schema
const contactSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  subject: Joi.string().min(5).max(200).required(),
  message: Joi.string().min(10).max(2000).required()
});

// Submit contact form
router.post('/', async (req, res) => {
  try {
    // Validate input
    const { error, value } = contactSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    // Save to database
    const { data, error: dbError } = await supabase
      .from('contacts')
      .insert([{
        ...value,
        status: 'new',
        created_at: new Date().toISOString()
      }])
      .select()
      .single();

    if (dbError) {
      console.error('Database error:', dbError);
      return res.status(500).json({ error: 'Failed to save contact message' });
    }

    // Send confirmation email to customer
    const customerEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1E3A8A;">Thank you for contacting LIVINTINFRA!</h2>
        <p>Dear ${value.name},</p>
        <p>We've received your message and will respond within 24 hours.</p>
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #0D9488; margin-top: 0;">Your Message:</h3>
          <p><strong>Subject:</strong> ${value.subject}</p>
          <p><strong>Message:</strong> ${value.message}</p>
        </div>
        <p>Best regards,<br>The LIVINTINFRA Team</p>
      </div>
    `;

    // Send notification email to admin
    const adminEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1E3A8A;">New Contact Form Submission</h2>
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px;">
          <p><strong>Name:</strong> ${value.name}</p>
          <p><strong>Email:</strong> ${value.email}</p>
          <p><strong>Subject:</strong> ${value.subject}</p>
          <p><strong>Message:</strong> ${value.message}</p>
          <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
        </div>
      </div>
    `;

    // Send emails
    await Promise.all([
      sendEmail(value.email, 'Message Received - LIVINTINFRA', customerEmailHtml),
      sendEmail(process.env.EMAIL_USER, `New Contact: ${value.subject}`, adminEmailHtml)
    ]);

    res.status(201).json({
      message: 'Contact message sent successfully',
      id: data.id
    });

  } catch (error) {
    console.error('Contact error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;