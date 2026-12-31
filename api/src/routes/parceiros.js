const router = require('express').Router();
const { pool } = require('../db');

// GET /api/parceiros — lista parceiros ativos (público)
router.get('/', async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, nome, logo_url, site_url FROM parceiros
       WHERE ativo = TRUE ORDER BY ordem, nome`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao buscar parceiros' });
  }
});

module.exports = router;
