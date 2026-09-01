/**
 * Projects Module & Live IoT Sensor Simulator
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Projects Filtering
  const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.projects-grid .project-card');

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      projectFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter') || 'all';

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category') || '';
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 180);
        }
      });
    });
  });

  // 2. Modals General Handler
  const openModalBtns = document.querySelectorAll('[data-open-modal]');
  const closeModalBtns = document.querySelectorAll('[data-close-modal]');
  const modalBackdrops = document.querySelectorAll('.modal-backdrop');

  openModalBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = btn.getAttribute('data-open-modal');
      const targetModal = document.getElementById(modalId);
      if (targetModal) {
        targetModal.classList.add('open');
        document.body.style.overflow = 'hidden';

        // If it's the IoT Simulator, start sensor interval
        if (modalId === 'modal-iot-sim') {
          startIoTSimulation();
        }
      }
    });
  });

  closeModalBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-backdrop')?.classList.remove('open');
      document.body.style.overflow = '';
      stopIoTSimulation();
    });
  });

  modalBackdrops.forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        backdrop.classList.remove('open');
        document.body.style.overflow = '';
        stopIoTSimulation();
      }
    });
  });

  // 3. IoT SOIL FERTILITY SIMULATOR ENGINE
  let iotInterval = null;
  const moistureSlider = document.getElementById('sim-moisture-slider');
  const tempSlider = document.getElementById('sim-temp-slider');
  const pumpRelay = document.getElementById('sim-pump-relay');

  const valMoisture = document.getElementById('sim-val-moisture');
  const valTemp = document.getElementById('sim-val-temp');
  const valHumidity = document.getElementById('sim-val-humidity');
  const valEc = document.getElementById('sim-val-ec');
  const badgeMoisture = document.getElementById('sim-badge-moisture');
  const pumpStatusText = document.getElementById('sim-pump-status-text');

  // Sparkline mini canvas
  const chartCanvas = document.getElementById('sim-chart-canvas');
  let chartCtx = chartCanvas ? chartCanvas.getContext('2d') : null;
  const telemetryHistory = [42, 45, 43, 48, 52, 50, 54, 58, 62, 60, 65, 63, 68];

  function updateSensorUI() {
    if (!moistureSlider) return;

    let moisture = parseInt(moistureSlider.value, 10);
    let temp = parseInt(tempSlider.value, 10);

    // If pump is active, moisture gradually rises
    if (pumpRelay && pumpRelay.checked) {
      if (moisture < 90) {
        moisture += 1;
        moistureSlider.value = moisture;
      }
    }

    // Calculated derived values
    const humidity = Math.min(Math.max(Math.round(temp * 1.8 + (100 - moisture) * 0.2), 30), 95);
    const ec = (0.8 + (moisture / 100) * 1.4).toFixed(2);

    if (valMoisture) valMoisture.textContent = `${moisture}%`;
    if (valTemp) valTemp.textContent = `${temp}°C`;
    if (valHumidity) valHumidity.textContent = `${humidity}%`;
    if (valEc) valEc.textContent = `${ec}`;

    // Update moisture badge
    if (badgeMoisture) {
      if (moisture < 35) {
        badgeMoisture.textContent = 'Low (Dry)';
        badgeMoisture.className = 'gauge-status-badge badge-alert';
      } else if (moisture > 75) {
        badgeMoisture.textContent = 'High (Saturated)';
        badgeMoisture.className = 'gauge-status-badge badge-warning';
      } else {
        badgeMoisture.textContent = 'Optimal Range';
        badgeMoisture.className = 'gauge-status-badge badge-optimal';
      }
    }

    // Push to chart
    telemetryHistory.push(moisture);
    if (telemetryHistory.length > 20) telemetryHistory.shift();
    drawTelemetryChart();

    // Auto-activate pump if soil is critically dry and relay auto-mode is simulated
    if (moisture < 25 && pumpRelay && !pumpRelay.checked) {
      pumpRelay.checked = true;
      if (pumpStatusText) pumpStatusText.textContent = 'Active (Auto-Irrigating)';
      if (window.showToast) window.showToast('⚠️ ESP32 Alert: Soil dry, Relay activated auto-irrigation!', 'info');
    }
  }

  function drawTelemetryChart() {
    if (!chartCtx || !chartCanvas) return;
    const w = chartCanvas.width = chartCanvas.clientWidth;
    const h = chartCanvas.height = 100;

    chartCtx.clearRect(0, 0, w, h);

    // Gradient fill
    const grad = chartCtx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(20, 184, 166, 0.35)');
    grad.addColorStop(1, 'rgba(20, 184, 166, 0.0)');

    chartCtx.beginPath();
    const step = w / (telemetryHistory.length - 1);

    telemetryHistory.forEach((val, index) => {
      const x = index * step;
      const y = h - (val / 100) * (h - 20) - 10;
      if (index === 0) {
        chartCtx.moveTo(x, y);
      } else {
        chartCtx.lineTo(x, y);
      }
    });

    chartCtx.strokeStyle = '#14b8a6';
    chartCtx.lineWidth = 2.5;
    chartCtx.stroke();

    // Fill under line
    chartCtx.lineTo(w, h);
    chartCtx.lineTo(0, h);
    chartCtx.fillStyle = grad;
    chartCtx.fill();
  }

  function startIoTSimulation() {
    if (iotInterval) clearInterval(iotInterval);
    updateSensorUI();
    iotInterval = setInterval(() => {
      // Add subtle sensor jitter
      if (tempSlider && Math.random() > 0.6) {
        let curTemp = parseInt(tempSlider.value, 10);
        let jitter = (Math.random() - 0.5) > 0 ? 1 : -1;
        tempSlider.value = Math.min(Math.max(curTemp + jitter, 15), 45);
      }
      updateSensorUI();
    }, 1200);
  }

  function stopIoTSimulation() {
    if (iotInterval) {
      clearInterval(iotInterval);
      iotInterval = null;
    }
  }

  if (moistureSlider) {
    moistureSlider.addEventListener('input', updateSensorUI);
  }

  if (tempSlider) {
    tempSlider.addEventListener('input', updateSensorUI);
  }

  if (pumpRelay) {
    pumpRelay.addEventListener('change', () => {
      if (pumpStatusText) {
        pumpStatusText.textContent = pumpRelay.checked ? 'Active (Irrigating)' : 'Standby / Idle';
        pumpStatusText.style.color = pumpRelay.checked ? '#34d399' : '#94a3b8';
      }
      if (window.showToast) {
        window.showToast(pumpRelay.checked ? '💧 ESP32 Water Pump Relay ON' : '🛑 Water Pump Relay OFF', 'success');
      }
      updateSensorUI();
    });
  }
});
