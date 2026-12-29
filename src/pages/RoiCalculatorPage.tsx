import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, RotateCcw, TrendingUp } from 'lucide-react';
import './Pages.css';
import './RoiCalculatorPage.css';

interface RoiCalculatorPageProps {
  onNavigateRoute: (path: string) => void;
  onOpenProposal: (topic?: string) => void;
}

type CalcMode = 'leadgen' | 'ecommerce';

interface PresetConfig {
  id: string;
  label: string;
  mode: CalcMode;
  spend: number;
  cpc: number;
  conv: number;
  closeOrLift: number;
  valueOrAov: number;
}

const PRESETS: PresetConfig[] = [
  {
    id: 'local-service',
    label: 'Service Business',
    mode: 'leadgen',
    spend: 2500,
    cpc: 1.6,
    conv: 5,
    closeOrLift: 22,
    valueOrAov: 1500,
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    mode: 'leadgen',
    spend: 4000,
    cpc: 1.4,
    conv: 4,
    closeOrLift: 12,
    valueOrAov: 4500,
  },
  {
    id: 'b2b-saas',
    label: 'B2B / SaaS',
    mode: 'leadgen',
    spend: 6000,
    cpc: 2.8,
    conv: 3.5,
    closeOrLift: 18,
    valueOrAov: 3200,
  },
  {
    id: 'shopify-ecom',
    label: 'Shopify Store',
    mode: 'ecommerce',
    spend: 5000,
    cpc: 1.1,
    conv: 2.8,
    closeOrLift: 25,
    valueOrAov: 85,
  },
];

const formatCurrency = (val: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(val);

const formatNumber = (val: number) =>
  new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(val);

const clamp = (num: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Number.isFinite(num) ? num : min));

export const RoiCalculatorPage: React.FC<RoiCalculatorPageProps> = ({
  onNavigateRoute,
  onOpenProposal,
}) => {
  const [mode, setMode] = useState<CalcMode>('leadgen');
  const [activePreset, setActivePreset] = useState<string>('local-service');

  // Lead-Gen state
  const [adSpend, setAdSpend] = useState(2500);
  const [cpc, setCpc] = useState(1.6);
  const [siteConvRate, setSiteConvRate] = useState(5);
  const [closeRate, setCloseRate] = useState(22);
  const [dealValue, setDealValue] = useState(1500);

  // eCommerce state
  const [ecomSpend, setEcomSpend] = useState(5000);
  const [ecomCpc, setEcomCpc] = useState(1.1);
  const [storeConvRate, setStoreConvRate] = useState(2.8);
  const [aov, setAov] = useState(85);
  const [emailLiftPct, setEmailLiftPct] = useState(25);

  const [withOptimization, setWithOptimization] = useState(true);

  const applyPreset = (preset: PresetConfig) => {
    setActivePreset(preset.id);
    setMode(preset.mode);
    if (preset.mode === 'leadgen') {
      setAdSpend(preset.spend);
      setCpc(preset.cpc);
      setSiteConvRate(preset.conv);
      setCloseRate(preset.closeOrLift);
      setDealValue(preset.valueOrAov);
    } else {
      setEcomSpend(preset.spend);
      setEcomCpc(preset.cpc);
      setStoreConvRate(preset.conv);
      setAov(preset.valueOrAov);
      setEmailLiftPct(preset.closeOrLift);
    }
  };

  const handleReset = () => {
    const defaultPreset =
      PRESETS.find((p) => p.mode === mode) ?? PRESETS[0];
    applyPreset(defaultPreset);
    setWithOptimization(true);
  };

  const results = useMemo(() => {
    if (mode === 'leadgen') {
      const safeCpc = Math.max(0.1, cpc);
      const clicks = adSpend / safeCpc;
      const baseLeads = clicks * (siteConvRate / 100);
      const baseCustomers = baseLeads * (closeRate / 100);
      const baseRevenue = baseCustomers * dealValue;

      const optLeads = withOptimization ? baseLeads * 1.25 : baseLeads;
      const optCustomers = withOptimization
        ? optLeads * ((closeRate * 1.2) / 100)
        : baseCustomers;
      const optRevenue = optCustomers * dealValue;
      const roas = adSpend > 0 ? optRevenue / adSpend : 0;
      const netProfit = optRevenue - adSpend;
      const cpl = optLeads > 0 ? adSpend / optLeads : 0;
      const cpa = optCustomers > 0 ? adSpend / optCustomers : 0;

      return {
        clicks: Math.round(clicks),
        primaryLabel: 'Estimated Leads',
        primaryCount: Math.round(optLeads),
        secondaryLabel: 'Closed Clients',
        secondaryCount: Math.round(optCustomers),
        isSecondaryCurrency: false,
        unitCostLabel: 'Est. Cost Per Lead',
        unitCost: formatCurrency(cpl),
        cpaLabel: 'Cost Per Client',
        cpaValue: formatCurrency(cpa),
        baseRevenue,
        monthlyRevenue: optRevenue,
        annualRevenue: optRevenue * 12,
        netProfit,
        roas,
        liftDelta: optRevenue - baseRevenue,
      };
    }

    const safeCpc = Math.max(0.1, ecomCpc);
    const baseClicks = ecomSpend / safeCpc;
    const baseOrders = baseClicks * (storeConvRate / 100);
    const baseAdRevenue = baseOrders * aov;
    const baseTotalRevenue = baseAdRevenue * (1 + emailLiftPct / 100);

    const optClicks = withOptimization ? ecomSpend / (safeCpc * 0.9) : baseClicks;
    const optOrders = withOptimization
      ? optClicks * ((storeConvRate * 1.22) / 100)
      : baseOrders;
    const optAdRevenue = optOrders * aov;
    const optTotalRevenue = optAdRevenue * (1 + emailLiftPct / 100);
    const roas = ecomSpend > 0 ? optTotalRevenue / ecomSpend : 0;
    const netProfit = optTotalRevenue - ecomSpend;
    const cpo = optOrders > 0 ? ecomSpend / optOrders : 0;

    return {
      clicks: Math.round(optClicks),
      primaryLabel: 'Estimated Orders',
      primaryCount: Math.round(optOrders),
      secondaryLabel: 'Klaviyo Email Share',
      secondaryCount: Math.round(optTotalRevenue - optAdRevenue),
      isSecondaryCurrency: true,
      unitCostLabel: 'Est. Cost Per Order',
      unitCost: formatCurrency(cpo),
      cpaLabel: 'Blended AOV + Email',
      cpaValue: formatCurrency(aov * (1 + emailLiftPct / 100)),
      baseRevenue: baseTotalRevenue,
      monthlyRevenue: optTotalRevenue,
      annualRevenue: optTotalRevenue * 12,
      netProfit,
      roas,
      liftDelta: optTotalRevenue - baseTotalRevenue,
    };
  }, [
    mode,
    adSpend,
    cpc,
    siteConvRate,
    closeRate,
    dealValue,
    ecomSpend,
    ecomCpc,
    storeConvRate,
    aov,
    emailLiftPct,
    withOptimization,
  ]);

  const maxBar = Math.max(results.monthlyRevenue, results.baseRevenue, 1);
  const baseBarWidth = Math.round((results.baseRevenue / maxBar) * 100);
  const optBarWidth = Math.round((results.monthlyRevenue / maxBar) * 100);

  const handleRequestPlan = () => {
    const spend = mode === 'leadgen' ? adSpend : ecomSpend;
    onOpenProposal(
      `ROI Calculator Plan (${mode === 'leadgen' ? 'Lead-Gen' : 'eCommerce'}, ${formatCurrency(
        spend
      )}/mo ad spend, ${results.roas.toFixed(1)}x target ROAS)`
    );
  };

  return (
    <div>
      <section className="roi-hero">
        <div className="container roi-hero__grid">
          <div>
            <nav className="page-hero__crumb" aria-label="Breadcrumb">
              <button type="button" onClick={() => onNavigateRoute('/')}>
                Home
              </button>
              <ChevronRight size={14} />
              <span>ROI Calculator</span>
            </nav>

            <h1 className="roi-title">
              Calculate Your Paid Ads &amp;{' '}
              <span className="roi-title__accent">Funnel ROI</span>
            </h1>
            <p className="roi-sub">
              Pick an industry preset or enter your own numbers to see how ad spend, website
              conversion rate, and automated follow-ups translate into real monthly revenue.
            </p>
          </div>

          <div className="roi-hero-note">
            <strong>Built for real planning</strong>
            <p>
              Use the sliders or type exact numbers into any box. Toggle Web CRO &amp; Automation to
              compare your baseline funnel against an optimized setup.
            </p>
          </div>
        </div>
      </section>

      <section className="roi-main">
        <div className="container">
          <div className="roi-toolbar">
            <div className="roi-mode-bar" role="tablist" aria-label="Business type">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'leadgen'}
                className={`roi-mode-btn ${mode === 'leadgen' ? 'roi-mode-btn--active' : ''}`}
                onClick={() => {
                  setMode('leadgen');
                  setActivePreset('local-service');
                }}
              >
                Lead-Gen &amp; Services
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'ecommerce'}
                className={`roi-mode-btn ${mode === 'ecommerce' ? 'roi-mode-btn--active' : ''}`}
                onClick={() => {
                  setMode('ecommerce');
                  setActivePreset('shopify-ecom');
                }}
              >
                eCommerce / Shopify
              </button>
            </div>

            <div className="roi-presets" aria-label="Quick industry presets">
              <span className="roi-presets__label">Presets:</span>
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`roi-preset-chip ${
                    activePreset === preset.id ? 'roi-preset-chip--active' : ''
                  }`}
                  onClick={() => applyPreset(preset)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="roi-grid">
            {/* Left Inputs Card */}
            <div className="roi-inputs-card">
              <div className="roi-inputs-card__head">
                <h2>Your Funnel Inputs</h2>
                <button type="button" className="roi-reset-btn" onClick={handleReset}>
                  <RotateCcw size={14} />
                  <span>Reset</span>
                </button>
              </div>

              {mode === 'leadgen' ? (
                <>
                  <div className="roi-control">
                    <div className="roi-control__top">
                      <label htmlFor="lg-spend" className="roi-control__label">
                        Monthly Ad Spend
                      </label>
                      <div className="roi-num-wrap">
                        <span className="roi-num-affix">$</span>
                        <input
                          id="lg-spend"
                          type="number"
                          min={200}
                          max={100000}
                          step={100}
                          value={adSpend}
                          onChange={(e) => {
                            setActivePreset('');
                            setAdSpend(clamp(Number(e.target.value), 200, 100000));
                          }}
                          className="roi-num-input"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min={500}
                      max={30000}
                      step={250}
                      value={Math.min(adSpend, 30000)}
                      onChange={(e) => {
                        setActivePreset('');
                        setAdSpend(Number(e.target.value));
                      }}
                      className="roi-slider"
                      aria-label="Monthly Ad Spend slider"
                    />
                  </div>

                  <div className="roi-control">
                    <div className="roi-control__top">
                      <label htmlFor="lg-cpc" className="roi-control__label">
                        Average Cost Per Click (CPC)
                      </label>
                      <div className="roi-num-wrap">
                        <span className="roi-num-affix">$</span>
                        <input
                          id="lg-cpc"
                          type="number"
                          min={0.1}
                          max={25}
                          step={0.1}
                          value={cpc}
                          onChange={(e) => {
                            setActivePreset('');
                            setCpc(clamp(Number(e.target.value), 0.1, 25));
                          }}
                          className="roi-num-input"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min={0.3}
                      max={10}
                      step={0.1}
                      value={Math.min(cpc, 10)}
                      onChange={(e) => {
                        setActivePreset('');
                        setCpc(Number(e.target.value));
                      }}
                      className="roi-slider"
                      aria-label="Average CPC slider"
                    />
                  </div>

                  <div className="roi-control">
                    <div className="roi-control__top">
                      <label htmlFor="lg-conv" className="roi-control__label">
                        Website Conversion Rate
                      </label>
                      <div className="roi-num-wrap">
                        <input
                          id="lg-conv"
                          type="number"
                          min={0.5}
                          max={30}
                          step={0.5}
                          value={siteConvRate}
                          onChange={(e) => {
                            setActivePreset('');
                            setSiteConvRate(clamp(Number(e.target.value), 0.5, 30));
                          }}
                          className="roi-num-input"
                        />
                        <span className="roi-num-affix">%</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={15}
                      step={0.5}
                      value={Math.min(siteConvRate, 15)}
                      onChange={(e) => {
                        setActivePreset('');
                        setSiteConvRate(Number(e.target.value));
                      }}
                      className="roi-slider"
                      aria-label="Website Conversion Rate slider"
                    />
                  </div>

                  <div className="roi-control">
                    <div className="roi-control__top">
                      <label htmlFor="lg-close" className="roi-control__label">
                        Lead-to-Client Close Rate
                      </label>
                      <div className="roi-num-wrap">
                        <input
                          id="lg-close"
                          type="number"
                          min={1}
                          max={80}
                          step={1}
                          value={closeRate}
                          onChange={(e) => {
                            setActivePreset('');
                            setCloseRate(clamp(Number(e.target.value), 1, 80));
                          }}
                          className="roi-num-input"
                        />
                        <span className="roi-num-affix">%</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={60}
                      step={1}
                      value={Math.min(closeRate, 60)}
                      onChange={(e) => {
                        setActivePreset('');
                        setCloseRate(Number(e.target.value));
                      }}
                      className="roi-slider"
                      aria-label="Lead-to-Client Close Rate slider"
                    />
                  </div>

                  <div className="roi-control">
                    <div className="roi-control__top">
                      <label htmlFor="lg-val" className="roi-control__label">
                        Average Customer / Deal Value
                      </label>
                      <div className="roi-num-wrap">
                        <span className="roi-num-affix">$</span>
                        <input
                          id="lg-val"
                          type="number"
                          min={100}
                          max={100000}
                          step={100}
                          value={dealValue}
                          onChange={(e) => {
                            setActivePreset('');
                            setDealValue(clamp(Number(e.target.value), 100, 100000));
                          }}
                          className="roi-num-input"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min={200}
                      max={15000}
                      step={100}
                      value={Math.min(dealValue, 15000)}
                      onChange={(e) => {
                        setActivePreset('');
                        setDealValue(Number(e.target.value));
                      }}
                      className="roi-slider"
                      aria-label="Average Customer Value slider"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="roi-control">
                    <div className="roi-control__top">
                      <label htmlFor="ec-spend" className="roi-control__label">
                        Monthly Ad Spend
                      </label>
                      <div className="roi-num-wrap">
                        <span className="roi-num-affix">$</span>
                        <input
                          id="ec-spend"
                          type="number"
                          min={200}
                          max={150000}
                          step={250}
                          value={ecomSpend}
                          onChange={(e) => {
                            setActivePreset('');
                            setEcomSpend(clamp(Number(e.target.value), 200, 150000));
                          }}
                          className="roi-num-input"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min={500}
                      max={50000}
                      step={500}
                      value={Math.min(ecomSpend, 50000)}
                      onChange={(e) => {
                        setActivePreset('');
                        setEcomSpend(Number(e.target.value));
                      }}
                      className="roi-slider"
                      aria-label="Monthly Ad Spend slider"
                    />
                  </div>

                  <div className="roi-control">
                    <div className="roi-control__top">
                      <label htmlFor="ec-cpc" className="roi-control__label">
                        Average Cost Per Click (CPC)
                      </label>
                      <div className="roi-num-wrap">
                        <span className="roi-num-affix">$</span>
                        <input
                          id="ec-cpc"
                          type="number"
                          min={0.1}
                          max={15}
                          step={0.1}
                          value={ecomCpc}
                          onChange={(e) => {
                            setActivePreset('');
                            setEcomCpc(clamp(Number(e.target.value), 0.1, 15));
                          }}
                          className="roi-num-input"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min={0.3}
                      max={5}
                      step={0.1}
                      value={Math.min(ecomCpc, 5)}
                      onChange={(e) => {
                        setActivePreset('');
                        setEcomCpc(Number(e.target.value));
                      }}
                      className="roi-slider"
                      aria-label="Average CPC slider"
                    />
                  </div>

                  <div className="roi-control">
                    <div className="roi-control__top">
                      <label htmlFor="ec-conv" className="roi-control__label">
                        Store Conversion Rate
                      </label>
                      <div className="roi-num-wrap">
                        <input
                          id="ec-conv"
                          type="number"
                          min={0.5}
                          max={15}
                          step={0.1}
                          value={storeConvRate}
                          onChange={(e) => {
                            setActivePreset('');
                            setStoreConvRate(clamp(Number(e.target.value), 0.5, 15));
                          }}
                          className="roi-num-input"
                        />
                        <span className="roi-num-affix">%</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={0.8}
                      max={8}
                      step={0.2}
                      value={Math.min(storeConvRate, 8)}
                      onChange={(e) => {
                        setActivePreset('');
                        setStoreConvRate(Number(e.target.value));
                      }}
                      className="roi-slider"
                      aria-label="Store Conversion Rate slider"
                    />
                  </div>

                  <div className="roi-control">
                    <div className="roi-control__top">
                      <label htmlFor="ec-aov" className="roi-control__label">
                        Average Order Value (AOV)
                      </label>
                      <div className="roi-num-wrap">
                        <span className="roi-num-affix">$</span>
                        <input
                          id="ec-aov"
                          type="number"
                          min={15}
                          max={2000}
                          step={5}
                          value={aov}
                          onChange={(e) => {
                            setActivePreset('');
                            setAov(clamp(Number(e.target.value), 15, 2000));
                          }}
                          className="roi-num-input"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min={25}
                      max={500}
                      step={5}
                      value={Math.min(aov, 500)}
                      onChange={(e) => {
                        setActivePreset('');
                        setAov(Number(e.target.value));
                      }}
                      className="roi-slider"
                      aria-label="Average Order Value slider"
                    />
                  </div>

                  <div className="roi-control">
                    <div className="roi-control__top">
                      <label htmlFor="ec-email" className="roi-control__label">
                        Email / Klaviyo Repeat Revenue Lift
                      </label>
                      <div className="roi-num-wrap">
                        <input
                          id="ec-email"
                          type="number"
                          min={0}
                          max={80}
                          step={5}
                          value={emailLiftPct}
                          onChange={(e) => {
                            setActivePreset('');
                            setEmailLiftPct(clamp(Number(e.target.value), 0, 80));
                          }}
                          className="roi-num-input"
                        />
                        <span className="roi-num-affix">%</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={50}
                      step={5}
                      value={Math.min(emailLiftPct, 50)}
                      onChange={(e) => {
                        setActivePreset('');
                        setEmailLiftPct(Number(e.target.value));
                      }}
                      className="roi-slider"
                      aria-label="Email Revenue Lift slider"
                    />
                  </div>
                </>
              )}

              <div className="roi-boost-box">
                <div>
                  <strong>Include Web CRO &amp; Automation Lift</strong>
                  <span>
                    {mode === 'leadgen'
                      ? 'Models faster landing pages (+25% conv.) & < 90s GoHighLevel follow-up (+20% close rate).'
                      : 'Models faster Shopify/storefront CRO (+22% conv.) & fresh video hooks (-10% CPC).'}
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={withOptimization}
                  aria-label="Include Web CRO and Automation Lift"
                  className={`roi-switch ${withOptimization ? 'roi-switch--on' : ''}`}
                  onClick={() => setWithOptimization((prev) => !prev)}
                >
                  <span className="roi-switch__knob" />
                </button>
              </div>
            </div>

            {/* Right Obsidian Results Card */}
            <aside className="roi-results-card" aria-live="polite">
              <div className="roi-results-card__top">
                <span className="roi-results-card__label">PROJECTED MONTHLY OUTCOME</span>
                <span className="roi-roas-badge">{results.roas.toFixed(1)}x ROAS</span>
              </div>

              <div className="roi-hero-figure">
                <span>Projected Monthly Revenue</span>
                <strong>{formatCurrency(results.monthlyRevenue)}</strong>
                {withOptimization && results.liftDelta > 0 && (
                  <span className="roi-hero-figure__lift">
                    <TrendingUp size={15} />
                    +{formatCurrency(results.liftDelta)}/mo from CRO &amp; automation
                  </span>
                )}
              </div>

              {/* Baseline vs Optimized Comparison Bars */}
              <div className="roi-compare">
                <div>
                  <div className="roi-bar-row__head">
                    <span>Baseline Funnel</span>
                    <strong>{formatCurrency(results.baseRevenue)}/mo</strong>
                  </div>
                  <div className="roi-bar-track">
                    <div className="roi-bar-fill" style={{ width: `${baseBarWidth}%` }} />
                  </div>
                </div>

                <div>
                  <div className="roi-bar-row__head">
                    <span>{withOptimization ? 'With Inzane System' : 'Current Setup'}</span>
                    <strong>{formatCurrency(results.monthlyRevenue)}/mo</strong>
                  </div>
                  <div className="roi-bar-track">
                    <div
                      className="roi-bar-fill roi-bar-fill--accent"
                      style={{ width: `${optBarWidth}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="roi-metrics-grid">
                <div className="roi-metric-box">
                  <span>{results.primaryLabel}</span>
                  <strong>{formatNumber(results.primaryCount)}</strong>
                </div>

                <div className="roi-metric-box">
                  <span>{results.secondaryLabel}</span>
                  <strong>
                    {results.isSecondaryCurrency
                      ? formatCurrency(results.secondaryCount)
                      : formatNumber(results.secondaryCount)}
                  </strong>
                </div>

                <div className="roi-metric-box">
                  <span>{results.unitCostLabel}</span>
                  <strong>{results.unitCost}</strong>
                </div>

                <div className="roi-metric-box">
                  <span>{results.cpaLabel}</span>
                  <strong>{results.cpaValue}</strong>
                </div>

                <div className="roi-metric-box">
                  <span>Net Return After Ad Spend</span>
                  <strong>{formatCurrency(results.netProfit)}</strong>
                </div>

                <div className="roi-metric-box">
                  <span>Projected Annual Revenue</span>
                  <strong>{formatCurrency(results.annualRevenue)}</strong>
                </div>
              </div>

              <button
                type="button"
                className="btn-primary roi-cta-btn"
                onClick={handleRequestPlan}
              >
                <span>Get a Custom Growth Plan</span>
                <ArrowRight size={17} />
              </button>

              <p className="roi-disclaimer">
                Estimates are for planning purposes based on your inputs and do not guarantee
                exact ad platform performance.
              </p>
            </aside>
          </div>

          {/* Live Funnel Step Breakdown */}
          <div className="roi-formula-band" aria-label="Funnel breakdown">
            <div className="roi-formula-card">
              <span>Step 01 / Traffic</span>
              <strong>{formatNumber(results.clicks)}</strong>
              <p>Monthly clicks from your ad budget</p>
            </div>
            <div className="roi-formula-card">
              <span>Step 02 / Conversion</span>
              <strong>{formatNumber(results.primaryCount)}</strong>
              <p>{results.primaryLabel} from your site</p>
            </div>
            <div className="roi-formula-card">
              <span>Step 03 / Efficiency</span>
              <strong>{results.unitCost}</strong>
              <p>{results.unitCostLabel}</p>
            </div>
            <div className="roi-formula-card">
              <span>Step 04 / Scale</span>
              <strong>{results.roas.toFixed(1)}x</strong>
              <p>Projected return on ad spend</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
