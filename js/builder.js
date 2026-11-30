/**
 * VELO COMMUTER - BICYCLE BUILDER ENGINE
 * Interactive visualizer, dynamic SVG rendering, specs calculation, and presets.
 */

class BikeBuilder {
  constructor() {
    this.state = {
      frame: 'urban',
      color: 'emerald',
      handlebar: 'commuter',
      wheels: 'gumwall',
      saddle: 'leather',
      drivetrain: 'belt',
      addons: ['fenders', 'bell', 'rack_front'],
      bikeName: 'The Custom Commuter'
    };

    this.container = document.getElementById('bike-builder-app');
    if (!this.container) return;

    this.init();
  }

  init() {
    this.renderLayout();
    this.renderSVG();
    this.updateSpecs();
    this.attachEventListeners();
  }

  setState(updates) {
    this.state = { ...this.state, ...updates };
    this.renderSVG();
    this.updateControls();
    this.updateSpecs();
  }

  applyPreset(presetId) {
    const preset = BIKE_BUILDER_DATA.presets.find(p => p.id === presetId);
    if (!preset) return;

    this.state = {
      frame: preset.frame,
      color: preset.color,
      handlebar: preset.handlebar,
      wheels: preset.wheels,
      saddle: preset.saddle,
      drivetrain: preset.drivetrain,
      addons: [...preset.addons],
      bikeName: preset.name
    };

    const nameInput = document.getElementById('bike-custom-name');
    if (nameInput) nameInput.value = preset.name;

    this.renderSVG();
    this.updateControls();
    this.updateSpecs();

    if (window.showToast) {
      window.showToast(`Applied preset: ${preset.name}`, 'info');
    }
  }

  calculateTotals() {
    const frame = BIKE_BUILDER_DATA.frames[this.state.frame];
    const handlebar = BIKE_BUILDER_DATA.handlebars[this.state.handlebar];
    const wheels = BIKE_BUILDER_DATA.wheels[this.state.wheels];
    const saddle = BIKE_BUILDER_DATA.saddles[this.state.saddle];
    const drivetrain = BIKE_BUILDER_DATA.drivetrains[this.state.drivetrain];

    let totalPrice = frame.basePrice + handlebar.price + wheels.price + saddle.price + drivetrain.price;
    let totalWeight = frame.baseWeight + handlebar.weight + wheels.weight + saddle.weight + drivetrain.weight;

    this.state.addons.forEach(addonId => {
      const addon = BIKE_BUILDER_DATA.addons.find(a => a.id === addonId);
      if (addon) {
        totalPrice += addon.price;
        totalWeight += addon.weight;
      }
    });

    return {
      price: totalPrice,
      weightKg: totalWeight.toFixed(1),
      weightLbs: (totalWeight * 2.20462).toFixed(1),
      posture: frame.posture,
      terrain: frame.terrain
    };
  }

  renderLayout() {
    this.container.innerHTML = `
      <div class="builder-grid">
        <!-- Visualizer Column (Left / Centre Stage) -->
        <div class="builder-visualizer-card">
          <div class="visualizer-header">
            <div class="visualizer-title-group">
              <span class="builder-eyebrow"><i class="ri-palette-line"></i> Live Studio Visualizer</span>
              <input type="text" id="bike-custom-name" class="bike-name-input" value="${this.state.bikeName}" title="Click to rename your build" placeholder="Name Your Bicycle">
            </div>
            
            <div class="builder-presets-pills">
              <span class="presets-label">Presets:</span>
              ${BIKE_BUILDER_DATA.presets.map(p => `
                <button type="button" class="preset-pill ${p.id === 'metro-commuter' ? 'active' : ''}" data-preset="${p.id}">
                  ${p.name}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- SVG Visualizer Stage -->
          <div class="visualizer-stage" id="visualizer-stage-wrapper">
            <div class="stage-backdrop-glow" id="stage-glow"></div>
            <div id="bike-svg-container" class="svg-container"></div>
            
            <!-- Quick Interactive Hotspots Overlay -->
            <div class="hotspots-container">
              <button class="hotspot-btn" style="top: 25%; left: 42%;" data-tab="tab-frame" title="Frame & Finish">
                <span class="hotspot-pulse"></span>
                <span class="hotspot-tag">Frame</span>
              </button>
              <button class="hotspot-btn" style="top: 18%; left: 73%;" data-tab="tab-cockpit" title="Cockpit & Grips">
                <span class="hotspot-pulse"></span>
                <span class="hotspot-tag">Cockpit</span>
              </button>
              <button class="hotspot-btn" style="top: 19%; left: 38%;" data-tab="tab-cockpit" title="Saddle">
                <span class="hotspot-pulse"></span>
                <span class="hotspot-tag">Saddle</span>
              </button>
              <button class="hotspot-btn" style="top: 68%; left: 22%;" data-tab="tab-wheels" title="Wheels & Tires">
                <span class="hotspot-pulse"></span>
                <span class="hotspot-tag">Wheels</span>
              </button>
              <button class="hotspot-btn" style="top: 68%; left: 45%;" data-tab="tab-wheels" title="Drivetrain">
                <span class="hotspot-pulse"></span>
                <span class="hotspot-tag">Drive</span>
              </button>
              <button class="hotspot-btn" style="top: 32%; left: 78%;" data-tab="tab-commuter" title="Commuter Add-ons">
                <span class="hotspot-pulse"></span>
                <span class="hotspot-tag">Utility</span>
              </button>
            </div>

            <!-- Viewport Actions -->
            <div class="stage-actions">
              <button type="button" class="stage-action-btn" id="btn-toggle-light" title="Toggle Headlight Beam">
                <i class="ri-lightbulb-flash-line"></i> Headlight
              </button>
              <button type="button" class="stage-action-btn" id="btn-spin-wheels" title="Simulate Wheel Motion">
                <i class="ri-refresh-line"></i> Spin
              </button>
            </div>
          </div>

          <!-- Live Build Summary Bar -->
          <div class="builder-summary-bar">
            <div class="summary-metric">
              <span class="metric-label">Estimated Weight</span>
              <span class="metric-value" id="spec-weight">10.4 kg <small>(22.9 lbs)</small></span>
            </div>
            <div class="summary-metric">
              <span class="metric-label">Riding Posture</span>
              <span class="metric-value posture-badge" id="spec-posture">Neutral Comfort</span>
            </div>
            <div class="summary-metric">
              <span class="metric-label">Lead Time</span>
              <span class="metric-value text-accent"><i class="ri-truck-line"></i> 5–7 Days Handbuilt</span>
            </div>
            <div class="summary-price-box">
              <div class="price-eyebrow">Complete Build</div>
              <div class="price-value" id="spec-total-price">$1,149</div>
              <button type="button" class="btn-primary add-bike-cart-btn" id="btn-add-bike-cart">
                <i class="ri-shopping-bag-3-line"></i> Add Custom Bike to Cart
              </button>
            </div>
          </div>
        </div>

        <!-- Controls Column (Right Side Configurator) -->
        <div class="builder-controls-card">
          <!-- Configuration Tabs Navigation -->
          <div class="builder-tabs-nav" role="tablist">
            <button class="tab-nav-btn active" data-tab="tab-frame">
              <i class="ri-focus-2-line"></i> Frame & Color
            </button>
            <button class="tab-nav-btn" data-tab="tab-cockpit">
              <i class="ri-compass-3-line"></i> Cockpit & Seat
            </button>
            <button class="tab-nav-btn" data-tab="tab-wheels">
              <i class="ri-contrast-drop-2-line"></i> Wheels & Drive
            </button>
            <button class="tab-nav-btn" data-tab="tab-commuter">
              <i class="ri-shield-check-line"></i> Commuter Gear
            </button>
          </div>

          <!-- Tab Contents -->
          <div class="builder-tab-panes">
            <!-- TAB 1: FRAME & COLOR -->
            <div class="tab-pane active" id="tab-frame">
              <div class="config-section">
                <h4 class="config-title">1. Choose Frame Geometry</h4>
                <div class="options-grid">
                  ${Object.values(BIKE_BUILDER_DATA.frames).map(f => `
                    <div class="option-card ${this.state.frame === f.id ? 'selected' : ''}" data-type="frame" data-val="${f.id}">
                      <div class="option-card-top">
                        <span class="option-name">${f.name}</span>
                        <span class="option-price">${f.basePrice === 650 ? '$650' : '$' + f.basePrice}</span>
                      </div>
                      <p class="option-desc">${f.subtitle}</p>
                      <div class="option-tags">
                        <span class="tag-pill"><i class="ri-user-smile-line"></i> ${f.posture}</span>
                        <span class="tag-pill"><i class="ri-road-map-line"></i> ${f.terrain}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="config-section mt-4">
                <h4 class="config-title">2. Premium Hand-Finished Color</h4>
                <div class="color-swatches-grid">
                  ${BIKE_BUILDER_DATA.colors.map(c => `
                    <div class="color-swatch-item ${this.state.color === c.id ? 'selected' : ''}" data-color="${c.id}" title="${c.name} (${c.finish})">
                      <div class="swatch-circle" style="background: radial-gradient(circle at 30% 30%, ${c.accentHex}, ${c.hex} 60%, ${c.secondaryHex} 100%);">
                        <i class="ri-check-line swatch-check"></i>
                      </div>
                      <span class="swatch-name">${c.name}</span>
                      <span class="swatch-finish">${c.finish}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- TAB 2: COCKPIT & SADDLE -->
            <div class="tab-pane" id="tab-cockpit">
              <div class="config-section">
                <h4 class="config-title">3. Handlebars & Steering Posture</h4>
                <div class="options-grid">
                  ${Object.values(BIKE_BUILDER_DATA.handlebars).map(h => `
                    <div class="option-card ${this.state.handlebar === h.id ? 'selected' : ''}" data-type="handlebar" data-val="${h.id}">
                      <div class="option-card-top">
                        <span class="option-name">${h.name}</span>
                        <span class="option-price">${h.price === 0 ? 'Included' : '+$' + h.price}</span>
                      </div>
                      <p class="option-desc">${h.desc}</p>
                      <div class="option-tags">
                        <span class="tag-pill"><i class="ri-compass-line"></i> ${h.postureShift}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="config-section mt-4">
                <h4 class="config-title">4. Saddle & Hand Grips</h4>
                <div class="options-grid">
                  ${Object.values(BIKE_BUILDER_DATA.saddles).map(s => `
                    <div class="option-card ${this.state.saddle === s.id ? 'selected' : ''}" data-type="saddle" data-val="${s.id}">
                      <div class="option-card-top">
                        <div class="saddle-preview-chip" style="background-color: ${s.hex}"></div>
                        <span class="option-name">${s.name}</span>
                        <span class="option-price">${s.price === 0 ? 'Included' : '+$' + s.price}</span>
                      </div>
                      <p class="option-desc">${s.desc}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- TAB 3: WHEELS & DRIVE -->
            <div class="tab-pane" id="tab-wheels">
              <div class="config-section">
                <h4 class="config-title">5. Wheelset & Tires</h4>
                <div class="options-grid">
                  ${Object.values(BIKE_BUILDER_DATA.wheels).map(w => `
                    <div class="option-card ${this.state.wheels === w.id ? 'selected' : ''}" data-type="wheels" data-val="${w.id}">
                      <div class="option-card-top">
                        <span class="option-name">${w.name}</span>
                        <span class="option-price">${w.price === 0 ? 'Included' : '+$' + w.price}</span>
                      </div>
                      <p class="option-desc">${w.desc}</p>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="config-section mt-4">
                <h4 class="config-title">6. Drivetrain & Gearing</h4>
                <div class="options-grid">
                  ${Object.values(BIKE_BUILDER_DATA.drivetrains).map(d => `
                    <div class="option-card ${this.state.drivetrain === d.id ? 'selected' : ''}" data-type="drivetrain" data-val="${d.id}">
                      <div class="option-card-top">
                        <span class="option-name">${d.name}</span>
                        <span class="option-price">${d.price === 0 ? 'Included' : '+$' + d.price}</span>
                      </div>
                      <p class="option-desc">${d.desc}</p>
                      <div class="option-tags">
                        <span class="tag-pill tag-accent"><i class="ri-settings-4-line"></i> ${d.type}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- TAB 4: COMMUTER ADD-ONS -->
            <div class="tab-pane" id="tab-commuter">
              <div class="config-section">
                <h4 class="config-title">7. Factory Installed Commuter Accessories</h4>
                <p class="config-subtitle">All accessories chosen here are precision pre-installed by our master mechanics with torque specs.</p>
                
                <div class="addons-list">
                  ${BIKE_BUILDER_DATA.addons.map(addon => {
                    const isChecked = this.state.addons.includes(addon.id);
                    return `
                      <label class="addon-row ${isChecked ? 'active' : ''}">
                        <div class="addon-checkbox-box">
                          <input type="checkbox" class="addon-checkbox" value="${addon.id}" ${isChecked ? 'checked' : ''}>
                          <span class="custom-check-icon"><i class="ri-check-line"></i></span>
                        </div>
                        <div class="addon-info">
                          <div class="addon-header">
                            <span class="addon-name"><i class="${addon.icon}"></i> ${addon.name}</span>
                            <span class="addon-price">+$${addon.price}</span>
                          </div>
                          <p class="addon-desc">${addon.desc}</p>
                        </div>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderSVG() {
    const container = document.getElementById('bike-svg-container');
    if (!container) return;

    const colorObj = BIKE_BUILDER_DATA.colors.find(c => c.id === this.state.color) || BIKE_BUILDER_DATA.colors[0];
    const frameId = this.state.frame;
    const barId = this.state.handlebar;
    const wheelId = this.state.wheels;
    const saddleObj = BIKE_BUILDER_DATA.saddles[this.state.saddle];
    const driveId = this.state.drivetrain;
    const hasFrontRack = this.state.addons.includes('rack_front');
    const hasFenders = this.state.addons.includes('fenders');
    const hasDynamo = this.state.addons.includes('dynamo');
    const hasRearRack = this.state.addons.includes('rack_rear');
    const hasBell = this.state.addons.includes('bell');

    // Update backdrop glow with selected bike color
    const glow = document.getElementById('stage-glow');
    if (glow) {
      glow.style.background = `radial-gradient(circle at 50% 50%, ${colorObj.hex}44 0%, transparent 70%)`;
    }

    // Tire and rim parameters based on wheels
    let tireStroke = '#222';
    let sidewallColor = '#222';
    let tireWidth = 20;
    let rimRadius = 130;
    let rimStrokeWidth = 8;
    let rimColor = '#333';

    if (wheelId === 'gumwall') {
      sidewallColor = '#d6a366';
      tireStroke = '#1e1e1e';
      tireWidth = 22;
      rimStrokeWidth = 7;
      rimColor = '#444';
    } else if (wheelId === 'aero') {
      sidewallColor = '#15171a';
      tireStroke = '#15171a';
      tireWidth = 20;
      rimStrokeWidth = 24; // Deep dish aero
      rimColor = '#1e2126';
    } else if (wheelId === 'gravel') {
      sidewallColor = '#8a623a';
      tireStroke = '#292524';
      tireWidth = 28;
      rimStrokeWidth = 10;
      rimColor = '#3a3f47';
    }

    // Geometry coordinates
    // Rear axle: (210, 390)
    // Bottom bracket: (440, 390)
    // Front axle: (760, 390)
    let seatCluster = { x: 400, y: 200 };
    let headTop = { x: 700, y: 165 };
    let headBottom = { x: 715, y: 235 };
    let topTubePath = `M ${seatCluster.x} ${seatCluster.y} L ${headTop.x} ${headTop.y}`;

    if (frameId === 'stepthrough') {
      seatCluster = { x: 410, y: 220 };
      topTubePath = `M ${seatCluster.x} ${seatCluster.y} Q 480 320, ${headBottom.x - 10} ${headBottom.y - 10}`;
    } else if (frameId === 'fixie') {
      seatCluster = { x: 400, y: 180 };
      headTop = { x: 690, y: 180 };
      headBottom = { x: 705, y: 240 };
      topTubePath = `M ${seatCluster.x} ${seatCluster.y} L ${headTop.x} ${headTop.y}`;
    } else if (frameId === 'gravel') {
      seatCluster = { x: 395, y: 225 };
      headTop = { x: 705, y: 155 };
      headBottom = { x: 720, y: 225 };
      topTubePath = `M ${seatCluster.x} ${seatCluster.y} L ${headTop.x} ${headTop.y}`;
    }

    // Handlebar path
    let barPath = '';
    let barTapeColor = saddleObj.hex;
    if (barId === 'commuter') {
      barPath = `
        <!-- Riser stem & sweep -->
        <path d="M 700 165 L 702 125 Q 675 110, 640 120" stroke="#d1d5db" stroke-width="12" stroke-linecap="round" fill="none" />
        <path d="M 655 118 L 635 122" stroke="${barTapeColor}" stroke-width="16" stroke-linecap="round" />
      `;
    } else if (barId === 'bullhorn') {
      barPath = `
        <path d="M 700 165 L 705 130 L 735 130 Q 755 125, 760 100" stroke="#d1d5db" stroke-width="11" stroke-linecap="round" fill="none" />
        <path d="M 725 130 Q 752 125, 758 102" stroke="${barTapeColor}" stroke-width="15" stroke-linecap="round" fill="none" />
      `;
    } else if (barId === 'drop') {
      barPath = `
        <path d="M 700 165 L 705 135 L 730 135 C 755 135, 760 170, 740 190 L 715 195" stroke="#d1d5db" stroke-width="11" stroke-linecap="round" fill="none" />
        <path d="M 720 135 C 754 135, 758 168, 738 188 L 716 193" stroke="${barTapeColor}" stroke-width="15" stroke-linecap="round" fill="none" />
      `;
    } else if (barId === 'flat') {
      barPath = `
        <path d="M 700 165 L 705 135 L 680 135" stroke="#d1d5db" stroke-width="12" stroke-linecap="round" fill="none" />
        <circle cx="682" cy="135" r="8" fill="${barTapeColor}" />
      `;
    }

    // Saddle path
    let saddleSvg = '';
    if (this.state.saddle === 'leather') {
      saddleSvg = `
        <g id="saddle-group">
          <!-- Seatpost -->
          <line x1="${seatCluster.x}" y1="${seatCluster.y}" x2="${seatCluster.x - 18}" y2="${seatCluster.y - 65}" stroke="#9ca3af" stroke-width="12" stroke-linecap="round" />
          <!-- Rails & clamp -->
          <line x1="${seatCluster.x - 30}" y1="${seatCluster.y - 70}" x2="${seatCluster.x + 10}" y2="${seatCluster.y - 70}" stroke="#475569" stroke-width="5" />
          <!-- Brooks Leather Saddle Body -->
          <path d="M ${seatCluster.x - 48} ${seatCluster.y - 82} C ${seatCluster.x - 52} ${seatCluster.y - 70}, ${seatCluster.x - 10} ${seatCluster.y - 72}, ${seatCluster.x + 25} ${seatCluster.y - 74} C ${seatCluster.x + 35} ${seatCluster.y - 74}, ${seatCluster.x + 32} ${seatCluster.y - 82}, ${seatCluster.x - 48} ${seatCluster.y - 82} Z" fill="${saddleObj.hex}" stroke="#1c1917" stroke-width="1.5" />
          <!-- Rivets -->
          <circle cx="${seatCluster.x - 40}" cy="${seatCluster.y - 78}" r="2.5" fill="#f59e0b" />
          <circle cx="${seatCluster.x - 30}" cy="${seatCluster.y - 78}" r="2.5" fill="#f59e0b" />
          <circle cx="${seatCluster.x - 20}" cy="${seatCluster.y - 78}" r="2.5" fill="#f59e0b" />
          <circle cx="${seatCluster.x + 20}" cy="${seatCluster.y - 76}" r="2" fill="#f59e0b" />
        </g>
      `;
    } else {
      saddleSvg = `
        <g id="saddle-group">
          <line x1="${seatCluster.x}" y1="${seatCluster.y}" x2="${seatCluster.x - 18}" y2="${seatCluster.y - 65}" stroke="#9ca3af" stroke-width="12" stroke-linecap="round" />
          <path d="M ${seatCluster.x - 46} ${seatCluster.y - 80} Q ${seatCluster.x - 10} ${seatCluster.y - 72}, ${seatCluster.x + 26} ${seatCluster.y - 73} C ${seatCluster.x + 32} ${seatCluster.y - 77}, ${seatCluster.x - 42} ${seatCluster.y - 83}, ${seatCluster.x - 46} ${seatCluster.y - 80} Z" fill="${saddleObj.hex}" stroke="#111" stroke-width="1.5" />
        </g>
      `;
    }

    // Drivetrain paths
    let drivetrainSvg = '';
    if (driveId === 'belt') {
      drivetrainSvg = `
        <!-- Gates Carbon CDX Belt -->
        <circle cx="440" cy="390" r="38" fill="none" stroke="#e2e8f0" stroke-width="4" stroke-dasharray="3,3" />
        <circle cx="210" cy="390" r="18" fill="none" stroke="#e2e8f0" stroke-width="4" stroke-dasharray="3,3" />
        <!-- Belt loop -->
        <path d="M 440 352 L 210 372 M 440 428 L 210 408" stroke="#ef4444" stroke-width="4.5" />
        <circle cx="440" cy="390" r="32" fill="#18181b" stroke="#ef4444" stroke-width="2" />
      `;
    } else if (driveId === 'hub8') {
      drivetrainSvg = `
        <!-- Shimano Nexus Hub + Chain -->
        <circle cx="210" cy="390" r="28" fill="#475569" stroke="#94a3b8" stroke-width="3" />
        <circle cx="440" cy="390" r="36" fill="#1e293b" stroke="#cbd5e1" stroke-width="3" />
        <path d="M 440 354 L 210 374 M 440 426 L 210 406" stroke="#94a3b8" stroke-width="4" stroke-dasharray="6,2" />
      `;
    } else if (driveId === 'grx11') {
      drivetrainSvg = `
        <!-- Derailleur Cassette & Chain -->
        <circle cx="210" cy="390" r="32" fill="#334155" stroke="#cbd5e1" stroke-width="2" />
        <path d="M 210 400 L 214 430 L 222 432" stroke="#64748b" stroke-width="5" stroke-linecap="round" fill="none" />
        <circle cx="214" cy="430" r="5" fill="#f59e0b" />
        <circle cx="440" cy="390" r="34" fill="#0f172a" stroke="#cbd5e1" stroke-width="3" />
        <path d="M 440 356 L 210 374 M 440 424 L 214 430" stroke="#cbd5e1" stroke-width="3.5" stroke-dasharray="6,2" />
      `;
    } else {
      drivetrainSvg = `
        <!-- Classic Single Speed Chain -->
        <circle cx="440" cy="390" r="36" fill="#09090b" stroke="#e4e4e7" stroke-width="3" />
        <circle cx="210" cy="390" r="16" fill="#3f3f46" stroke="#e4e4e7" stroke-width="2" />
        <path d="M 440 354 L 210 374 M 440 426 L 210 406" stroke="#d4d4d8" stroke-width="4" stroke-dasharray="5,2" />
      `;
    }

    // Spokes generator
    let rearSpokes = '';
    let frontSpokes = '';
    for (let i = 0; i < 24; i++) {
      const angle = (i * 15 * Math.PI) / 180;
      const x1 = 210 + Math.cos(angle) * (rimRadius - 8);
      const y1 = 390 + Math.sin(angle) * (rimRadius - 8);
      rearSpokes += `<line x1="210" y1="390" x2="${x1}" y2="${y1}" stroke="#9ca3af" stroke-width="1.2" opacity="0.65" />`;

      const x2 = 760 + Math.cos(angle) * (rimRadius - 8);
      const y2 = 390 + Math.sin(angle) * (rimRadius - 8);
      frontSpokes += `<line x1="760" y1="390" x2="${x2}" y2="${y2}" stroke="#9ca3af" stroke-width="1.2" opacity="0.65" />`;
    }

    // Optional Addons
    const frontRackSvg = hasFrontRack ? `
      <!-- Front Porteur Bamboo Deck Rack -->
      <g id="front-rack">
        <path d="M 760 390 L 760 270 L 830 270" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round" fill="none" />
        <line x1="715" y1="235" x2="780" y2="270" stroke="#94a3b8" stroke-width="4" />
        <!-- Bamboo Deck slats -->
        <rect x="735" y="262" width="105" height="7" rx="3" fill="#d97706" stroke="#92400e" stroke-width="1" />
      </g>
    ` : '';

    const rearRackSvg = hasRearRack ? `
      <!-- Rear Touring Pannier Rack -->
      <g id="rear-rack">
        <path d="M 210 390 L 230 230 L 320 230" stroke="#94a3b8" stroke-width="5" stroke-linecap="round" fill="none" />
        <line x1="230" y1="230" x2="190" y2="230" stroke="#94a3b8" stroke-width="5" stroke-linecap="round" />
        <line x1="${seatCluster.x}" y1="${seatCluster.y + 10}" x2="230" y2="230" stroke="#64748b" stroke-width="4" />
      </g>
    ` : '';

    const fendersSvg = hasFenders ? `
      <!-- Full Anodized Alloy Fenders -->
      <g id="fenders-group">
        <!-- Rear Fender Arc -->
        <path d="M 120 370 A 148 148 0 0 1 310 270" stroke="#1e293b" stroke-width="10" stroke-linecap="round" fill="none" />
        <line x1="210" y1="390" x2="135" y2="355" stroke="#94a3b8" stroke-width="2.5" />
        <line x1="210" y1="390" x2="280" y2="280" stroke="#94a3b8" stroke-width="2.5" />

        <!-- Front Fender Arc -->
        <path d="M 670 280 A 148 148 0 0 1 840 430" stroke="#1e293b" stroke-width="10" stroke-linecap="round" fill="none" />
        <line x1="760" y1="390" x2="825" y2="420" stroke="#94a3b8" stroke-width="2.5" />
      </g>
    ` : '';

    const dynamoSvg = hasDynamo ? `
      <!-- Dynamo Light & Hub -->
      <g id="dynamo-light">
        <circle cx="760" cy="390" r="16" fill="#0284c7" stroke="#38bdf8" stroke-width="3" />
        <!-- Vintage bullet light -->
        <path d="M 718 215 L 740 215 L 744 205 L 718 205 Z" fill="#e2e8f0" stroke="#334155" stroke-width="1.5" />
        <circle cx="744" cy="210" r="6" fill="#fef08a" />
        <polygon id="headlight-beam" points="748,206 940,160 940,280 748,214" fill="url(#beam-gradient)" opacity="0.85" />
      </g>
    ` : '';

    const bellSvg = hasBell ? `
      <!-- Brass Bell on Stem -->
      <g id="brass-bell">
        <circle cx="692" cy="148" r="8" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
        <circle cx="690" cy="146" r="3" fill="#fef3c7" opacity="0.8" />
      </g>
    ` : '';

    // Complete SVG markup
    const svgCode = `
      <svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" class="bike-render-svg" id="active-bike-svg">
        <defs>
          <!-- Frame Color Gradient with Sheen -->
          <linearGradient id="frameGradient" x1="0%" y1="0%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="${colorObj.hex}" />
            <stop offset="45%" stop-color="${colorObj.accentHex}" stop-opacity="0.65" />
            <stop offset="60%" stop-color="${colorObj.hex}" />
            <stop offset="100%" stop-color="${colorObj.secondaryHex}" />
          </linearGradient>

          <!-- Headlight Beam Gradient -->
          <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.75" />
            <stop offset="50%" stop-color="#fef08a" stop-opacity="0.25" />
            <stop offset="100%" stop-color="#fef08a" stop-opacity="0.0" />
          </linearGradient>

          <!-- Drop Shadow for Realistic Grounding -->
          <filter id="bike-ground-shadow" x="-10%" y="-10%" width="120%" height="150%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="14" />
            <feOffset dx="0" dy="24" result="offsetblur" />
            <feFlood flood-color="#000000" flood-opacity="0.45" />
            <feComposite in2="offsetblur" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <!-- Floor Shadow -->
        <ellipse cx="485" cy="515" rx="360" ry="22" fill="#000000" opacity="0.38" filter="blur(10px)" />

        <!-- ================= WHEELS LAYER ================= -->
        <g id="rear-wheel" class="wheel-group">
          <!-- Outer Tire Tread -->
          <circle cx="210" cy="390" r="${rimRadius + tireWidth / 2}" fill="none" stroke="${tireStroke}" stroke-width="${tireWidth}" />
          <!-- Sidewall (e.g. Gumwall Tan or Stealth) -->
          <circle cx="210" cy="390" r="${rimRadius + tireWidth / 2 - 2}" fill="none" stroke="${sidewallColor}" stroke-width="${tireWidth - 6}" />
          <!-- Rim -->
          <circle cx="210" cy="390" r="${rimRadius}" fill="none" stroke="${rimColor}" stroke-width="${rimStrokeWidth}" />
          <!-- Spokes -->
          ${rearSpokes}
          <!-- Rear Hub -->
          <circle cx="210" cy="390" r="14" fill="#0f172a" stroke="#cbd5e1" stroke-width="2" />
        </g>

        <g id="front-wheel" class="wheel-group">
          <!-- Outer Tire Tread -->
          <circle cx="760" cy="390" r="${rimRadius + tireWidth / 2}" fill="none" stroke="${tireStroke}" stroke-width="${tireWidth}" />
          <!-- Sidewall -->
          <circle cx="760" cy="390" r="${rimRadius + tireWidth / 2 - 2}" fill="none" stroke="${sidewallColor}" stroke-width="${tireWidth - 6}" />
          <!-- Rim -->
          <circle cx="760" cy="390" r="${rimRadius}" fill="none" stroke="${rimColor}" stroke-width="${rimStrokeWidth}" />
          <!-- Spokes -->
          ${frontSpokes}
          <!-- Front Hub -->
          <circle cx="760" cy="390" r="14" fill="#0f172a" stroke="#cbd5e1" stroke-width="2" />
        </g>

        <!-- Fenders (Under frame / over wheels) -->
        ${fendersSvg}

        <!-- Rear & Front Cargo Racks -->
        ${rearRackSvg}
        ${frontRackSvg}

        <!-- ================= MAIN FRAME LAYER ================= -->
        <g id="main-frame" class="frame-group" filter="url(#bike-ground-shadow)">
          <!-- Chainstay: BB (440,390) to Rear Axle (210,390) -->
          <line x1="440" y1="390" x2="210" y2="390" stroke="url(#frameGradient)" stroke-width="16" stroke-linecap="round" />
          
          <!-- Seatstay: SeatCluster to Rear Axle (210,390) -->
          <line x1="${seatCluster.x}" y1="${seatCluster.y}" x2="210" y2="390" stroke="url(#frameGradient)" stroke-width="15" stroke-linecap="round" />

          <!-- Downtube: HeadBottom to BB (440,390) -->
          <line x1="${headBottom.x}" y1="${headBottom.y}" x2="440" y2="390" stroke="url(#frameGradient)" stroke-width="22" stroke-linecap="round" />

          <!-- Seat Tube: SeatCluster to BB (440,390) -->
          <line x1="${seatCluster.x}" y1="${seatCluster.y}" x2="440" y2="390" stroke="url(#frameGradient)" stroke-width="20" stroke-linecap="round" />

          <!-- Top Tube (Dynamic geometry path) -->
          <path d="${topTubePath}" stroke="url(#frameGradient)" stroke-width="19" stroke-linecap="round" fill="none" />

          <!-- Head Tube: headTop to headBottom -->
          <line x1="${headTop.x}" y1="${headTop.y}" x2="${headBottom.x}" y2="${headBottom.y}" stroke="url(#frameGradient)" stroke-width="24" stroke-linecap="round" />

          <!-- Front Fork: headBottom to Front Axle (760, 390) -->
          <line x1="${headBottom.x}" y1="${headBottom.y}" x2="760" y2="390" stroke="#1f2937" stroke-width="18" stroke-linecap="round" />
          <!-- Fork Chrome Crown Blade Accent -->
          <line x1="${headBottom.x}" y1="${headBottom.y}" x2="745" y2="340" stroke="url(#frameGradient)" stroke-width="16" stroke-linecap="round" />

          <!-- Antigravity Velo Logo Crest Badge on Headtube -->
          <circle cx="${(headTop.x + headBottom.x) / 2}" cy="${(headTop.y + headBottom.y) / 2}" r="6.5" fill="#d4af37" />
        </g>

        <!-- ================= DRIVETRAIN LAYER ================= -->
        <g id="drivetrain-assembly">
          ${drivetrainSvg}
          <!-- Crankarm and pedals -->
          <line x1="440" y1="390" x2="485" y2="445" stroke="#94a3b8" stroke-width="9" stroke-linecap="round" />
          <line x1="485" y1="445" x2="510" y2="445" stroke="#1e293b" stroke-width="7" stroke-linecap="round" />
          <!-- Bottom Bracket Center Shell -->
          <circle cx="440" cy="390" r="16" fill="#334155" stroke="#94a3b8" stroke-width="2" />
        </g>

        <!-- ================= SADDLE & COCKPIT LAYER ================= -->
        ${saddleSvg}
        ${barPath}
        ${dynamoSvg}
        ${bellSvg}
      </svg>
    `;

    container.innerHTML = svgCode;
  }

  updateControls() {
    // Update frame selection cards
    document.querySelectorAll('.option-card[data-type="frame"]').forEach(card => {
      card.classList.toggle('selected', card.getAttribute('data-val') === this.state.frame);
    });

    // Update color swatches
    document.querySelectorAll('.color-swatch-item').forEach(swatch => {
      swatch.classList.toggle('selected', swatch.getAttribute('data-color') === this.state.color);
    });

    // Update handlebar cards
    document.querySelectorAll('.option-card[data-type="handlebar"]').forEach(card => {
      card.classList.toggle('selected', card.getAttribute('data-val') === this.state.handlebar);
    });

    // Update saddle cards
    document.querySelectorAll('.option-card[data-type="saddle"]').forEach(card => {
      card.classList.toggle('selected', card.getAttribute('data-val') === this.state.saddle);
    });

    // Update wheels cards
    document.querySelectorAll('.option-card[data-type="wheels"]').forEach(card => {
      card.classList.toggle('selected', card.getAttribute('data-val') === this.state.wheels);
    });

    // Update drivetrain cards
    document.querySelectorAll('.option-card[data-type="drivetrain"]').forEach(card => {
      card.classList.toggle('selected', card.getAttribute('data-val') === this.state.drivetrain);
    });

    // Update addon checkboxes
    document.querySelectorAll('.addon-row').forEach(row => {
      const checkbox = row.querySelector('.addon-checkbox');
      if (checkbox) {
        const isChecked = this.state.addons.includes(checkbox.value);
        checkbox.checked = isChecked;
        row.classList.toggle('active', isChecked);
      }
    });

    // Update preset pills active state
    document.querySelectorAll('.preset-pill').forEach(pill => {
      const pId = pill.getAttribute('data-preset');
      const preset = BIKE_BUILDER_DATA.presets.find(p => p.id === pId);
      if (preset) {
        const isMatch = preset.frame === this.state.frame && preset.color === this.state.color;
        pill.classList.toggle('active', isMatch);
      }
    });
  }

  updateSpecs() {
    const totals = this.calculateTotals();

    const priceEl = document.getElementById('spec-total-price');
    if (priceEl) priceEl.textContent = `$${totals.price.toLocaleString()}`;

    const weightEl = document.getElementById('spec-weight');
    if (weightEl) {
      weightEl.innerHTML = `${totals.weightKg} kg <small>(${totals.weightLbs} lbs)</small>`;
    }

    const postureEl = document.getElementById('spec-posture');
    if (postureEl) {
      const frameObj = BIKE_BUILDER_DATA.frames[this.state.frame];
      const barObj = BIKE_BUILDER_DATA.handlebars[this.state.handlebar];
      postureEl.textContent = `${frameObj.posture} (${barObj.postureShift})`;
    }
  }

  attachEventListeners() {
    // Preset buttons
    this.container.addEventListener('click', (e) => {
      const presetBtn = e.target.closest('.preset-pill');
      if (presetBtn) {
        const presetId = presetBtn.getAttribute('data-preset');
        this.applyPreset(presetId);
        return;
      }

      // Hotspots on bike preview
      const hotspot = e.target.closest('.hotspot-btn');
      if (hotspot) {
        const tabId = hotspot.getAttribute('data-tab');
        this.switchTab(tabId);
        return;
      }

      // Tab Navigation
      const tabBtn = e.target.closest('.tab-nav-btn');
      if (tabBtn) {
        const tabId = tabBtn.getAttribute('data-tab');
        this.switchTab(tabId);
        return;
      }

      // Option Card Selection (Frame, Handlebar, Saddle, Wheels, Drivetrain)
      const optionCard = e.target.closest('.option-card');
      if (optionCard) {
        const type = optionCard.getAttribute('data-type');
        const val = optionCard.getAttribute('data-val');
        if (type && val) {
          this.setState({ [type]: val });
        }
        return;
      }

      // Color Swatch Selection
      const colorSwatch = e.target.closest('.color-swatch-item');
      if (colorSwatch) {
        const colorId = colorSwatch.getAttribute('data-color');
        if (colorId) {
          this.setState({ color: colorId });
        }
        return;
      }

      // Stage action: Toggle Light
      if (e.target.closest('#btn-toggle-light')) {
        const beam = document.getElementById('headlight-beam');
        if (beam) {
          const current = beam.getAttribute('opacity') || '0.85';
          beam.setAttribute('opacity', current === '0' ? '0.85' : '0');
        } else {
          // If dynamo addon not active, notify user
          if (window.showToast) {
            window.showToast('Add the Dynamo Hub & LED Light under Commuter Gear to toggle beam!', 'info');
          }
        }
        return;
      }

      // Stage action: Spin Wheels
      if (e.target.closest('#btn-spin-wheels')) {
        const wheels = document.querySelectorAll('.wheel-group');
        wheels.forEach(w => {
          w.classList.add('spinning');
          setTimeout(() => w.classList.remove('spinning'), 2000);
        });
        return;
      }

      // Add Custom Bike to Cart
      if (e.target.closest('#btn-add-bike-cart')) {
        this.addBikeToCart();
        return;
      }
    });

    // Addon Checkboxes change event
    this.container.addEventListener('change', (e) => {
      if (e.target.classList.contains('addon-checkbox')) {
        const addonId = e.target.value;
        let newAddons = [...this.state.addons];
        if (e.target.checked) {
          if (!newAddons.includes(addonId)) newAddons.push(addonId);
        } else {
          newAddons = newAddons.filter(id => id !== addonId);
        }
        this.setState({ addons: newAddons });
      }
    });

    // Bike Name input
    const nameInput = document.getElementById('bike-custom-name');
    if (nameInput) {
      nameInput.addEventListener('input', (e) => {
        this.state.bikeName = e.target.value.trim() || 'My Custom Steed';
      });
    }
  }

  switchTab(tabId) {
    document.querySelectorAll('.tab-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });
    document.querySelectorAll('.tab-pane').forEach(pane => {
      pane.classList.toggle('active', pane.id === tabId);
    });
  }

  addBikeToCart() {
    const totals = this.calculateTotals();
    const frameObj = BIKE_BUILDER_DATA.frames[this.state.frame];
    const colorObj = BIKE_BUILDER_DATA.colors.find(c => c.id === this.state.color);
    const barObj = BIKE_BUILDER_DATA.handlebars[this.state.handlebar];
    const wheelObj = BIKE_BUILDER_DATA.wheels[this.state.wheels];
    const saddleObj = BIKE_BUILDER_DATA.saddles[this.state.saddle];
    const driveObj = BIKE_BUILDER_DATA.drivetrains[this.state.drivetrain];

    const addonNames = this.state.addons.map(aId => {
      const a = BIKE_BUILDER_DATA.addons.find(ad => ad.id === aId);
      return a ? a.name : aId;
    });

    const customBikeItem = {
      id: `custom-bike-${Date.now()}`,
      isCustomBike: true,
      name: this.state.bikeName || `${colorObj.name} ${frameObj.name}`,
      category: 'custom-bike',
      price: totals.price,
      quantity: 1,
      image: 'images/bike-urban.jpg', // Reference realistic photo
      specsSummary: {
        'Frame': `${frameObj.name} (${colorObj.name})`,
        'Handlebars': barObj.name,
        'Wheelset': wheelObj.name,
        'Saddle': saddleObj.name,
        'Drivetrain': driveObj.name,
        'Commuter Add-ons': addonNames.length > 0 ? addonNames.join(', ') : 'None',
        'Weight': `${totals.weightKg} kg`
      }
    };

    if (window.cartManager) {
      window.cartManager.addItem(customBikeItem);
      window.cartManager.openDrawer();
    }
  }
}

// Global initialization hook (supports both dynamic #bike-builder-app and pure-CSS builder in index.html)
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('bike-builder-app')) {
    window.bikeBuilder = new BikeBuilder();
    return;
  }

  // Sync live configuration, pricing (INR), and presets for the SVG builder in index.html
  const COLOR_MAP = {
    'color-emerald': { name: 'British Racing Green', price: 0 },
    'color-stealth': { name: 'Matte Stealth Black', price: 0 },
    'color-sand': { name: 'Mojave Sand', price: 0 },
    'color-cyan': { name: 'Celestial Cyan', price: 0 },
    'color-terracotta': { name: 'Sienna Terracotta', price: 0 },
    'color-chrome': { name: 'Raw Brushed Titanium', price: 9500 }
  };
  const FRAME_MAP = {
    'frame-urban': { name: 'Urban Diamond Geometry', price: 54000 },
    'frame-stepthrough': { name: 'Step-Through City Frame', price: 56000 },
    'frame-gravel': { name: 'All-Road Gravel Geometry', price: 62000 },
    'frame-fixie': { name: 'Heritage Track Fixie', price: 48000 }
  };
  const BAR_MAP = {
    'bar-commuter': { name: 'Commuter Swept Riser', price: 3500 },
    'bar-bullhorn': { name: 'Pursuit Bullhorn', price: 4200 },
    'bar-drop': { name: 'Flared Gravel Drop', price: 5800 },
    'bar-flat': { name: 'Urban Flat Bar', price: 2800 }
  };
  const SADDLE_MAP = {
    'saddle-leather': { name: 'Brooks Honey Leather', price: 8900 },
    'saddle-gel': { name: 'Ergonomic Gel Comfort', price: 4500 },
    'saddle-canvas': { name: 'All-Weather Vulcanized Canvas', price: 6900 }
  };
  const WHEEL_MAP = {
    'wheels-gumwall': { name: 'Tan Gumwall City Slicks', price: 9800 },
    'wheels-aero': { name: 'Deep-Section Aero Alloys', price: 13500 },
    'wheels-gravel': { name: '700x42c Knobby All-Road', price: 11800 }
  };
  const DRIVE_MAP = {
    'drive-belt': { name: 'Gates Carbon Belt Drive CDX', price: 15500 },
    'drive-hub8': { name: 'Shimano Alfine 8-Speed Internal', price: 19900 },
    'drive-grx11': { name: '1x11 Wide-Range Derailleur', price: 13200 },
    'drive-single': { name: 'Single Speed 48x16', price: 5200 }
  };
  const ADDON_MAP = {
    'addon-fenders': { name: 'Full Alloy Fenders', price: 3500 },
    'addon-front-rack': { name: 'Bamboo Front Porteur Rack', price: 5400 },
    'addon-rear-rack': { name: 'Tubular Rear Pannier Rack', price: 4600 },
    'addon-dynamo': { name: 'Hub Dynamo Lighting', price: 8900 },
    'addon-bell': { name: 'Harmonic Brass Bell', price: 1800 }
  };

  function syncPureCssBikeConfig() {
    const checkedId = (name, fallback) => {
      const el = document.querySelector(`input[name="${name}"]:checked`);
      return el ? el.id : fallback;
    };

    const frame = FRAME_MAP[checkedId('bike-frame', 'frame-urban')] || FRAME_MAP['frame-urban'];
    const color = COLOR_MAP[checkedId('bike-color', 'color-emerald')] || COLOR_MAP['color-emerald'];
    const bar = BAR_MAP[checkedId('bike-bar', 'bar-commuter')] || BAR_MAP['bar-commuter'];
    const saddle = SADDLE_MAP[checkedId('bike-saddle', 'saddle-leather')] || SADDLE_MAP['saddle-leather'];
    const wheels = WHEEL_MAP[checkedId('bike-wheels', 'wheels-gumwall')] || WHEEL_MAP['wheels-gumwall'];
    const drive = DRIVE_MAP[checkedId('bike-drive', 'drive-belt')] || DRIVE_MAP['drive-belt'];

    let total = frame.price + color.price + bar.price + saddle.price + wheels.price + drive.price;
    const activeAddons = [];
    Object.keys(ADDON_MAP).forEach(id => {
      const cb = document.getElementById(id);
      if (cb && cb.checked) {
        total += ADDON_MAP[id].price;
        activeAddons.push(ADDON_MAP[id].name);
      }
    });

    const priceEl = document.querySelector('.summary-price-box .price-value');
    if (priceEl) {
      priceEl.textContent = `₹${total.toLocaleString('en-IN')}`;
    }

    window.currentBikeConfig = {
      frame: frame.name,
      color: color.name,
      handlebars: bar.name,
      saddle: saddle.name,
      wheels: wheels.name,
      drivetrain: drive.name,
      addons: activeAddons,
      price: total
    };
  }

  document.querySelectorAll('.builder-radio-control, input[id^="addon-"]').forEach(input => {
    input.addEventListener('change', syncPureCssBikeConfig);
  });
  syncPureCssBikeConfig();
});
