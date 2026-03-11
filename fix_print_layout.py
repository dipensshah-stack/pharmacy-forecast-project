import os

# Fix DashboardView.tsx
dash_path = "/Users/dipenshah/Desktop/PPLS Pharmacy Forecast/pharmacy-forecast-app/src/components/views/DashboardView.tsx"
with open(dash_path, "r") as f:
    dash = f.read()

# Fix 1: Close stagger-2 and move stagger-3 to root of the grid
old_part = """                            <p className="mt-4" style={{ fontSize: '0.875rem', fontStyle: 'italic' }}>
                                Applies setup inflation assumptions (CPCF {state.assumptions.cpcfUplift * 100}%, Workforce {state.assumptions.workforceInflation * 100}%)
                            </p>
                        </SectionCard>
                    </div>

                    {/* Viability Checklist Section */}
                    <div className="stagger-3">"""

new_part = """                            <p className="mt-4" style={{ fontSize: '0.875rem', fontStyle: 'italic' }}>
                                Applies setup inflation assumptions (CPCF {state.assumptions.cpcfUplift * 100}%, Workforce {state.assumptions.workforceInflation * 100}%)
                            </p>
                        </SectionCard>
                    </div>
                </div>

                {/* Viability Checklist Section */}
                <div className="stagger-3">"""

dash = dash.replace(old_part, new_part)

# Fix 2: Remove extra closing div
old_end = """                                />
                            </div>
                        </SectionCard>
                    </div>
                </div>
            </div>
        </div>
    );"""

new_end = """                                />
                            </div>
                        </SectionCard>
                    </div>
            </div>
        </div>
    );"""

dash = dash.replace(old_end, new_end)

# Fix 3: replace opaque white wrappers formatting
dash = dash.replace("'rgba(255,255,255,0.1)'", "'var(--border-subtle)'")
dash = dash.replace('"rgba(255,255,255,0.1)"', '"var(--border-subtle)"')
dash = dash.replace("'rgba(255,255,255,0.05)'", "'var(--border-subtle)'")
dash = dash.replace('"rgba(255,255,255,0.05)"', '"var(--border-subtle)"')

with open(dash_path, "w") as f:
    f.write(dash)


# Fix index.css
css_path = "/Users/dipenshah/Desktop/PPLS Pharmacy Forecast/pharmacy-forecast-app/src/index.css"
with open(css_path, "r") as f:
    css = f.read()

print_styles = """
/* Print Styles */
@media print {
  :root {
    --bg-primary: #ffffff !important;
    --bg-secondary: #f8fafc !important;
    --bg-elevated: #f1f5f9 !important;
    --text-primary: #0f172a !important;
    --text-secondary: #334155 !important;
    --text-muted: #64748b !important;
    --glass-bg: #ffffff !important;
    --glass-border: #cbd5e1 !important;
    --glass-shadow: none !important;
    --border-subtle: #cbd5e1 !important;
  }

  html {
    font-size: 11px !important;
  }

  body {
    background-color: #ffffff !important;
    background-image: none !important;
    color: #0f172a !important;
  }

  .app-container, .main-content, body {
    height: auto !important;
    overflow: visible !important;
    position: static !important;
    padding: 0 !important;
    margin: 0 !important;
  }
  
  .sidebar {
    display: none !important;
  }
  
  button, .primary-button {
    display: none !important;
  }
  
  * {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    color-adjust: exact !important;
  }
  
  .text-gradient {
    background: none !important;
    color: var(--accent-primary) !important;
    -webkit-text-fill-color: var(--accent-primary) !important;
  }

  .glass-panel {
    background: #ffffff !important;
    box-shadow: none !important;
    border-left: 1px solid #cbd5e1 !important;
    border-right: 1px solid #cbd5e1 !important;
    border-bottom: 1px solid #cbd5e1 !important;
    padding: 1rem !important;
  }

  .glass-panel, .kpi-card, .recharts-wrapper, .form-group {
    page-break-inside: avoid;
    break-inside: avoid;
  }

  .dashboard-grid {
    gap: 1.25rem !important;
    margin-bottom: 1.25rem !important;
  }

  #dashboard-content {
    max-width: 100% !important;
    transform: scale(0.92);
    transform-origin: top left;
    width: 108.6%;
  }

  .mb-8 { margin-bottom: 1.25rem !important; }
  .mt-4 { margin-top: 0.5rem !important; }

  @page {
    margin: 0.5cm;
    size: A4 portrait;
  }
}
"""

if "/* Print Styles */" in css:
    css = css[:css.index("/* Print Styles */")] + print_styles
else:
    css += print_styles

with open(css_path, "w") as f:
    f.write(css)

print("Updates applied successfully.")
