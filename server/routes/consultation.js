const express = require('express');
const Joi = require('joi');
const { supabaseAdmin } = require('../config/supabase');
const { sendEmail } = require('../config/email');

const router = express.Router();

const consultationSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().min(10).max(15).required(),
  location: Joi.string().min(2).max(200).required(),
  budget: Joi.string().valid('under-50k', '50k-100k', '100k-200k', '200k-500k', 'above-500k').required(),
  projectType: Joi.string().valid('kitchen', 'bedroom', 'living-room', 'office', 'full-home', 'renovation').required(),
  message: Joi.string().max(1000).optional().allow('')
});

const formatBudget = (b) => {
  const map = {
    'under-50k': 'Under ₹50,000',
    '50k-100k': '₹50,000 – ₹1,00,000',
    '100k-200k': '₹1,00,000 – ₹2,00,000',
    '200k-500k': '₹2,00,000 – ₹5,00,000',
    'above-500k': 'Above ₹5,00,000'
  };
  return map[b] || b;
};

const formatProject = (p) => p.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

const formatDate = () => new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
const formatTime = () => new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });
const refNo = () => 'LI-' + Date.now().toString().slice(-6);

router.post('/', async (req, res) => {
  try {
    console.log('📝 Consultation request received:', req.body);

    const { error, value } = consultationSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: 'Validation error', details: error.details[0].message });
    }

    // Save to DB (non-fatal if fails)
    let data;
    try {
      const result = await supabaseAdmin
        .from('consultations')
        .insert([{
          name: value.name,
          email: value.email,
          phone: value.phone,
          location: value.location,
          budget: value.budget,
          project_type: value.projectType,
          message: value.message || '',
          status: 'pending',
          created_at: new Date().toISOString()
        }])
        .select()
        .single();
      if (result.error) {
        console.error('⚠️ DB insert error (non-fatal):', result.error.message);
      } else {
        data = result.data;
        console.log('✅ Database insert successful:', data.id);
      }
    } catch (dbErr) {
      console.error('⚠️ DB connection failed (non-fatal):', dbErr.message);
    }

    // ── Customer Email ──────────────────────────────────────────────────────
    const customerHtml = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#1e293b;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:40px 16px;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:6px;overflow:hidden;border:1px solid #cbd5e1;">

  <!-- Header -->
  <tr>
    <td style="background:#1e3a8a;padding:32px 40px;text-align:center;">
      <table cellpadding="0" cellspacing="0" style="margin:0 auto 14px;">
        <tr>
          <td style="width:52px;height:52px;background:#ffffff;border-radius:8px;text-align:center;vertical-align:middle;">
            <span style="font-size:30px;font-weight:900;color:#1e3a8a;font-family:Arial,sans-serif;line-height:52px;">L</span>
          </td>
        </tr>
      </table>
      <p style="margin:0;color:#ffffff;font-size:18px;font-weight:700;letter-spacing:1px;">LIVINTINFRA</p>
      <p style="margin:4px 0 0;color:#93c5fd;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Design &amp; Build Excellence</p>
    </td>
  </tr>

  <!-- Body -->
  <tr>
    <td style="padding:36px 40px 28px;">
      <p style="margin:0 0 6px;font-size:15px;">Dear <strong>${value.name}</strong>,</p>
      <p style="margin:0 0 24px;font-size:14px;line-height:1.8;color:#475569;">
        Thank you for contacting <strong>LIVINTINFRA</strong>. We have received your consultation request and a member of our team will be in touch with you within <strong>24 hours</strong>.
      </p>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
        <tr><td style="border-top:1px solid #e2e8f0;"></td></tr>
      </table>

      <p style="margin:0 0 12px;font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;">Request Summary</p>
      <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:6px;overflow:hidden;margin-bottom:24px;">
        <tr style="background:#f8fafc;">
          <td style="padding:10px 16px;font-size:12px;color:#64748b;width:38%;border-bottom:1px solid #e2e8f0;">Reference No.</td>
          <td style="padding:10px 16px;font-size:13px;font-weight:600;color:#1e293b;border-bottom:1px solid #e2e8f0;">${refNo()}</td>
        </tr>
        <tr>
          <td style="padding:10px 16px;font-size:12px;color:#64748b;border-bottom:1px solid #e2e8f0;">Service Required</td>
          <td style="padding:10px 16px;font-size:13px;font-weight:600;color:#1e293b;border-bottom:1px solid #e2e8f0;">${formatProject(value.projectType)}</td>
        </tr>
        <tr style="background:#f8fafc;">
          <td style="padding:10px 16px;font-size:12px;color:#64748b;border-bottom:1px solid #e2e8f0;">Project Location</td>
          <td style="padding:10px 16px;font-size:13px;font-weight:600;color:#1e293b;border-bottom:1px solid #e2e8f0;">${value.location}</td>
        </tr>
        <tr>
          <td style="padding:10px 16px;font-size:12px;color:#64748b;border-bottom:1px solid #e2e8f0;">Budget Range</td>
          <td style="padding:10px 16px;font-size:13px;font-weight:600;color:#1e293b;border-bottom:1px solid #e2e8f0;">${formatBudget(value.budget)}</td>
        </tr>
        <tr style="background:#f8fafc;">
          <td style="padding:10px 16px;font-size:12px;color:#64748b;">Date Submitted</td>
          <td style="padding:10px 16px;font-size:13px;font-weight:600;color:#1e293b;">${formatDate()}</td>
        </tr>
      </table>

      ${value.message ? `
      <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;">Your Message</p>
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
        <tr>
          <td style="background:#f8fafc;border-left:3px solid #1e3a8a;padding:12px 16px;border-radius:0 4px 4px 0;">
            <p style="margin:0;font-size:14px;color:#475569;line-height:1.7;">${value.message}</p>
          </td>
        </tr>
      </table>
      ` : ''}

      <p style="margin:0 0 12px;font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;">Next Steps</p>
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        ${[
        'Our team will review your project requirements.',
        'A dedicated consultant will contact you within 24 hours.',
        'We will schedule a free consultation at your convenience.',
        'You will receive a customised proposal and quotation.'
      ].map((step, i) => `
        <tr>
          <td style="padding:7px 0;vertical-align:top;">
            <table cellpadding="0" cellspacing="0">
              <tr>
                <td style="width:24px;height:24px;background:#1e3a8a;border-radius:50%;text-align:center;vertical-align:middle;font-size:11px;font-weight:700;color:#fff;">${i + 1}</td>
                <td style="padding-left:10px;font-size:13px;color:#475569;line-height:1.6;">${step}</td>
              </tr>
            </table>
          </td>
        </tr>`).join('')}
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
        <tr><td style="border-top:1px solid #e2e8f0;"></td></tr>
      </table>

      <p style="margin:0 0 4px;font-size:13px;color:#475569;">Should you have any queries, please contact us:</p>
      <p style="margin:0;font-size:13px;color:#475569;">
        <a href="mailto:livintinfra@gmail.com" style="color:#1e3a8a;text-decoration:none;">livintinfra@gmail.com</a>
        &nbsp;&nbsp;|&nbsp;&nbsp;
        <a href="tel:+918500603808" style="color:#1e3a8a;text-decoration:none;">+91 85006 03808</a>
      </p>
    </td>
  </tr>

  <!-- Sign-off -->
  <tr>
    <td style="padding:0 40px 28px;">
      <p style="margin:0 0 2px;font-size:13px;color:#475569;">Yours sincerely,</p>
      <p style="margin:0 0 2px;font-size:14px;font-weight:700;color:#1e293b;">The LIVINTINFRA Team</p>
      <p style="margin:0;font-size:12px;color:#94a3b8;">Innov8 Times Square, Unit No. 2, 4th Floor, A Wing, Andheri Kurla Road, Marol, Andheri (E), Mumbai — 400059</p>
    </td>
  </tr>

  <!-- Footer -->
  <tr>
    <td style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:14px 40px;text-align:center;">
      <p style="margin:0;font-size:11px;color:#94a3b8;">
        &copy; ${new Date().getFullYear()} LIVINTINFRA. All rights reserved.
        &nbsp;|&nbsp; This is an automated email. Please do not reply directly.
      </p>
    </td>
  </tr>

</table>
</td></tr>
</table>
</body>
</html>`;

    // ── Admin Email ─────────────────────────────────────────────────────────
    const adminHtml = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#1e293b;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:40px 16px;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:6px;overflow:hidden;border:1px solid #cbd5e1;">

  <!-- Header -->
  <tr>
    <td style="background:#1e3a8a;padding:20px 32px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td>
            <table cellpadding="0" cellspacing="0">
              <tr>
                <td style="width:38px;height:38px;background:#ffffff;border-radius:6px;text-align:center;vertical-align:middle;">
                  <span style="font-size:20px;font-weight:900;color:#1e3a8a;font-family:Arial,sans-serif;line-height:38px;">L</span>
                </td>
                <td style="padding-left:10px;">
                  <p style="margin:0;color:#ffffff;font-size:15px;font-weight:700;">LIVINTINFRA</p>
                  <p style="margin:1px 0 0;color:#93c5fd;font-size:10px;letter-spacing:1px;text-transform:uppercase;">Admin Notification</p>
                </td>
              </tr>
            </table>
          </td>
          <td align="right">
            <span style="background:#ef4444;color:#ffffff;font-size:10px;font-weight:700;padding:4px 10px;border-radius:20px;letter-spacing:1px;">NEW LEAD</span>
          </td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- Alert bar -->
  <tr>
    <td style="background:#fef2f2;border-bottom:1px solid #fecaca;padding:12px 32px;">
      <p style="margin:0;font-size:13px;color:#991b1b;font-weight:600;">
        &#9888;&nbsp; New consultation request received on ${formatDate()} at ${formatTime()} IST — action required within 24 hours.
      </p>
    </td>
  </tr>

  <!-- Body -->
  <tr>
    <td style="padding:28px 32px;">

      <p style="margin:0 0 12px;font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;">Client Information</p>
      <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:6px;overflow:hidden;margin-bottom:20px;">
        <tr style="background:#f8fafc;">
          <td style="padding:10px 16px;font-size:12px;color:#64748b;width:35%;border-bottom:1px solid #e2e8f0;">Full Name</td>
          <td style="padding:10px 16px;font-size:13px;font-weight:700;color:#1e293b;border-bottom:1px solid #e2e8f0;">${value.name}</td>
        </tr>
        <tr>
          <td style="padding:10px 16px;font-size:12px;color:#64748b;border-bottom:1px solid #e2e8f0;">Email Address</td>
          <td style="padding:10px 16px;border-bottom:1px solid #e2e8f0;">
            <a href="mailto:${value.email}" style="font-size:13px;color:#1e3a8a;font-weight:600;text-decoration:none;">${value.email}</a>
          </td>
        </tr>
        <tr style="background:#f8fafc;">
          <td style="padding:10px 16px;font-size:12px;color:#64748b;border-bottom:1px solid #e2e8f0;">Phone Number</td>
          <td style="padding:10px 16px;border-bottom:1px solid #e2e8f0;">
            <a href="tel:${value.phone}" style="font-size:14px;color:#1e3a8a;font-weight:700;text-decoration:none;">${value.phone}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 16px;font-size:12px;color:#64748b;">Location</td>
          <td style="padding:10px 16px;font-size:13px;font-weight:600;color:#1e293b;">${value.location}</td>
        </tr>
      </table>

      <p style="margin:0 0 12px;font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;">Project Details</p>
      <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:6px;overflow:hidden;margin-bottom:20px;">
        <tr style="background:#f8fafc;">
          <td style="padding:10px 16px;font-size:12px;color:#64748b;width:35%;border-bottom:1px solid #e2e8f0;">Service Type</td>
          <td style="padding:10px 16px;font-size:13px;font-weight:700;color:#1e293b;border-bottom:1px solid #e2e8f0;">${formatProject(value.projectType)}</td>
        </tr>
        <tr>
          <td style="padding:10px 16px;font-size:12px;color:#64748b;${value.message ? 'border-bottom:1px solid #e2e8f0;' : ''}">Budget Range</td>
          <td style="padding:10px 16px;font-size:13px;font-weight:700;color:#1e293b;${value.message ? 'border-bottom:1px solid #e2e8f0;' : ''}">${formatBudget(value.budget)}</td>
        </tr>
        ${value.message ? `
        <tr style="background:#f8fafc;">
          <td colspan="2" style="padding:12px 16px;">
            <p style="margin:0 0 4px;font-size:12px;color:#64748b;">Client Message</p>
            <p style="margin:0;font-size:13px;color:#475569;line-height:1.7;border-left:3px solid #1e3a8a;padding-left:10px;">${value.message}</p>
          </td>
        </tr>` : ''}
      </table>

      <!-- Action box -->
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#fffbeb;border:1px solid #fcd34d;border-radius:6px;">
        <tr>
          <td style="padding:14px 18px;">
            <p style="margin:0 0 4px;font-size:12px;font-weight:700;color:#92400e;text-transform:uppercase;letter-spacing:1px;">Action Required</p>
            <p style="margin:0;font-size:13px;color:#78350f;line-height:1.7;">
              Contact <strong>${value.name}</strong> at
              <a href="tel:${value.phone}" style="color:#1e3a8a;font-weight:700;text-decoration:none;">${value.phone}</a>
              or
              <a href="mailto:${value.email}" style="color:#1e3a8a;text-decoration:none;">${value.email}</a>
              within <strong>24 hours</strong> to schedule their free consultation.
            </p>
          </td>
        </tr>
      </table>

    </td>
  </tr>

  <!-- Footer -->
  <tr>
    <td style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:12px 32px;text-align:center;">
      <p style="margin:0;font-size:11px;color:#94a3b8;">
        LIVINTINFRA &nbsp;|&nbsp; livintinfra@gmail.com &nbsp;|&nbsp; +91 85006 03808 &nbsp;|&nbsp; Mumbai, Maharashtra
      </p>
    </td>
  </tr>

</table>
</td></tr>
</table>
</body>
</html>`;

    // Send emails
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        await Promise.all([
          sendEmail(value.email, 'Consultation Request Confirmed — LIVINTINFRA', customerHtml),
          sendEmail(process.env.EMAIL_USER, `New Consultation Request — ${value.name}`, adminHtml)
        ]);
        console.log('✅ Emails sent successfully');
      } catch (emailErr) {
        console.error('⚠️ Email sending failed:', emailErr.message);
      }
    }

    res.status(201).json({
      message: 'Consultation request submitted successfully',
      id: data?.id || null
    });

  } catch (error) {
    console.error('❌ Consultation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all consultations (admin)
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabaseAdmin
      .from('consultations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error('Error fetching consultations:', error);
    res.status(500).json({ error: 'Failed to fetch consultations' });
  }
});

module.exports = router;
