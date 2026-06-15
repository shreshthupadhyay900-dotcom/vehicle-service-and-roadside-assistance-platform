// AutoResQ AI Screens Definition
window.AutoResQScreens = {

  login: `
    <div class="login-page-wrap">

      <!-- Left Panel: Branding -->
      <div class="login-left-panel">
        <div class="login-brand-logo">
          <svg width="52" height="52" viewBox="0 0 28 28" fill="none">
            <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" fill="url(#loginLogoGrad)" stroke="#00E5FF" stroke-width="1.5"/>
            <circle cx="14" cy="14" r="3.5" fill="#00E5FF" filter="drop-shadow(0 0 8px #00E5FF)"/>
            <defs>
              <linearGradient id="loginLogoGrad" x1="2" y1="2" x2="26" y2="26">
                <stop offset="0%" stop-color="#00E5FF" stop-opacity="0.3"/>
                <stop offset="100%" stop-color="#0066FF" stop-opacity="0.1"/>
              </linearGradient>
            </defs>
          </svg>
          <span class="login-brand-name">AutoResQ <span style="color: var(--accent-cyan);">AI</span></span>
        </div>

        <div class="login-tagline-block">
          <div class="login-tag-pill">🚗 Next-Gen Automotive AI</div>
          <h1 class="login-hero-headline">Drive Smarter.<br/>Stay Safer.</h1>
          <p class="login-hero-subtext">Your intelligent vehicle co-pilot. Real-time diagnostics, emergency rescue, and predictive maintenance — all in one platform.</p>
        </div>

        <div class="login-stats-row">
          <div class="login-stat">
            <span class="login-stat-val">50K+</span>
            <span class="login-stat-label">Vehicles Protected</span>
          </div>
          <div class="login-stat-divider"></div>
          <div class="login-stat">
            <span class="login-stat-val">95%</span>
            <span class="login-stat-label">AI Accuracy</span>
          </div>
          <div class="login-stat-divider"></div>
          <div class="login-stat">
            <span class="login-stat-val">12K+</span>
            <span class="login-stat-label">Emergencies Resolved</span>
          </div>
        </div>
      </div>

      <!-- Right Panel: Auth Form -->
      <div class="login-right-panel">
        <div class="login-form-card glass-card">

          <!-- Toggle tabs -->
          <div class="login-tab-row">
            <button class="login-tab active" id="tab-signin" onclick="switchAuthTab('signin')">Sign In</button>
            <button class="login-tab" id="tab-signup" onclick="switchAuthTab('signup')">Create Account</button>
          </div>

          <!-- ===== SIGN IN FORM ===== -->
          <div id="form-signin">
            <h2 class="login-form-title">Welcome back</h2>
            <p class="login-form-subtitle">Sign in to your AutoResQ AI account</p>

            <!-- Social Login -->
            <div class="social-login-row">
              <button class="social-btn" onclick="handleSocialLogin('Google')">
                <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M5.27 9.76A7.08 7.08 0 0 1 19 10.2h-7v3.6h4a4.86 4.86 0 0 1-2.1 2.52v2.1h2.14A7.19 7.19 0 0 0 19 10.4a8.16 8.16 0 0 0-.13-1.2"/><path fill="#4285F4" d="M12 19.6c1.8 0 3.31-.6 4.41-1.6l-2.14-2.1c-.6.4-1.37.64-2.27.64-1.75 0-3.23-1.18-3.76-2.77H6.02v2.17A7.2 7.2 0 0 0 12 19.6"/><path fill="#FBBC05" d="M8.24 13.77A4.3 4.3 0 0 1 8 12c0-.62.11-1.22.24-1.77V8.06H6.02A7.2 7.2 0 0 0 4.8 12c0 1.16.28 2.26.76 3.24l1.96-1.53z"/><path fill="#34A853" d="M12 7.4c.99 0 1.88.34 2.58 1l1.93-1.93A6.86 6.86 0 0 0 12 4.4a7.2 7.2 0 0 0-6.42 3.96l2.22 1.71C8.77 8.58 10.25 7.4 12 7.4z"/></svg>
                Continue with Google
              </button>
              <button class="social-btn" onclick="handleSocialLogin('Apple')">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                Continue with Apple
              </button>
            </div>

            <div class="auth-divider"><span>or continue with email</span></div>

            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" class="form-input" id="signin-email" placeholder="aryan@autoresq.ai" />
            </div>
            <div class="form-group">
              <label class="form-label" style="display:flex; justify-content:space-between;">
                Password
                <a class="forgot-link" onclick="">Forgot password?</a>
              </label>
              <div class="password-input-wrap">
                <input type="password" class="form-input" id="signin-password" placeholder="Enter your password" onkeydown="if(event.key==='Enter') handleLogin()" />
                <button class="pwd-toggle" onclick="togglePwdVisibility('signin-password', this)">👁</button>
              </div>
            </div>

            <div class="remember-row">
              <label class="checkbox-label">
                <input type="checkbox" id="remember-me" checked />
                <span class="checkmark"></span>
                Keep me signed in
              </label>
            </div>

            <button class="btn btn-primary login-submit-btn" onclick="handleLogin()">
              Sign In to AutoResQ AI →
            </button>

            <p class="login-switch-text">Don't have an account? <a onclick="switchAuthTab('signup')">Create one free</a></p>
          </div>

          <!-- ===== SIGN UP FORM ===== -->
          <div id="form-signup" style="display:none;">
            <h2 class="login-form-title">Create account</h2>
            <p class="login-form-subtitle">Join 50,000+ drivers on AutoResQ AI</p>

            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label">First Name</label>
                <input type="text" class="form-input" id="signup-fname" placeholder="Aryan" />
              </div>
              <div class="form-group">
                <label class="form-label">Last Name</label>
                <input type="text" class="form-input" id="signup-lname" placeholder="Sharma" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" class="form-input" id="signup-email" placeholder="aryan@autoresq.ai" />
            </div>
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <div class="phone-input-wrap">
                <span class="phone-prefix">🇮🇳 +91</span>
                <input type="tel" class="form-input phone-input" id="signup-phone" placeholder="98765 43210" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Create Password</label>
              <div class="password-input-wrap">
                <input type="password" class="form-input" id="signup-password" placeholder="Min. 8 characters" />
                <button class="pwd-toggle" onclick="togglePwdVisibility('signup-password', this)">👁</button>
              </div>
            </div>

            <div class="terms-row">
              <label class="checkbox-label">
                <input type="checkbox" id="agree-terms" />
                <span class="checkmark"></span>
                I agree to the <a>Terms of Service</a> &amp; <a>Privacy Policy</a>
              </label>
            </div>

            <button class="btn btn-primary login-submit-btn" onclick="handleSignUp()">
              Create My Account →
            </button>

            <p class="login-switch-text">Already have an account? <a onclick="switchAuthTab('signin')">Sign in</a></p>
          </div>

        </div>
      </div>
    </div>
  `,

  landing: `
    <!-- Landing Page Navbar -->
    <nav class="landing-nav">
      <div class="nav-logo" onclick="showScreen('landing')">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style="vertical-align: middle; margin-right: 8px;">
          <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" fill="url(#logoGrad)" stroke="#00E5FF" stroke-width="1.5"/>
          <circle cx="14" cy="14" r="3" fill="#00E5FF"/>
        </svg>
        <span style="font-family: var(--font-display); font-weight: 700; font-size: 22px; color: white;">AutoResQ <span style="color: var(--accent-cyan);">AI</span></span>
      </div>
      <div style="display: flex; gap: 32px; align-items: center;">
        <a onclick="showScreen('dashboard')" style="color: var(--text-secondary); cursor: pointer; font-weight: 500; transition: var(--transition-fast);">Go to App</a>
        <a onclick="showScreen('login')" style="color: var(--text-muted); cursor: pointer; font-weight: 500; font-size: 14px; transition: var(--transition-fast);">Sign Out</a>
        <button class="btn btn-primary" onclick="showScreen('dashboard')">Launch Dashboard</button>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="landing-hero">
      <div class="hero-content">
        <div class="hero-badge">
          <span style="font-size: 8px; color: var(--accent-cyan); animation: pulseOuter 1s infinite alternate;">●</span> Next-Gen AI Vehicle Safety
        </div>
        <h1 class="hero-title">Your AI Mechanic<br/>in Your Pocket</h1>
        <div class="hero-subtitle">Predict. Prevent. Rescue.</div>
        <p class="hero-desc">Experience the future of automotive safety. Real-time diagnostics, intelligent breakdown prediction, and instantaneous emergency dispatch powered by advanced machine learning.</p>
        
        <div class="hero-ctas">
          <button class="btn btn-sos" onclick="showScreen('sos')">🚨 Get Emergency SOS</button>
          <button class="btn btn-secondary" onclick="showScreen('ai-doctor')">🤖 Try AI Vehicle Doctor</button>
        </div>

        <div class="hero-stats">
          <div class="hero-stat-item">
            <span class="hero-stat-val">50,000+</span>
            <span class="hero-stat-label">Vehicles Protected</span>
          </div>
          <div class="hero-stat-item">
            <span class="hero-stat-val">12,000+</span>
            <span class="hero-stat-label">Emergencies Resolved</span>
          </div>
          <div class="hero-stat-item">
            <span class="hero-stat-val">95%</span>
            <span class="hero-stat-label">Prediction Accuracy</span>
          </div>
        </div>
      </div>

      <div class="hero-visual">
        <div class="vehicle-3d-wrap">
          <div class="vehicle-glow"></div>
          <svg class="svg-car-futuristic" viewBox="0 0 500 350" fill="none">
            <!-- Grid lines for futuristic vibe -->
            <path d="M 50,300 L 450,300 M 50,260 L 450,260 M 50,220 L 450,220 M 100,150 L 400,150" stroke="rgba(0, 229, 255, 0.05)" stroke-width="1" />
            <!-- Perspective lines -->
            <path d="M 50,300 L 250,150 M 450,300 L 250,150" stroke="rgba(0, 229, 255, 0.08)" stroke-width="1" />
            
            <!-- Car Silhouette (Futuristic Cyberpunk Truck/Coupe) -->
            <g transform="translate(40, 60)">
              <!-- Underglow -->
              <ellipse cx="210" cy="180" rx="140" ry="15" fill="rgba(0, 229, 255, 0.4)" filter="blur(10px)"/>
              
              <!-- Car body -->
              <path d="M 40,160 Q 60,110 120,95 L 230,85 Q 260,85 280,105 L 350,140 Q 380,145 385,160 L 390,175 L 30,175 Z" fill="url(#carBodyGrad)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
              
              <!-- Windows/Cockpit -->
              <path d="M 140,100 L 225,92 Q 245,92 258,105 L 290,135 L 175,135 Z" fill="rgba(0, 229, 255, 0.25)" stroke="var(--accent-cyan)" stroke-width="1"/>
              <path d="M 125,103 L 135,101 L 170,135 L 155,135 Z" fill="rgba(0, 229, 255, 0.1)" stroke="rgba(0,229,255,0.4)"/>
              
              <!-- Wheels with glowing rims -->
              <g transform="translate(90, 175)">
                <circle cx="0" cy="0" r="28" fill="#090D12" stroke="var(--accent-cyan)" stroke-width="2"/>
                <circle cx="0" cy="0" r="16" fill="none" stroke="var(--accent-blue)" stroke-width="2" stroke-dasharray="8 4"/>
                <circle cx="0" cy="0" r="6" fill="var(--accent-cyan)"/>
              </g>
              <g transform="translate(310, 175)">
                <circle cx="0" cy="0" r="28" fill="#090D12" stroke="var(--accent-cyan)" stroke-width="2"/>
                <circle cx="0" cy="0" r="16" fill="none" stroke="var(--accent-blue)" stroke-width="2" stroke-dasharray="8 4"/>
                <circle cx="0" cy="0" r="6" fill="var(--accent-cyan)"/>
              </g>

              <!-- Neon highlight strip -->
              <path d="M 45,150 L 375,150" stroke="var(--accent-blue)" stroke-width="2" opacity="0.8"/>
              <path d="M 80,140 L 220,130" stroke="var(--accent-cyan)" stroke-width="1" opacity="0.6"/>

              <!-- Headlights and taillights glows -->
              <path d="M 383,152 L 388,162" stroke="#FF3B30" stroke-width="3" filter="drop-shadow(0 0 5px #FF3B30)"/>
              <path d="M 32,152 L 38,158" stroke="var(--accent-cyan)" stroke-width="3" filter="drop-shadow(0 0 8px var(--accent-cyan))"/>
              
              <!-- Sensor beam -->
              <polygon points="32,155 0,110 0,220" fill="url(#sensorBeam)" opacity="0.15"/>
            </g>

            <!-- SVG gradients definitions -->
            <defs>
              <linearGradient id="carBodyGrad" x1="0" y1="80" x2="400" y2="180" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#0F151D"/>
                <stop offset="50%" stop-color="#16202C"/>
                <stop offset="100%" stop-color="#0F151D"/>
              </linearGradient>
              <linearGradient id="sensorBeam" x1="32" y1="155" x2="0" y2="160" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="var(--accent-cyan)"/>
                <stop offset="100%" stop-color="transparent"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="landing-section">
      <div class="section-header">
        <span class="section-tag">High-Tech Infrastructure</span>
        <h2 class="section-title">Engineered to Protect</h2>
        <p class="section-subtitle">AutoResQ AI integrates directly with your vehicle's telemetry data to provide real-time assurance and proactive assistance.</p>
      </div>

      <div class="features-grid">
        <div class="glass-card feature-card">
          <div class="feature-icon-wrap">🔬</div>
          <h3>AI Diagnosis</h3>
          <p>Scan engine warning lights, upload audio recordings of unusual engine sounds, or capture photos to diagnose issues in milliseconds.</p>
        </div>
        <div class="glass-card feature-card">
          <div class="feature-icon-wrap">🚨</div>
          <h3>Emergency SOS</h3>
          <p>Instant activation matches you with nearby dispatchers, captures GPS coordinates, and alerts family contacts in single tap.</p>
        </div>
        <div class="glass-card feature-card">
          <div class="feature-icon-wrap">📍</div>
          <h3>Live Tracking</h3>
          <p>Track dispatched emergency vehicles or matched mechanics dynamically in real-time, just like your favorite ride-hailing apps.</p>
        </div>
        <div class="glass-card feature-card">
          <div class="feature-icon-wrap">🔧</div>
          <h3>Predictive Maintenance</h3>
          <p>Our algorithms forecast component failures before they manifest, warning you about batteries, brakes, and belts ahead of time.</p>
        </div>
        <div class="glass-card feature-card">
          <div class="feature-icon-wrap">🛡️</div>
          <h3>Vehicle Health Score</h3>
          <p>A composite, multi-layered telemetry analysis scoring system keeping your vehicle safety profiles fully visible.</p>
        </div>
        <div class="glass-card feature-card">
          <div class="feature-icon-wrap">🔋</div>
          <h3>EV Assistance</h3>
          <p>EV-centric predictive battery models, smart range calculations, and localized charging station locator with availability details.</p>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="landing-section" style="background: var(--bg-primary);">
      <div class="section-header">
        <span class="section-tag">Trusted By Drivers</span>
        <h2 class="section-title">Saved By AutoResQ AI</h2>
        <p class="section-subtitle">Real feedback from drivers who escaped breakdowns and critical road emergencies using our platform.</p>
      </div>

      <div class="testimonials-slider">
        <div class="glass-card testimonial-card">
          <div>
            <div class="testimonial-rating">★★★★★</div>
            <p class="testimonial-quote">"My car made a weird rattling sound on the highway. AutoResQ AI diagnosed it as a loose alternator pulley immediately, saving me from a massive highway failure."</p>
          </div>
          <div class="testimonial-user">
            <div class="testimonial-avatar" style="background: #34C759; display: flex; align-items: center; justify-content: center; font-weight: bold; color: black;">MS</div>
            <div>
              <div class="testimonial-name">Marcus Sterling</div>
              <div class="testimonial-car">Tesla Model S Owner</div>
            </div>
          </div>
        </div>
        <div class="glass-card testimonial-card">
          <div>
            <div class="testimonial-rating">★★★★★</div>
            <p class="testimonial-quote">"I had a flat tire on a deserted forest road at 2 AM. Clicked the SOS, and a mechanic was matched, tracked, and arrived in under 18 minutes. Incredible!"</p>
          </div>
          <div class="testimonial-user">
            <div class="testimonial-avatar" style="background: #00E5FF; display: flex; align-items: center; justify-content: center; font-weight: bold; color: black;">SL</div>
            <div>
              <div class="testimonial-name">Sarah Jenkins</div>
              <div class="testimonial-car">Rivian R1S Owner</div>
            </div>
          </div>
        </div>
        <div class="glass-card testimonial-card">
          <div>
            <div class="testimonial-rating">★★★★★</div>
            <p class="testimonial-quote">"The predictive analytics are spot on. It predicted my starter battery would fail 10 days before it died. Replaced it on my own terms. Zero stress."</p>
          </div>
          <div class="testimonial-user">
            <div class="testimonial-avatar" style="background: #FF9500; display: flex; align-items: center; justify-content: center; font-weight: bold; color: black;">DK</div>
            <div>
              <div class="testimonial-name">David Kovic</div>
              <div class="testimonial-car">Porsche Taycan Owner</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Premium Footer -->
    <footer class="premium-footer">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="nav-logo" style="margin-bottom: 16px;">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none" style="vertical-align: middle; margin-right: 8px;">
              <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" fill="#00E5FF" opacity="0.3" stroke="#00E5FF" stroke-width="1"/>
              <circle cx="14" cy="14" r="3" fill="#00E5FF"/>
            </svg>
            <span style="font-family: var(--font-display); font-weight: 700; font-size: 20px; color: white;">AutoResQ <span style="color: var(--accent-cyan);">AI</span></span>
          </div>
          <p>Silicon Valley's premier AI-powered vehicle health tracking and emergency assistance system.</p>
        </div>
        <div class="footer-links-col">
          <h4>Platform</h4>
          <ul>
            <li><a onclick="showScreen('dashboard')">Live Dashboard</a></li>
            <li><a onclick="showScreen('ai-doctor')">AI Diagnostics</a></li>
            <li><a onclick="showScreen('twin')">Digital Twin</a></li>
            <li><a onclick="showScreen('ev')">EV Assist</a></li>
          </ul>
        </div>
        <div class="footer-links-col">
          <h4>Company</h4>
          <ul>
            <li><a>About Us</a></li>
            <li><a>Careers</a></li>
            <li><a>Security</a></li>
            <li><a>API Docs</a></li>
          </ul>
        </div>
        <div class="footer-newsletter">
          <h4>Subscribe to Updates</h4>
          <p style="font-size: 13px; margin-bottom: 16px;">Get latest vehicle safety insights and tech releases.</p>
          <div class="footer-input-wrap">
            <input type="email" placeholder="name@domain.com" />
            <button class="btn btn-primary" style="padding: 8px 16px; font-size: 12px;">Subscribe</button>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div>© 2026 AutoResQ AI Inc. All rights reserved. Built for Next-Generation Autonomy.</div>
        <div style="display: flex; gap: 24px;">
          <a>Privacy Policy</a>
          <a>Terms of Service</a>
          <a>Status System</a>
        </div>
      </div>
    </footer>
  `,

  dashboard: `
    <div class="dashboard-grid">
      <!-- Left column: Main health telemetry -->
      <div class="dashboard-left">
        <!-- Status Hero Card -->
        <div class="glass-card status-hero-card">
          <div class="status-hero-info">
            <span class="text-cyan font-display" style="text-transform: uppercase; font-size: 12px; letter-spacing: 0.1em;">Active Telemetry Profile</span>
            <h2 class="margin-t-24" style="margin-top: 8px;">Tesla Model Y Cyber-Edition</h2>
            <p style="font-size: 14px;">Connection established via AutoResQ OBD-III Secure Link. Diagnostics normal.</p>
            <div class="health-badge">✦ Vehicle Health Status: Excellent</div>
          </div>
          
          <div class="score-dial-wrap">
            <svg width="140" height="140" class="svg-progress">
              <!-- Background circle -->
              <circle cx="70" cy="70" r="60" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="10"/>
              <!-- Active progress circle -->
              <circle cx="70" cy="70" r="60" fill="none" stroke="url(#scoreGrad)" stroke-width="10" stroke-dasharray="377" stroke-dashoffset="30" stroke-linecap="round" filter="drop-shadow(0 0 8px rgba(0, 229, 255, 0.4))"/>
              <defs>
                <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#00E5FF"/>
                  <stop offset="100%" stop-color="#0088FF"/>
                </linearGradient>
              </defs>
            </svg>
            <div class="score-dial-num">
              <span id="dash-main-score">92</span>
              <label>Health Score</label>
            </div>
          </div>
        </div>

        <!-- Vital Indicators (4 Grid Dials) -->
        <div class="vital-indicators-grid">
          <div class="glass-card vital-card">
            <div class="vital-circle-container">
              <svg width="80" height="80" class="svg-progress">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="6"/>
                <circle cx="40" cy="40" r="34" fill="none" stroke="var(--accent-cyan)" stroke-width="6" stroke-dasharray="213" stroke-dashoffset="21" stroke-linecap="round"/>
              </svg>
              <div class="vital-circle-value text-cyan">90%</div>
            </div>
            <div class="vital-name">Battery Health</div>
            <div class="vital-status">Optimal</div>
          </div>

          <div class="glass-card vital-card">
            <div class="vital-circle-container">
              <svg width="80" height="80" class="svg-progress">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="6"/>
                <circle cx="40" cy="40" r="34" fill="none" stroke="var(--accent-blue)" stroke-width="6" stroke-dasharray="213" stroke-dashoffset="10" stroke-linecap="round"/>
              </svg>
              <div class="vital-circle-value text-blue">95%</div>
            </div>
            <div class="vital-name">Engine Health</div>
            <div class="vital-status">Optimal</div>
          </div>

          <div class="glass-card vital-card">
            <div class="vital-circle-container">
              <svg width="80" height="80" class="svg-progress">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="6"/>
                <circle cx="40" cy="40" r="34" fill="none" stroke="var(--accent-yellow)" stroke-width="6" stroke-dasharray="213" stroke-dashoffset="36" stroke-linecap="round"/>
              </svg>
              <div class="vital-circle-value text-yellow">83%</div>
            </div>
            <div class="vital-name">Brake Health</div>
            <div class="vital-status">Good</div>
          </div>

          <div class="glass-card vital-card">
            <div class="vital-circle-container">
              <svg width="80" height="80" class="svg-progress">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="6"/>
                <circle cx="40" cy="40" r="34" fill="none" stroke="var(--accent-green)" stroke-width="6" stroke-dasharray="213" stroke-dashoffset="12" stroke-linecap="round"/>
              </svg>
              <div class="vital-circle-value text-green">94%</div>
            </div>
            <div class="vital-name">Tire Health</div>
            <div class="vital-status">Optimal</div>
          </div>
        </div>

        <!-- Animated health analytics -->
        <div class="glass-card">
          <div class="flex-between margin-b-16">
            <h3 class="font-display">Live Vehicle Telemetry Stream</h3>
            <span style="font-size: 12px; color: var(--text-muted);">REFRESHES AUTOMATICALLY (OBD LINK)</span>
          </div>
          <div class="chart-container-canvas">
            <canvas id="telemetryChart"></canvas>
          </div>
        </div>
      </div>

      <!-- Right column: Alerts and Activities -->
      <div class="dashboard-right">
        <!-- Upcoming Alerts -->
        <div class="glass-card">
          <h3 class="font-display margin-b-16">Upcoming Alerts</h3>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; background: rgba(255, 204, 0, 0.08); border: 1px solid rgba(255, 204, 0, 0.2); border-radius: 12px;">
              <div>
                <div style="font-weight: 600; color: var(--accent-yellow); font-size: 14px;">Insurance Expiry</div>
                <div style="font-size: 11px; color: var(--text-secondary);">Renewal required within 18 days</div>
              </div>
              <button class="btn btn-secondary" onclick="showScreen('twin')" style="padding: 6px 12px; font-size: 11px; border-radius: 8px;">Review</button>
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; background: rgba(0, 229, 255, 0.08); border: 1px solid rgba(0, 229, 255, 0.2); border-radius: 12px;">
              <div>
                <div style="font-weight: 600; color: var(--accent-cyan); font-size: 14px;">Oil Change Due</div>
                <div style="font-size: 11px; color: var(--text-secondary);">Predicted in approximately 24 days</div>
              </div>
              <button class="btn btn-secondary" onclick="showScreen('maintenance')" style="padding: 6px 12px; font-size: 11px; border-radius: 8px;">Schedule</button>
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; background: rgba(255, 255, 255, 0.03); border: 1px solid var(--glass-border); border-radius: 12px;">
              <div>
                <div style="font-weight: 600; color: var(--text-primary); font-size: 14px;">Service Due</div>
                <div style="font-size: 11px; color: var(--text-secondary);">Annual checklist check due in 12 days</div>
              </div>
              <button class="btn btn-secondary" onclick="showScreen('maintenance')" style="padding: 6px 12px; font-size: 11px; border-radius: 8px;">Book Now</button>
            </div>
          </div>
        </div>

        <!-- Recent activity timeline -->
        <div class="glass-card">
          <h3 class="font-display margin-b-16">Telemetry Timeline</h3>
          <div class="timeline-wrap">
            <div class="timeline-item">
              <div class="timeline-dot active-alert">✓</div>
              <div class="timeline-content">
                <span class="timeline-time">Today, 10:14 AM</span>
                <h4 class="timeline-title">OBD Link Synced</h4>
                <p class="timeline-desc">Full vehicle diagnostic report processed successfully. Score maintained at 92/100.</p>
              </div>
            </div>
            
            <div class="timeline-item">
              <div class="timeline-dot">⚡</div>
              <div class="timeline-content">
                <span class="timeline-time">Yesterday, 4:45 PM</span>
                <h4 class="timeline-title">Predictive Alert Issued</h4>
                <p class="timeline-desc">Low tire pressure resolved. Battery health recalibrated via remote update.</p>
              </div>
            </div>

            <div class="timeline-item">
              <div class="timeline-dot">🔧</div>
              <div class="timeline-content">
                <span class="timeline-time">June 08, 2026</span>
                <h4 class="timeline-title">Suspension Tuning</h4>
                <p class="timeline-desc">Calibrated air-suspension compression metrics via the AutoResQ system link.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,

  'ai-doctor': `
    <div class="dashboard-grid">
      <!-- Upload Zone / Diagnostic selector -->
      <div class="dashboard-left">
        <div class="glass-card">
          <h2 class="font-display margin-b-16">AI Vehicle Diagnostics Panel</h2>
          <p class="margin-b-24">Upload high-resolution telemetry captures, dashboard warning symbols, or submit raw audio files of abnormal engine/chassis rattles. Our neural networks diagnose issues with 95% accuracy.</p>
          
          <!-- Interactive Drag and Drop Zone -->
          <div class="drag-zone" id="diagnostic-drag-zone">
            <span class="drag-icon">📁</span>
            <h3 style="margin-bottom: 8px;">Drag & Drop File Here</h3>
            <p style="font-size: 13px; margin-bottom: 16px;">Supports PNG, JPEG, WAV, MP3 telemetry feeds (Max size: 30MB)</p>
            <button class="btn btn-secondary">Select File From Device</button>
            <input type="file" id="doctor-file-input" style="display: none;" accept="image/*,audio/*" />
          </div>

          <!-- Diagnostic Options selectors -->
          <div class="options-row">
            <div class="option-select-btn active" onclick="setDoctorMode('photo', this)">
              <div style="font-size: 20px; margin-bottom: 8px;">📸</div>
              <div style="font-weight:600; font-size: 13px;">Upload Vehicle Photo</div>
            </div>
            <div class="option-select-btn" onclick="setDoctorMode('warning', this)">
              <div style="font-size: 20px; margin-bottom: 8px;">⚠️</div>
              <div style="font-weight:600; font-size: 13px;">Dashboard Symbol</div>
            </div>
            <div class="option-select-btn" onclick="setDoctorMode('sound', this)">
              <div style="font-size: 20px; margin-bottom: 8px;">🎙️</div>
              <div style="font-weight:600; font-size: 13px;">Record Engine Sound</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Analysis Dashboard Panel -->
      <div class="dashboard-right">
        <div class="glass-card glow-cyan" id="ai-doctor-results" style="opacity: 0.85;">
          <div class="flex-between margin-b-16">
            <h3 class="font-display">AI Diagnostic Core</h3>
            <span id="diagnostic-status-tag" class="health-badge" style="background: rgba(0, 229, 255, 0.1); color: var(--accent-cyan);">READY TO SCAN</span>
          </div>

          <div id="ai-diagnostic-placeholder" style="text-align: center; padding: 40px 20px;">
            <div style="font-size: 40px; margin-bottom: 16px; animation: bounce 2s infinite alternate;">🤖</div>
            <h4 style="margin-bottom: 8px;">Upload data to initiate neural analysis</h4>
            <p style="font-size: 12px;">The diagnosis will evaluate system severity, predict core issues, estimate cost, and run risk scenarios.</p>
          </div>

          <!-- Dynamic Output structure (hidden by default, revealed via JS) -->
          <div id="ai-diagnostic-results-content" style="display: none;">
            <div class="margin-b-16">
              <div class="flex-between">
                <span style="font-size: 12px; font-weight:600; color: var(--text-secondary);">SYSTEM SEVERITY</span>
                <span id="severity-score-val" style="font-size: 13px; font-weight: 700; color: var(--accent-yellow);">MODERATE (60%)</span>
              </div>
              <div class="severity-meter-bg">
                <div id="severity-meter-fill" class="severity-meter-fill"></div>
              </div>
            </div>

            <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--glass-border); padding: 16px; border-radius: 12px; margin-bottom: 16px;">
              <div style="font-size: 12px; color: var(--text-muted); font-weight: 700; margin-bottom: 4px;">ISSUE PREDICTION</div>
              <h4 id="predicted-issue-name" style="font-size: 16px; color: var(--text-primary);">Alternator Drive Belt Wear</h4>
              <p id="predicted-issue-desc" style="font-size: 13px; margin-top: 4px;">A subtle chirping sound is detected at 800-1200 RPM, typical of dry micro-cracks in the accessory drive ribs.</p>
            </div>

            <div class="grid-2 margin-b-24">
              <div style="background: rgba(0, 229, 255, 0.05); border: 1px solid rgba(0,229,255,0.1); padding: 12px; border-radius: 12px;">
                <div style="font-size: 11px; color: var(--accent-cyan); font-weight: 700;">EST. REPAIR COST</div>
                <div id="predicted-issue-cost" style="font-size: 20px; font-family: var(--font-display); font-weight: 700; color: white; margin-top: 4px;">₹10,000 - ₹15,500</div>
              </div>
              <div style="background: rgba(255, 59, 48, 0.05); border: 1px solid rgba(255,59,48,0.1); padding: 12px; border-radius: 12px;">
                <div style="font-size: 11px; color: var(--accent-red); font-weight: 700;">RISK ASSESSMENT</div>
                <div id="predicted-issue-risk" style="font-size: 20px; font-family: var(--font-display); font-weight: 700; color: white; margin-top: 4px;">Low / Mid Term</div>
              </div>
            </div>

            <div style="display: flex; gap: 12px;">
              <button class="btn btn-primary" onclick="showScreen('mechanic')" style="flex-grow: 1;">Match Mechanic</button>
              <button class="btn btn-secondary" onclick="showScreen('chat')">Ask Follow-up</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,

  chat: `
    <div class="dashboard-grid">
      <!-- Chat Container -->
      <div class="dashboard-left">
        <div class="chat-container">
          <div class="chat-header">
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 10px; height: 10px; border-radius: 50%; background: var(--accent-cyan); box-shadow: 0 0 10px var(--accent-cyan);"></div>
              <div>
                <h4 style="font-size: 15px; font-weight:600;">AutoResQ AI Diagnostic Assistant</h4>
                <p style="font-size: 11px; color: var(--text-muted);">Active session linked to OBD-III</p>
              </div>
            </div>
            <button class="btn btn-secondary" onclick="resetChat()" style="padding: 6px 12px; font-size: 11px;">Reset Chat</button>
          </div>

          <div class="chat-messages" id="chat-messages-container">
            <!-- Simulated starting message -->
            <div class="chat-bubble ai">
              Hello! I am your AutoResQ AI Doctor. I have live access to your vehicle's telemetry stream. How can I assist you with your vehicle's performance today?
            </div>
            <div class="chat-bubble user">
              My bike is not starting.
            </div>
            <div class="chat-bubble ai">
              Is the headlight turning on?
              <br/>
              <span class="chat-confidence-badge">Telemetry Check Initiated</span>
            </div>
            <div class="chat-bubble user">
              Yes, but the light is very dim and I hear a clicking noise.
            </div>
            <div class="chat-bubble ai">
              Possible starter relay or battery failure detected.
              <br/>
              <span class="chat-confidence-badge">Confidence: 87%</span>
            </div>
          </div>

          <div class="chat-input-area">
            <input type="text" class="chat-input" id="chat-user-input" placeholder="Type a message or ask about warning light alerts..." onkeydown="handleChatKey(event)" />
            <button class="btn btn-primary" onclick="sendChatMessage()" style="border-radius: 50%; width: 44px; height: 44px; padding: 0; display: flex; align-items: center; justify-content: center;">➔</button>
          </div>
        </div>
      </div>

      <!-- Quick assist shortcuts -->
      <div class="dashboard-right">
        <div class="glass-card">
          <h3 class="font-display margin-b-16">Intelligent Suggestions</h3>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <button class="btn btn-secondary" onclick="simulateChatQuestion('What does the tire pressure warning light look like?')" style="justify-content: flex-start; border-radius: 12px; text-align: left; padding: 14px 20px;">
              🔍 "What does the tire pressure warning light look like?"
            </button>
            <button class="btn btn-secondary" onclick="simulateChatQuestion('Explain the 12V battery health reading of 88%')" style="justify-content: flex-start; border-radius: 12px; text-align: left; padding: 14px 20px;">
              ⚡ "Explain the 12V battery health reading of 88%"
            </button>
            <button class="btn btn-secondary" onclick="simulateChatQuestion('Why is my steering wheel vibrating at high speeds?')" style="justify-content: flex-start; border-radius: 12px; text-align: left; padding: 14px 20px;">
              🚗 "Why is my steering wheel vibrating at high speeds?"
            </button>
            <button class="btn btn-secondary" onclick="simulateChatQuestion('Calculate my remaining range to the nearest charging station')" style="justify-content: flex-start; border-radius: 12px; text-align: left; padding: 14px 20px;">
              🔌 "Calculate remaining range to nearest station"
            </button>
          </div>
        </div>
      </div>
    </div>
  `,

  sos: `
    <div class="sos-page-wrap">
      <!-- Left column: Main massive glow SOS trigger button -->
      <div class="glass-card sos-trigger-card">
        <span class="text-red font-display" style="font-size: 13px; font-weight:700; letter-spacing: 0.15em; text-transform: uppercase;">Emergency Dispatcher Center</span>
        
        <div class="sos-button-glow-ring margin-t-24">
          <div class="sos-pulse-ring-1"></div>
          <div class="sos-pulse-ring-2"></div>
          <button class="sos-btn-circle" onclick="triggerEmergencySOS()">
            <span>SOS</span>
            <label>Hold 2 Seconds</label>
          </button>
        </div>

        <h3 class="font-display margin-b-16" style="font-size: 24px;">Press to Broadcast Emergency</h3>
        <p style="max-width: 380px; font-size: 14px;">Once triggered, AutoResQ AI compiles your GPS coordinates, car status telemetry, and profile, immediately routing them to local dispatchers.</p>
      </div>

      <!-- Right column: Location telemetry and contacts -->
      <div style="display: flex; flex-direction: column; gap: 24px;">
        <!-- Live GPS location card -->
        <div class="glass-card gps-card">
          <div class="flex-between margin-b-16">
            <h3 class="font-display">Live GPS Tracking Details</h3>
            <span class="health-badge" style="background: rgba(255, 59, 48, 0.1); color: var(--accent-red); animation: pulseOuter 1s infinite alternate;">📡 GPS ACTIVE</span>
          </div>
          <div class="grid-2 margin-b-16">
            <div>
              <label style="font-size: 11px; color: var(--text-muted); font-weight:700;">LATITUDE / LONGITUDE</label>
              <div style="font-family: var(--font-display); font-size: 16px; font-weight:600; color: white; margin-top: 4px;">37.7749° N, 122.4194° W</div>
            </div>
            <div>
              <label style="font-size: 11px; color: var(--text-muted); font-weight:700;">ALTITUDE / ACCURACY</label>
              <div style="font-family: var(--font-display); font-size: 16px; font-weight:600; color: white; margin-top: 4px;">52m / ± 3 meters</div>
            </div>
          </div>
          <div style="font-size: 13px; color: var(--text-secondary);">
            📍 Location resolved near Market Street, San Francisco, California
          </div>
        </div>

        <!-- Vehicle Details summary -->
        <div class="glass-card">
          <h3 class="font-display margin-b-16">Emergency Vehicle Profile</h3>
          <div class="flex-between" style="padding: 12px 16px; background: rgba(255,255,255,0.02); border: 1px solid var(--glass-border); border-radius: 12px;">
            <div>
              <div style="font-weight: 600; font-size: 14px;">Tesla Model Y (Cyber-Edition)</div>
              <div style="font-size: 11px; color: var(--text-muted);">License: 9CYB-RESQ • Color: Matte Satin Grey</div>
            </div>
            <div style="text-align: right;">
              <div style="font-weight: 600; font-size: 14px; color: var(--accent-cyan);">Connected</div>
              <div style="font-size: 11px; color: var(--text-muted);">Active OBD Link</div>
            </div>
          </div>
        </div>

        <!-- Emergency Contacts -->
        <div class="glass-card">
          <h3 class="font-display margin-b-16">Emergency Contacts</h3>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div class="flex-between">
              <div>
                <div style="font-weight: 600; font-size: 14px;">Elena Sharma</div>
                <div style="font-size: 12px; color: var(--text-secondary);">Spouse • +1 (555) 389-2041</div>
              </div>
              <span class="health-badge" style="background: rgba(52, 199, 89, 0.1); color: var(--accent-green);">SMS ALERT SET</span>
            </div>
            <div class="flex-between" style="border-top: 1px solid var(--glass-border); padding-top: 12px;">
              <div>
                <div style="font-weight: 600; font-size: 14px;">Dr. Richard Sterling</div>
                <div style="font-size: 12px; color: var(--text-secondary);">Primary Care Physician • +1 (555) 920-1845</div>
              </div>
              <span class="health-badge" style="background: rgba(52, 199, 89, 0.1); color: var(--accent-green);">SMS ALERT SET</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,

  mechanic: `
    <div class="flex-between margin-b-24">
      <div>
        <h2 class="font-display">Smart Mechanic Matching</h2>
        <p>AI-Optimized dispatch routing matching you with local, certified, and fully vetted specialists.</p>
      </div>
      <span class="health-badge" style="background: rgba(0, 229, 255, 0.1); color: var(--accent-cyan);">3 ACTIVE OFFERS NEARBY</span>
    </div>

    <!-- Marketplace layout -->
    <div class="marketplace-grid">
      <!-- 1. Fastest Mechanic -->
      <div class="glass-card mechanic-card">
        <div class="mechanic-avatar">⚡</div>
        <div>
          <span class="mechanic-badge badge-cyan">FASTEST MATCH</span>
          <h3 style="font-size: 18px; margin-bottom: 4px;">Apex Mobile Diagnostics</h3>
          <p style="font-size: 13px; color: var(--text-secondary);">Specialties: Battery jumps, Alternator diagnostics, Belt swaps</p>
          <div style="display: flex; gap: 16px; margin-top: 8px; font-size: 12px; color: var(--text-muted);">
            <span>⭐ 4.8 Rating (312 reviews)</span>
            <span>📍 1.8 miles away</span>
          </div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 24px; font-family: var(--font-display); font-weight: 700; color: white;">8 min</div>
          <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">Est. Arrival Time</div>
          <div style="font-size: 15px; font-weight: 600; color: var(--accent-cyan);">₹7,100 Service Fee</div>
          <button class="btn btn-primary" onclick="dispatchMechanic('Apex Mobile Diagnostics', '8 min', '1.8 km', '₹7,100')" style="padding: 8px 16px; font-size: 12px; margin-top: 8px;">Accept Dispatch</button>
        </div>
      </div>

      <!-- 2. AI Recommended (Best Rated) -->
      <div class="glass-card mechanic-card" style="border-color: var(--accent-cyan); background: linear-gradient(135deg, rgba(0, 229, 255, 0.05) 0%, transparent 100%), var(--glass-bg);">
        <div class="mechanic-avatar">🤖</div>
        <div>
          <span class="mechanic-badge badge-cyan" style="background: var(--accent-cyan); color: var(--bg-primary);">AI RECOMMENDED</span>
          <h3 style="font-size: 18px; margin-bottom: 4px;">Precision Garage & Rescue</h3>
          <p style="font-size: 13px; color: var(--text-secondary);">Specialties: Complete drivetrain, Advanced sensors calibration, Hybrid/EV cells</p>
          <div style="display: flex; gap: 16px; margin-top: 8px; font-size: 12px; color: var(--text-muted);">
            <span>⭐ 4.95 Rating (1,480 reviews)</span>
            <span>📍 3.2 miles away</span>
          </div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 24px; font-family: var(--font-display); font-weight: 700; color: white;">12 min</div>
          <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">Est. Arrival Time</div>
          <div style="font-size: 15px; font-weight: 600; color: var(--accent-cyan);">₹9,200 Service Fee</div>
          <button class="btn btn-primary" onclick="dispatchMechanic('Precision Garage & Rescue', '12 min', '3.2 km', '₹9,200')" style="padding: 8px 16px; font-size: 12px; margin-top: 8px;">Accept Dispatch</button>
        </div>
      </div>

      <!-- 3. Cheapest Mechanic -->
      <div class="glass-card mechanic-card">
        <div class="mechanic-avatar">💵</div>
        <div>
          <span class="mechanic-badge badge-blue">BEST VALUED</span>
          <h3 style="font-size: 18px; margin-bottom: 4px;">Rapid Roadside Services</h3>
          <p style="font-size: 13px; color: var(--text-secondary);">Specialties: Flat tire repair, Fuel deliveries, Locksmith services</p>
          <div style="display: flex; gap: 16px; margin-top: 8px; font-size: 12px; color: var(--text-muted);">
            <span>⭐ 4.6 Rating (89 reviews)</span>
            <span>📍 4.1 miles away</span>
          </div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 24px; font-family: var(--font-display); font-weight: 700; color: white;">19 min</div>
          <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">Est. Arrival Time</div>
          <div style="font-size: 15px; font-weight: 600; color: var(--accent-cyan);">₹4,600 Service Fee</div>
          <button class="btn btn-primary" onclick="dispatchMechanic('Rapid Roadside Services', '19 min', '4.1 km', '₹4,600')" style="padding: 8px 16px; font-size: 12px; margin-top: 8px;">Accept Dispatch</button>
        </div>
      </div>
    </div>
  `,

  tracking: `
    <div class="dashboard-grid">
      <!-- Full screen Map and visual routes -->
      <div class="dashboard-left">
        <div class="map-visual-placeholder" id="tracking-map">
          <!-- Stylized Neon Map grid layout -->
          <svg width="100%" height="100%" viewBox="0 0 800 400" preserveAspectRatio="none">
            <!-- Grid Lines -->
            <path d="M 0,100 L 800,100 M 0,200 L 800,200 M 0,300 L 800,300" stroke="rgba(255,255,255,0.02)" stroke-width="1"/>
            <path d="M 200,0 L 200,400 M 400,0 L 400,400 M 600,0 L 600,400" stroke="rgba(255,255,255,0.02)" stroke-width="1"/>
            
            <!-- Simulated Streets (Cyan Glowing Roads) -->
            <path d="M 100,50 L 700,50 L 700,350 L 100,350 Z" stroke="rgba(0, 229, 255, 0.1)" stroke-width="4" fill="none"/>
            <path d="M 200,50 L 200,350" stroke="rgba(0, 229, 255, 0.1)" stroke-width="4"/>
            <path d="M 500,50 L 500,350" stroke="rgba(0, 229, 255, 0.1)" stroke-width="4"/>
            <path d="M 100,200 L 700,200" stroke="rgba(0, 229, 255, 0.1)" stroke-width="4"/>

            <!-- Route visualization -->
            <path d="M 200,200 L 500,200 L 500,350" stroke="var(--accent-cyan)" stroke-width="3" fill="none" class="map-route-line"/>
            
            <!-- Safe Zones / Buildings Glow -->
            <rect x="250" y="80" width="80" height="60" rx="10" fill="rgba(0,229,255,0.03)" stroke="rgba(0,229,255,0.08)"/>
            <text x="290" y="115" fill="var(--text-muted)" font-size="10" text-anchor="middle" font-family="Space Grotesk">Safe Hub</text>

            <rect x="580" y="240" width="90" height="80" rx="10" fill="rgba(255,59,48,0.02)" stroke="rgba(255,59,48,0.08)"/>
            <text x="625" y="285" fill="var(--text-muted)" font-size="10" text-anchor="middle" font-family="Space Grotesk">Hospital</text>
          </svg>
          
          <!-- Mechanic Marker (moving) -->
          <div class="map-marker marker-mechanic" style="top: 188px; left: 320px;" id="map-mechanic-marker">🔧</div>

          <!-- User Marker -->
          <div class="map-marker marker-user" style="top: 338px; left: 488px;">🚗</div>
        </div>
      </div>

      <!-- Live Tracking Info Panel -->
      <div class="dashboard-right">
        <!-- Mechanic dispatch card -->
        <div class="glass-card glow-cyan">
          <span class="text-cyan font-display" style="font-size: 11px; font-weight:700; letter-spacing: 0.1em; text-transform: uppercase;">ACTIVE ASSISTANCE DISPATCH</span>
          
          <div style="display: flex; gap: 16px; margin-top: 16px; margin-bottom: 24px;">
            <div style="width: 50px; height: 50px; border-radius: 50%; background: var(--bg-tertiary); display: flex; align-items: center; justify-content: center; font-size: 24px;">👨‍🔧</div>
            <div>
              <h4 id="dispatch-name" style="font-size: 16px; font-weight:600;">Precision Garage & Rescue</h4>
              <p style="font-size: 12px; color: var(--text-secondary);">Status: Moving towards location</p>
              <div style="font-size: 11px; color: var(--accent-cyan); margin-top: 4px;">★ 4.95 Certified Responder</div>
            </div>
          </div>

          <div class="grid-2 margin-b-24">
            <div style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: 12px; border: 1px solid var(--glass-border);">
              <div style="font-size: 11px; color: var(--text-muted);">ETA ESTIMATE</div>
              <div id="dispatch-eta" style="font-family: var(--font-display); font-size: 22px; font-weight:700; color: white; margin-top: 4px;">6 mins</div>
            </div>
            <div style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: 12px; border: 1px solid var(--glass-border);">
              <div style="font-size: 11px; color: var(--text-muted);">DISTANCE REMAINING</div>
              <div id="dispatch-dist" style="font-family: var(--font-display); font-size: 22px; font-weight:700; color: white; margin-top: 4px;">1.4 miles</div>
            </div>
          </div>

          <!-- Status updates log -->
          <div style="border-top: 1px solid var(--glass-border); padding-top: 16px;">
            <h4 class="font-display" style="font-size: 13px; margin-bottom: 12px;">Dispatcher Log</h4>
            <div style="display: flex; flex-direction: column; gap: 10px; font-size: 12px;">
              <div style="display: flex; gap: 8px;">
                <span style="color: var(--accent-cyan);">●</span>
                <div>
                  <span style="font-weight: 600;">12:44 PM</span> - Responder departed workshop. Route optimized.
                </div>
              </div>
              <div style="display: flex; gap: 8px; opacity: 0.6;">
                <span>●</span>
                <div>
                  <span style="font-weight: 600;">12:42 PM</span> - Dispatch matched. Diagnostic profile loaded.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,

  twin: `
    <div class="twin-container">
      <!-- Digital twin interactive blueprint -->
      <div class="glass-card twin-visualization">
        <div class="vehicle-glow"></div>
        <div style="width: 100%; position: relative;">
          <svg class="twin-blueprint" viewBox="0 0 400 240" fill="none" style="filter: drop-shadow(0 0 20px rgba(0, 229, 255, 0.1));">
            <!-- Outlines of top-down vehicle -->
            <rect x="120" y="40" width="160" height="160" rx="40" stroke="rgba(0, 229, 255, 0.4)" stroke-width="2" fill="rgba(15, 21, 28, 0.4)"/>
            <rect x="135" y="60" width="130" height="120" rx="30" stroke="rgba(0, 229, 255, 0.2)" stroke-width="1"/>
            
            <!-- Windshield -->
            <path d="M150 90 C150 90, 200 80, 250 90" stroke="var(--accent-cyan)" stroke-width="1.5"/>
            <!-- Wheels outline -->
            <rect x="98" y="55" width="22" height="40" rx="6" fill="#090D12" stroke="rgba(0,229,255,0.4)"/>
            <rect x="280" y="55" width="22" height="40" rx="6" fill="#090D12" stroke="rgba(0,229,255,0.4)"/>
            <rect x="98" y="145" width="22" height="40" rx="6" fill="#090D12" stroke="rgba(0,229,255,0.4)"/>
            <rect x="280" y="145" width="22" height="40" rx="6" fill="#090D12" stroke="rgba(0,229,255,0.4)"/>

            <!-- Battery Pack center glow -->
            <rect x="160" y="110" width="80" height="60" rx="8" fill="rgba(0, 229, 255, 0.08)" stroke="var(--accent-cyan)" stroke-width="1" stroke-dasharray="4 2"/>
            <text x="200" y="145" fill="var(--accent-cyan)" font-size="10" font-family="Space Grotesk" text-anchor="middle">EV CELL CORE</text>
          </svg>

          <!-- Hotspots -->
          <div class="blueprint-point" style="top: 30%; left: 40%;" onclick="showTwinSpec('Front Right Motor', 'Optimal', 'Temperature: 42°C | Power draw: 12kW')">
            <div class="blueprint-ping"></div>
          </div>
          <div class="blueprint-point" style="top: 55%; left: 50%;" onclick="showTwinSpec('Main Li-Ion Pack', '92%', 'Vitals: 395V | Health integrity: excellent')">
            <div class="blueprint-ping"></div>
          </div>
          <div class="blueprint-point" style="top: 70%; left: 35%;" onclick="showTwinSpec('Rear Air Suspension', 'Good', 'Pressure: 3.4 bar | Compression rating: 88%')">
            <div class="blueprint-ping"></div>
          </div>
          <div class="blueprint-point" style="top: 25%; left: 62%;" onclick="showTwinSpec('Radar/Lidar Array', 'Online', 'Range accuracy: 99.8% | Obstacle scan normal')">
            <div class="blueprint-ping"></div>
          </div>
        </div>
      </div>

      <!-- Specs panel -->
      <div style="display: flex; flex-direction: column; gap: 24px;">
        <div class="glass-card">
          <h2 class="font-display margin-b-16">Vehicle Digital Twin</h2>
          <p class="margin-b-24">A complete cyber-physical mirror of your vehicle's telemetry profile. Click points on the model grid to read live subcomponent statuses.</p>
          
          <div id="twin-details-card" style="background: rgba(255,255,255,0.02); border: 1px solid var(--glass-border); padding: 18px; border-radius: 12px;">
            <div style="font-size: 11px; color: var(--accent-cyan); font-weight:700; text-transform: uppercase;">SELECT SPECIFICATION POINT</div>
            <h3 id="twin-spec-title" class="font-display margin-t-24" style="margin-top: 8px; font-size: 20px;">Overall Vehicle System</h3>
            <p id="twin-spec-status" style="font-size: 14px; font-weight:600; color: var(--accent-green); margin-top: 4px;">Health: 92/100 (Optimal)</p>
            <p id="twin-spec-desc" style="font-size: 13px; color: var(--text-secondary); margin-top: 8px;">All telemetry vectors are actively reporting to the cloud. Click any pulsing radar hotspot on the vehicle diagram to read individual sensor logs.</p>
          </div>
        </div>

        <div class="glass-card">
          <h3 class="font-display margin-b-16">Twin Specifications</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 13px;">
            <div>
              <span style="color: var(--text-muted);">Vehicle Model:</span>
              <div style="font-weight:600; color: white;">Tesla Model Y</div>
            </div>
            <div>
              <span style="color: var(--text-muted);">Current Odometer:</span>
              <div style="font-weight:600; color: white;">18,452 mi</div>
            </div>
            <div>
              <span style="color: var(--text-muted);">Insurance Carrier:</span>
              <div style="font-weight:600; color: white;">Allstate AutoPro</div>
            </div>
            <div>
              <span style="color: var(--text-muted);">OBD Software Version:</span>
              <div style="font-weight:600; color: white;">v4.2.14-ResQ</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,

  maintenance: `
    <div class="flex-between margin-b-24">
      <div>
        <h2 class="font-display">Maintenance Planner</h2>
        <p>AI-Optimized schedules predicting repairs before hardware failures occur.</p>
      </div>
      <span class="health-badge" style="background: rgba(0, 229, 255, 0.1); color: var(--accent-cyan);">PREDICTIVE CALIBRATION ACTIVE</span>
    </div>

    <div class="dashboard-grid">
      <!-- Maintenance Schedule timeline -->
      <div class="dashboard-left">
        <div class="glass-card">
          <div class="planner-timeline">
            <!-- 1. Oil change -->
            <div class="planner-node">
              <div class="planner-node-dot">⚡</div>
              <div style="margin-left: 12px;">
                <div style="display: flex; align-items: center; gap: 12px;">
                  <h4 style="font-size: 16px; font-weight:600;">Oil & Cabin Filter Replacement</h4>
                  <span class="health-badge" style="background: rgba(255,204,0,0.15); color: var(--accent-yellow); font-size: 11px;">PREDICTED IN 24 DAYS</span>
                </div>
                <p style="font-size: 13px; margin-top: 6px;">Based on current usage rates and engine thermal profiles, particulate counts are projected to reach the threshold limit in 1,200 miles.</p>
                <button class="btn btn-secondary" onclick="showScreen('mechanic')" style="padding: 6px 12px; font-size: 11px; border-radius: 8px; margin-top: 10px;">Find Mechanic</button>
              </div>
            </div>

            <!-- 2. Battery pack check -->
            <div class="planner-node" style="margin-top: 24px;">
              <div class="planner-node-dot">🔋</div>
              <div style="margin-left: 12px;">
                <div style="display: flex; align-items: center; gap: 12px;">
                  <h4 style="font-size: 16px; font-weight:600;">Li-Ion Cell Balance Optimization</h4>
                  <span class="health-badge" style="background: rgba(52, 199, 89, 0.15); color: var(--accent-green); font-size: 11px;">STABLE (88 DAYS)</span>
                </div>
                <p style="font-size: 13px; margin-top: 6px;">Cell degradation curves indicate stable performance. AutoResQ AI recommends scheduling a calibration in late Autumn to combat temperature drops.</p>
              </div>
            </div>

            <!-- 3. Insurance renewal -->
            <div class="planner-node" style="margin-top: 24px;">
              <div class="planner-node-dot">📜</div>
              <div style="margin-left: 12px;">
                <div style="display: flex; align-items: center; gap: 12px;">
                  <h4 style="font-size: 16px; font-weight:600;">Premium Policy Expiration</h4>
                  <span class="health-badge" style="background: rgba(255, 59, 48, 0.15); color: var(--accent-red); font-size: 11px;">URGENT (18 DAYS)</span>
                </div>
                <p style="font-size: 13px; margin-top: 6px;">Your Allstate AutoPro policy expires on July 03. Sync with AutoResQ Safety Score (88/100) to unlock up to a 15% discount on renewal.</p>
                <button class="btn btn-primary" style="padding: 6px 12px; font-size: 11px; border-radius: 8px; margin-top: 10px;">Apply Discount</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Smart Recommendations sidecard -->
      <div class="dashboard-right">
        <div class="glass-card glow-cyan">
          <h3 class="font-display margin-b-16">AI Recommendation Insights</h3>
          <p style="font-size: 13px; margin-bottom: 20px;">Our machine learning algorithms analyzed 45,000 driving cycles of similar vehicle configurations. Below is your optimized recommendation index:</p>
          
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <div style="border-left: 3px solid var(--accent-cyan); padding-left: 12px;">
              <h4 style="font-size: 14px; font-weight:600;">Brake Pad Friction Shift</h4>
              <p style="font-size: 12px; color: var(--text-secondary); margin-top: 4px;">Frictional coefficients have decreased slightly. Rear pads will need inspection in 5,000 miles.</p>
            </div>

            <div style="border-left: 3px solid var(--accent-cyan); padding-left: 12px;">
              <h4 style="font-size: 14px; font-weight:600;">Eco-Efficiency Tuning</h4>
              <p style="font-size: 12px; color: var(--text-secondary); margin-top: 4px;">Tire alignment changes can improve your range by 3.2% based on road rolling resistance analytics.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,

  safety: `
    <div class="dashboard-grid">
      <!-- Radar score display -->
      <div class="dashboard-left">
        <div class="glass-card" style="text-align: center;">
          <h2 class="font-display">AutoResQ Safety Index</h2>
          <p class="margin-b-24">A telemetry-driven risk assessment calculating safety profiles for insurance and reselling premium credits.</p>
          
          <div class="radar-chart-placeholder">
            <!-- Custom HTML / CSS styling for Radar chart indicators -->
            <canvas id="safetyRadarChart" width="280" height="280"></canvas>
          </div>

          <div class="grid-2 margin-t-24" style="text-align: left;">
            <div style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: 12px;">
              <span style="font-size: 11px; color: var(--text-muted);">VEHICLE CONDITION</span>
              <div style="font-size: 16px; font-weight:600; color: var(--accent-cyan);">94% (Excellent)</div>
            </div>
            <div style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: 12px;">
              <span style="font-size: 11px; color: var(--text-muted);">BRAKING SMOOTHNESS</span>
              <div style="font-size: 16px; font-weight:600; color: var(--accent-blue);">86% (Normal)</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Breakdown checklist side -->
      <div class="dashboard-right">
        <!-- Safety Score details -->
        <div class="glass-card glow-cyan">
          <div class="flex-between margin-b-16">
            <h3 class="font-display">Risk Factor Index</h3>
            <span style="font-size: 28px; font-family: var(--font-display); font-weight:800; color: var(--accent-cyan);">88/100</span>
          </div>

          <div style="display: flex; flex-direction: column; gap: 12px; font-size: 13px;">
            <div class="flex-between">
              <span style="color: var(--text-secondary);">Vehicle Age Credit:</span>
              <span style="font-weight: 600; color: var(--accent-green);">Excellent (+12 pts)</span>
            </div>
            <div class="flex-between" style="border-top: 1px solid var(--glass-border); padding-top: 12px;">
              <span style="color: var(--text-secondary);">Maintenance History:</span>
              <span style="font-weight: 600; color: var(--accent-green);">Fully Synced (+25 pts)</span>
            </div>
            <div class="flex-between" style="border-top: 1px solid var(--glass-border); padding-top: 12px;">
              <span style="color: var(--text-secondary);">Battery Health:</span>
              <span style="font-weight: 600; color: var(--accent-cyan);">Optimal (+18 pts)</span>
            </div>
            <div class="flex-between" style="border-top: 1px solid var(--glass-border); padding-top: 12px;">
              <span style="color: var(--text-secondary);">Brake Condition:</span>
              <span style="font-weight: 600; color: var(--accent-yellow);">Moderate (+15 pts)</span>
            </div>
            <div class="flex-between" style="border-top: 1px solid var(--glass-border); padding-top: 12px;">
              <span style="color: var(--text-secondary);">Tire Wear:</span>
              <span style="font-weight: 600; color: var(--accent-green);">Optimal (+18 pts)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,

  night: `
    <div class="glass-card night-safety-header margin-b-24 glow-red">
      <h2 class="font-display text-red">Night Safety Mode</h2>
      <p style="font-size: 14px;">Specialized, high-contrast, low-distraction mode optimized for night driving emergencies. Provides instant location lookups.</p>
    </div>

    <div class="dashboard-grid">
      <!-- Location cards mapping -->
      <div class="dashboard-left">
        <div class="glass-card">
          <h3 class="font-display margin-b-16">Quick Navigate Safety Hubs</h3>
          
          <div class="quick-nav-grid">
            <div class="quick-nav-card" onclick="simulateNightNav('Police Station')">
              <span class="quick-nav-icon">🚨</span>
              <div style="font-weight:600; font-size:13px;">Police Station</div>
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">1.2 miles</div>
            </div>

            <div class="quick-nav-card" onclick="simulateNightNav('Hospitals')">
              <span class="quick-nav-icon">🏥</span>
              <div style="font-weight:600; font-size:13px;">Hospitals</div>
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">2.4 miles</div>
            </div>

            <div class="quick-nav-card" onclick="simulateNightNav('Fuel Station')">
              <span class="quick-nav-icon">⛽</span>
              <div style="font-weight:600; font-size:13px;">Fuel Stations</div>
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">0.8 miles</div>
            </div>

            <div class="quick-nav-card" onclick="simulateNightNav('Safe Zones')">
              <span class="quick-nav-icon">🛡️</span>
              <div style="font-weight:600; font-size:13px;">Safe Zones</div>
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">3.1 km</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Emergency Call button side -->
      <div class="dashboard-right">
        <div class="glass-card glow-red" style="text-align: center; padding: 40px 20px;">
          <h3 class="font-display text-red margin-b-16">One-Tap Nav Command</h3>
          <p style="font-size: 13px; margin-bottom: 24px;">Automatically routing to the closest safety zones with secure lighting and 24/7 video surviellance monitoring.</p>
          <button class="btn btn-sos" style="width: 100%;" onclick="showScreen('sos')">🚨 Tap for Emergency Dispatch</button>
        </div>
      </div>
    </div>
  `,

  ev: `
    <div class="flex-between margin-b-24">
      <div>
        <h2 class="font-display">EV Assistance Screen</h2>
        <p>Real-time analytics and predictive routing metrics for electric vehicle configurations.</p>
      </div>
      <span class="health-badge" style="background: rgba(52, 199, 89, 0.1); color: var(--accent-green);">POWER CONVERTER SYNCED</span>
    </div>

    <div class="ev-stats-grid margin-b-24">
      <div class="glass-card">
        <span style="font-size: 11px; color: var(--text-muted); font-weight:700;">BATTERY RANGE</span>
        <div style="font-family: var(--font-display); font-size: 36px; font-weight:800; color: var(--accent-green); margin-top: 8px;">284 mi</div>
        <p style="font-size: 12px; margin-top: 4px;">Predicted remaining mileage at current cell temp.</p>
      </div>

      <div class="glass-card">
        <span style="font-size: 11px; color: var(--text-muted); font-weight:700;">CHARGING AVAILABILITY</span>
        <div style="font-family: var(--font-display); font-size: 36px; font-weight:800; color: var(--accent-cyan); margin-top: 8px;">8 Stations</div>
        <p style="font-size: 12px; margin-top: 4px;">Fast chargers found within 5-mile range index.</p>
      </div>

      <div class="glass-card">
        <span style="font-size: 11px; color: var(--text-muted); font-weight:700;">EMERGENCY CHARGE REQUEST</span>
        <div style="margin-top: 14px;">
          <button class="btn btn-primary" onclick="showScreen('sos')" style="padding: 8px 16px; font-size: 12px; width: 100%;">Request Mobile Charger</button>
        </div>
      </div>
    </div>

    <!-- Charging Stations Map / Details -->
    <div class="glass-card">
      <h3 class="font-display margin-b-16">Nearest Charging Infrastructure</h3>
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <div class="flex-between" style="padding: 12px 16px; background: rgba(255,255,255,0.02); border-radius: 12px;">
          <div>
            <span style="font-weight:600; font-size:14px; color: white;">Tesla Supercharger Hub - Market St.</span>
            <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">12/16 Stalls Free • 250kW Max Power output</div>
          </div>
          <button class="btn btn-secondary" style="padding: 6px 12px; font-size:11px;">Navigate (0.6mi)</button>
        </div>

        <div class="flex-between" style="padding: 12px 16px; background: rgba(255,255,255,0.02); border-radius: 12px;">
          <div>
            <span style="font-weight:600; font-size:14px; color: white;">ChargePoint Network - Mission St.</span>
            <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">4/6 Stalls Free • 150kW Power output</div>
          </div>
          <button class="btn btn-secondary" style="padding: 6px 12px; font-size:11px;">Navigate (1.2mi)</button>
        </div>
      </div>
    </div>
  `,

  profile: `
    <div class="profile-hero">
      <div class="profile-avatar-large">AS</div>
      <div>
        <h2 class="font-display">Aryan Sharma</h2>
        <p style="font-size: 14px; color: var(--text-secondary);">Premium AutoResQ Member since 2024</p>
        <span class="health-badge" style="background: rgba(0, 229, 255, 0.12); color: var(--accent-cyan); margin-top: 8px;">✦ PLATINUM SUBSCRIBER</span>
      </div>
    </div>

    <div class="dashboard-grid">
      <!-- Profile details inputs -->
      <div class="dashboard-left">
        <div class="glass-card">
          <h3 class="font-display margin-b-16">Vehicle Portfolio</h3>
          
          <div class="flex-between" style="padding: 16px; background: rgba(255,255,255,0.02); border: 1px solid var(--glass-border); border-radius: 12px; margin-bottom: 12px;">
            <div>
              <div style="font-weight: 600; font-size:14px;">Tesla Model Y (Primary)</div>
              <div style="font-size: 11px; color: var(--text-muted);">OBD Linked • License 9CYB-RESQ</div>
            </div>
            <span class="health-badge" style="background: rgba(52, 199, 89, 0.15); color: var(--accent-green);">ACTIVE</span>
          </div>

          <div class="flex-between" style="padding: 16px; background: rgba(255,255,255,0.02); border: 1px solid var(--glass-border); border-radius: 12px; opacity: 0.6;">
            <div>
              <div style="font-weight: 600; font-size:14px;">BMW R 1250 GS (Motorcycle)</div>
              <div style="font-size: 11px; color: var(--text-muted);">OBD Offline • License 4MT-RIDER</div>
            </div>
            <button class="btn btn-secondary" style="padding: 4px 10px; font-size: 11px;">Sync Link</button>
          </div>
        </div>
      </div>

      <!-- Achievements and Rewards -->
      <div class="dashboard-right">
        <div class="glass-card glow-cyan">
          <h3 class="font-display margin-b-16">Safety Rewards & Achievements</h3>
          <p style="font-size:13px; margin-bottom: 20px;">By maintaining high safety profiles and predicting breakdowns early, you've unlocked the following perks:</p>
          
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: rgba(255,255,255,0.02); border-radius: 12px;">
              <div>
                <div style="font-weight: 600; font-size: 13px;">15% Insurance Credit</div>
                <div style="font-size: 11px; color: var(--text-muted);">Unlocked via 88 Safety Score</div>
              </div>
              <span style="font-size: 18px;">🏆</span>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: rgba(255,255,255,0.02); border-radius: 12px;">
              <div>
                <div style="font-weight: 600; font-size: 13px;">Free Annual OBD Probe Upgrade</div>
                <div style="font-size: 11px; color: var(--text-muted);">Loyalty tier reward</div>
              </div>
              <span style="font-size: 18px;">🎁</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,

  analytics: `
    <div class="flex-between margin-b-24">
      <div>
        <h2 class="font-display">Diagnostics Analytics</h2>
        <p>Examine trends, monthly risks, and prediction model histories.</p>
      </div>
      <span class="health-badge" style="background: rgba(0, 229, 255, 0.1); color: var(--accent-cyan);">DATA UPDATED 5M AGO</span>
    </div>

    <div class="dashboard-grid">
      <!-- Interactive Charts -->
      <div class="dashboard-left">
        <div class="glass-card">
          <h3 class="font-display margin-b-16">Monthly Vehicle Health Trends</h3>
          <div class="chart-container-canvas">
            <canvas id="analyticsHealthChart"></canvas>
          </div>
        </div>

        <div class="glass-card">
          <h3 class="font-display margin-b-16">Breakdown Risk Curve Forecast</h3>
          <div class="chart-container-canvas">
            <canvas id="analyticsRiskChart"></canvas>
          </div>
        </div>
      </div>

      <!-- Stats values -->
      <div class="dashboard-right">
        <div class="glass-card glow-cyan">
          <h3 class="font-display margin-b-16">AI Operations Summary</h3>
          <div style="display: flex; flex-direction: column; gap: 20px;">
            <div>
              <span style="font-size: 11px; color: var(--text-muted); font-weight:700;">PREDICTIONS VERIFIED</span>
              <div style="font-family: var(--font-display); font-size: 28px; font-weight:800; color: white; margin-top: 4px;">42 Predictions</div>
              <p style="font-size: 12px; color: var(--text-secondary);">All predictions successfully verified via OBD linkages.</p>
            </div>

            <div>
              <span style="font-size: 11px; color: var(--text-muted); font-weight:700;">PREVENTATIVE MAINTENANCE SAVINGS</span>
              <div style="font-family: var(--font-display); font-size: 28px; font-weight:800; color: var(--accent-green); margin-top: 4px;">₹1,53,500</div>
              <p style="font-size: 12px; color: var(--text-secondary);">Calculated relative to standard tow & reactive repair charges.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
};
