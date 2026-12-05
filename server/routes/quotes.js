const express = require('express');
const Joi = require('joi');
const { supabase } = require('../config/supabase');
const { sendEmail } = require('../config/email');

const router = express.Router();

// Validation schema for quote requests
const quoteSchema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    phone: Joi.string().min(10).max(15).required(),
    location: Joi.string().min(2).max(200).required(),
    projectType: Joi.string().valid('kitchen', 'bedroom', 'living-room', 'office', 'full-home', 'renovation').required(),
    budget: Joi.string().valid('under-50k', '50k-100k', '100k-200k', '200k-500k', 'above-500k').required(),
    area: Joi.number().min(100).max(10000).required(), // Square feet
    timeline: Joi.string().valid('immediate', '1-month', '2-3-months', '3-6-months', 'flexible').required(),
    description: Joi.string().max(1000).optional(),
    requirements: Joi.array().items(Joi.string()).optional()
});

// Request quote
router.post('/', async (req, res) => {
    try {
        console.log('💰 Quote request received:', req.body);

        // Validate input
        const { error, value } = quoteSchema.validate(req.body);
        if (error) {
            console.log('❌ Validation error:', error.details[0].message);
            return res.status(400).json({
                error: 'Validation error',
                details: error.details[0].message
            });
        }

        console.log('✅ Validation passed:', value);

        // Save to database
        const { data, error: dbError } = await supabase
            .from('quotes')
            .insert([{
                name: value.name,
                email: value.email,
                phone: value.phone,
                location: value.location,
                project_type: value.projectType,
                budget: value.budget,
                area: value.area,
                timeline: value.timeline,
                description: value.description,
                requirements: value.requirements,
                status: 'pending',
                created_at: new Date().toISOString()
            }])
            .select()
            .single();

        if (dbError) {
            console.error('❌ Database error:', dbError);
            return res.status(500).json({
                error: 'Failed to save quote request',
                details: process.env.NODE_ENV === 'development' ? dbError.message : 'Database error'
            });
        }

        console.log('✅ Database insert successful:', data.id);

        // Send confirmation email to customer
        const customerEmailHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #1E3A8A 0%, #0D9488 100%); padding: 30px 20px; text-align: center;">
                <span style="color: white; font-size: 28px; font-weight: bold;">LIVINTINFRA</span>
                <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Modern Interiors</p>
            </div>
            
            <!-- Content -->
            <div style="padding: 40px 30px;">
                <h2 style="color: #1E3A8A; margin-bottom: 20px; font-size: 24px;">Thank you for your quote request!</h2>
                
                <p style="color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">Dear ${value.name},</p>
                
                <p style="color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
                    We've received your quote request and our team is already working on preparing a detailed estimate for your project. 
                    You can expect to receive your personalized quote within 24-48 hours.
                </p>
                
                <!-- Quote Details Card -->
                <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 25px; margin: 30px 0;">
                    <h3 style="color: #0D9488; margin: 0 0 20px 0; font-size: 18px; border-bottom: 2px solid #0D9488; padding-bottom: 8px;">Your Quote Request Details</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px 0; color: #6B7280; font-weight: 600;">Project Type:</td>
                            <td style="padding: 8px 0; color: #374151;">${value.projectType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #6B7280; font-weight: 600;">Location:</td>
                            <td style="padding: 8px 0; color: #374151;">${value.location}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #6B7280; font-weight: 600;">Area:</td>
                            <td style="padding: 8px 0; color: #374151;">${value.area} sq ft</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #6B7280; font-weight: 600;">Budget Range:</td>
                            <td style="padding: 8px 0; color: #374151;">${value.budget.replace('-', ' - ').replace('k', 'K').replace('above', 'Above')}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #6B7280; font-weight: 600;">Timeline:</td>
                            <td style="padding: 8px 0; color: #374151;">${value.timeline.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</td>
                        </tr>
                        ${value.description ? `
                        <tr>
                            <td style="padding: 8px 0; color: #6B7280; font-weight: 600; vertical-align: top;">Description:</td>
                            <td style="padding: 8px 0; color: #374151;">${value.description}</td>
                        </tr>
                        ` : ''}
                    </table>
                </div>
                
                <!-- What's Next -->
                <div style="background: #EFF6FF; border-left: 4px solid #1E3A8A; padding: 20px; margin: 30px 0;">
                    <h4 style="color: #1E3A8A; margin: 0 0 10px 0; font-size: 16px;">What happens next?</h4>
                    <ul style="color: #374151; margin: 0; padding-left: 20px; line-height: 1.6;">
                        <li>Our design team will analyze your requirements</li>
                        <li>We'll prepare a detailed quote with material specifications</li>
                        <li>You'll receive your personalized quote within 24-48 hours</li>
                        <li>We'll schedule a call to discuss the quote and answer any questions</li>
                    </ul>
                </div>
                
                <p style="color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
                    <strong>Best regards,</strong><br>
                    The LIVINTINFRA Team<br>
                    <span style="color: #6B7280; font-size: 14px;">Modern Interiors</span>
                </p>
            </div>
            
            <!-- Footer -->
            <div style="background: #F8FAFC; padding: 20px 30px; border-top: 1px solid #E2E8F0; text-align: center;">
                <p style="color: #6B7280; font-size: 14px; margin: 0;">
                    LIVINTINFRA - Modern Interiors | Mumbai, Maharashtra, India
                </p>
                <p style="color: #6B7280; font-size: 12px; margin: 10px 0 0 0;">
                    This email was sent because you requested a quote on our website.
                </p>
            </div>
        </div>
        `;

        // Send notification email to admin
        const adminEmailHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%); padding: 20px; text-align: center;">
                <h2 style="color: white; margin: 0; font-size: 24px;">💰 New Quote Request</h2>
            </div>
            
            <!-- Content -->
            <div style="padding: 30px;">
                <p style="color: #374151; font-size: 16px; margin-bottom: 25px;">
                    A new quote request has been submitted on the LIVINTINFRA website.
                </p>
                
                <!-- Client Details -->
                <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 25px; margin-bottom: 20px;">
                    <h3 style="color: #1E3A8A; margin: 0 0 20px 0; font-size: 18px;">Client Information</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px 0; color: #6B7280; font-weight: 600; width: 120px;">Name:</td>
                            <td style="padding: 8px 0; color: #374151; font-weight: 600;">${value.name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #6B7280; font-weight: 600;">Email:</td>
                            <td style="padding: 8px 0; color: #374151;"><a href="mailto:${value.email}" style="color: #0D9488; text-decoration: none;">${value.email}</a></td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #6B7280; font-weight: 600;">Phone:</td>
                            <td style="padding: 8px 0; color: #374151;"><a href="tel:${value.phone}" style="color: #0D9488; text-decoration: none;">${value.phone}</a></td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #6B7280; font-weight: 600;">Location:</td>
                            <td style="padding: 8px 0; color: #374151;">${value.location}</td>
                        </tr>
                    </table>
                </div>
                
                <!-- Project Details -->
                <div style="background: #FEF3C7; border: 1px solid #F59E0B; border-radius: 12px; padding: 25px; margin-bottom: 20px;">
                    <h3 style="color: #92400E; margin: 0 0 20px 0; font-size: 18px;">Project Details</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px 0; color: #92400E; font-weight: 600; width: 120px;">Project Type:</td>
                            <td style="padding: 8px 0; color: #374151; font-weight: 600;">${value.projectType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #92400E; font-weight: 600;">Area:</td>
                            <td style="padding: 8px 0; color: #374151; font-weight: 600;">${value.area} sq ft</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #92400E; font-weight: 600;">Budget Range:</td>
                            <td style="padding: 8px 0; color: #374151; font-weight: 600;">${value.budget.replace('-', ' - ').replace('k', 'K').replace('above', 'Above')}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; color: #92400E; font-weight: 600;">Timeline:</td>
                            <td style="padding: 8px 0; color: #374151; font-weight: 600;">${value.timeline.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</td>
                        </tr>
                        ${value.description ? `
                        <tr>
                            <td style="padding: 8px 0; color: #92400E; font-weight: 600; vertical-align: top;">Description:</td>
                            <td style="padding: 8px 0; color: #374151; background: white; padding: 12px; border-radius: 6px;">${value.description}</td>
                        </tr>
                        ` : ''}
                        ${value.requirements && value.requirements.length > 0 ? `
                        <tr>
                            <td style="padding: 8px 0; color: #92400E; font-weight: 600; vertical-align: top;">Requirements:</td>
                            <td style="padding: 8px 0; color: #374151; background: white; padding: 12px; border-radius: 6px;">${value.requirements.join(', ')}</td>
                        </tr>
                        ` : ''}
                    </table>
                </div>
                
                <!-- Action Required -->
                <div style="background: #FEF2F2; border-left: 4px solid #EF4444; padding: 20px; margin: 20px 0;">
                    <h4 style="color: #DC2626; margin: 0 0 10px 0; font-size: 16px;">⏰ Action Required</h4>
                    <p style="color: #374151; margin: 0; line-height: 1.6;">
                        Please prepare and send a detailed quote to <strong>${value.name}</strong> within 24-48 hours.
                    </p>
                </div>
                
                <div style="text-align: center; margin-top: 30px;">
                    <p style="color: #6B7280; font-size: 14px; margin: 0;">
                        <strong>Submitted:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
                    </p>
                </div>
            </div>
        </div>
        `;

        // Send emails (non-blocking)
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            try {
                await Promise.all([
                    sendEmail(value.email, 'Quote Request Received - LIVINTINFRA', customerEmailHtml),
                    sendEmail(process.env.EMAIL_USER, 'New Quote Request - LIVINTINFRA', adminEmailHtml)
                ]);
                console.log('Quote emails sent successfully');
            } catch (emailError) {
                console.error('Quote email sending failed:', emailError.message);
            }
        } else {
            console.log('Email not configured - skipping quote email notifications');
        }

        res.status(201).json({
            message: 'Quote request submitted successfully',
            id: data.id
        });

    } catch (error) {
        console.error('Quote request error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get all quotes (admin)
router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('quotes')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            return res.status(500).json({ error: 'Failed to fetch quotes' });
        }

        res.json(data);
    } catch (error) {
        console.error('Fetch quotes error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Update quote status (admin)
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['pending', 'quoted', 'accepted', 'rejected', 'completed'].includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        const { data, error } = await supabase
            .from('quotes')
            .update({ status, updated_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();

        if (error) {
            return res.status(500).json({ error: 'Failed to update quote' });
        }

        res.json(data);
    } catch (error) {
        console.error('Update quote error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;