// generate-qr.js
// QR corporativo Multi Impresos con colores oficiales (SIN LOGO)

const QRCode = require('qrcode');
const path = require('path');

// =====================================================
// 1) URL FINAL A LA QUE APUNTARÁ EL QR
// =====================================================

const TARGET_URL = 'https://tusitioenetlify.netlify.app/';
// Ejemplo temporal si aún no lo subes:
// const TARGET_URL = 'http://127.0.0.1:5500/public/index.html';

// =====================================================
// 2) Ruta del archivo de salida
// =====================================================

const outputPath = path.join(__dirname, 'qr-MULTIIMPRESOS.png');

// =====================================================
// 3) GENERAR EL QR SIN LOGO
// =====================================================

async function generateBrandedQR() {
  try {
    console.log('🔵 Generando QR limpio sin logo...');

    await QRCode.toFile(outputPath, TARGET_URL, {
      errorCorrectionLevel: 'H',
      width: 900, // alta calidad para impresión
      margin: 2,
      color: {
        dark: '#004593', // azul corporativo oscuro
        light: '#FFFFFF' // fondo blanco
      }
    });

    console.log('✅ QR CORPORATIVO GENERADO (SIN LOGO)');
    console.log('📄 Archivo:', outputPath);
    console.log('🔗 URL objetivo:', TARGET_URL);

  } catch (error) {
    console.error('❌ Error al generar el QR:', error);
  }
}

generateBrandedQR();
