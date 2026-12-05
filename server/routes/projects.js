const express = require('express');
const { supabase } = require('../config/supabase');

const router = express.Router();

// Get all projects for gallery
router.get('/', async (req, res) => {
    try {
        const { category } = req.query;

        let query = supabase
            .from('projects')
            .select('*')
            .eq('status', 'published')
            .order('created_at', { ascending: false });

        if (category && category !== 'all') {
            query = query.eq('category', category);
        }

        const { data, error } = await query;

        if (error) {
            console.error('Database error:', error);
            return res.status(500).json({ error: 'Failed to fetch projects' });
        }

        res.json(data);
    } catch (error) {
        console.error('Projects error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get single project
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .eq('id', id)
            .eq('status', 'published')
            .single();

        if (error) {
            return res.status(404).json({ error: 'Project not found' });
        }

        res.json(data);
    } catch (error) {
        console.error('Project error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;