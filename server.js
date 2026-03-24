const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.static('public'));
app.use(express.json({limit: '50mb'}));

// Ruta raíz
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API para generar shorts
app.post('/api/generate', (req, res) => {
  const { media, theme, platform } = req.body;
  
  const hookTemplates = {
    tour: ["¿QUIÉN MERECE ESTO? TÚ", "TOUR POR TU NUEVO HOGAR", "ESTO NO ES COMÚN", "DESCUBRE TU PARAÍSO", "ARQUITECTURA DE ENSUEÑO"],
    luxury: ["LUJO EN CUMBAYÁ", "DONDE VIVE LA ÉLITE", "ESTILO EUROPEO", "DISEÑO PREMIUM", "VIVE DIFERENTE"],
    investment: ["INVERSIÓN INTELIGENTE", "PLUSVALÍA GARANTIZADA", "TU DINERO TRABAJA", "MERCADO EN ALZA", "ACTIVO FINANCIERO"],
    urgency: ["SOLO 3 DISPONIBLES", "ÚLTIMAS UNIDADES", "¿ESPERAS O COMPRAS?", "MAÑANA SE AGOTAN", "AHORA O NUNCA"],
    lifestyle: ["ESTILO DE VIDA PREMIUM", "COMUNIDAD SELECTA", "TU MEJOR VERSIÓN", "LUJO COTIDIANO", "VIVE SIN LÍMITES"]
  };
  
  const ctaTemplates = ["AGENDAR AHORA", "VER MÁS", "CONTACTAR", "DESCUBRIR", "VISITAR"];
  
  const hooks = hookTemplates[theme];
  
  const shorts = media.map((item, idx) => ({
    hook: hooks[idx % hooks.length],
    cta: ctaTemplates[idx % ctaTemplates.length],
    platform: platform,
    index: idx + 1
  }));
  
  res.json(shorts);
});

// API para descargar como JSON
app.post('/api/download-json', (req, res) => {
  const { shorts, platform } = req.body;
  
  res.json({
    success: true,
    data: shorts,
    platform: platform,
    timestamp: new Date()
  });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 CASAL VIRAL SHORTS activo en http://localhost:${PORT}`);
  console.log(`📱 Abre en tu navegador: http://localhost:${PORT}`);
});
