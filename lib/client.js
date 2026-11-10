window.__ModuleLoader__.load({
  id: "dsh-session-dashboard",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    const React = require("react");
    const CSS = "/* dsh-session-dashboard · Web 半边样式\n * 只使用 DSH 主题 token（--dsw-*），保证浅色/深色与任意皮肤下都协调。\n * 所有选择器都以 .sd- 前缀作用域，避免影响宿主 UI。\n */\n\n.sd-root {\n  box-sizing: border-box;\n  min-height: 100%;\n  overflow-y: auto;\n  padding: calc(var(--dsh-frame-top-clearance, 0px) + 34px) 36px 72px;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-base);\n  font-family: var(--dsw-font-family);\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.sd-shell {\n  width: 100%;\n  max-width: 1320px;\n  margin: 0 auto;\n}\n\n/* ---------- 头部 ---------- */\n.sd-head {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 20px;\n  flex-wrap: wrap;\n  margin-bottom: 22px;\n}\n\n.sd-eyebrow {\n  margin: 0 0 8px;\n  font-size: 10.5px;\n  font-weight: 600;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-title {\n  margin: 0;\n  font-size: 27px;\n  line-height: 1.2;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-sub {\n  margin: 8px 0 0;\n  max-width: 720px;\n  font-size: 12.5px;\n  line-height: 1.65;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.sd-sub strong {\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n}\n\n.sd-controls {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.sd-controls-note {\n  font-size: 11.5px;\n  color: var(--dsw-alias-label-tertiary);\n  font-variant-numeric: tabular-nums;\n}\n\n.sd-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 30px;\n  padding: 0 12px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-sm);\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-secondary);\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background 140ms ease, color 140ms ease, border-color 140ms ease;\n}\n\n.sd-btn:hover {\n  background: var(--dsw-alias-interactive-bg-hover-solid);\n  border-color: var(--dsw-alias-border-l3);\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-btn:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n.sd-btn:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n\n.sd-btn--primary {\n  border-color: transparent;\n  background: var(--dsw-alias-state-business-primary);\n  color: var(--dsw-alias-label-primary-foreground);\n}\n\n.sd-btn--primary:hover {\n  background: var(--dsw-alias-state-business-primary);\n  color: var(--dsw-alias-label-primary-foreground);\n  filter: brightness(1.06);\n}\n\n.sd-btn--ghost {\n  background: transparent;\n  border-color: transparent;\n}\n\n.sd-btn--sm {\n  height: 26px;\n  padding: 0 9px;\n  font-size: 11.5px;\n}\n\n.sd-ic {\n  display: inline-flex;\n  width: 14px;\n  height: 14px;\n  flex: none;\n}\n\n.sd-seg {\n  display: inline-flex;\n  padding: 2px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-sm);\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.sd-seg button {\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  font-family: inherit;\n  font-size: 11.5px;\n  height: 24px;\n  padding: 0 10px;\n  border-radius: calc(var(--dsw-radius-sm) - 2px);\n  cursor: pointer;\n}\n\n.sd-seg button:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-seg button[data-on='true'] {\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  box-shadow: var(--dsw-shadow-lv1);\n  font-weight: 600;\n}\n\n/* ---------- KPI ---------- */\n.sd-kpis {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 12px;\n  margin-bottom: 16px;\n}\n\n.sd-kpi {\n  position: relative;\n  min-width: 0;\n  padding: 15px 16px 13px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-lg);\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: var(--dsw-shadow-lv1);\n  overflow: hidden;\n}\n\n.sd-kpi::after {\n  content: '';\n  position: absolute;\n  inset: 0 0 auto 0;\n  height: 2px;\n  background: var(--sd-accent, var(--dsw-alias-state-business-primary));\n  opacity: 0.7;\n}\n\n.sd-kpi-label {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-kpi-value {\n  margin-top: 8px;\n  font-size: 25px;\n  line-height: 1.1;\n  font-weight: 600;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-primary);\n  white-space: nowrap;\n}\n\n.sd-kpi-value small {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-tertiary);\n  margin-left: 3px;\n}\n\n.sd-kpi-foot {\n  margin-top: 8px;\n  min-height: 15px;\n  font-size: 11px;\n  color: var(--dsw-alias-label-tertiary);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-kpi-spark {\n  position: absolute;\n  right: 12px;\n  top: 14px;\n  width: 54px;\n  height: 20px;\n  opacity: 0.55;\n  pointer-events: none;\n}\n\n/* ---------- 网格 / 卡片 ---------- */\n.sd-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);\n  gap: 12px;\n  margin-bottom: 12px;\n}\n\n.sd-grid--3 {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n\n.sd-card {\n  min-width: 0;\n  padding: 16px 17px 15px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-lg);\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: var(--dsw-shadow-lv1);\n}\n\n.sd-card-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 12px;\n}\n\n.sd-card-title {\n  margin: 0;\n  font-size: 12.5px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-card-note {\n  font-size: 11px;\n  color: var(--dsw-alias-label-tertiary);\n  font-variant-numeric: tabular-nums;\n}\n\n/* ---------- 图表 ---------- */\n.sd-chart {\n  position: relative;\n  width: 100%;\n}\n\n.sd-chart svg {\n  display: block;\n  width: 100%;\n  overflow: visible;\n}\n\n.sd-axis {\n  font-size: 9.5px;\n  fill: var(--dsw-alias-label-caption);\n  font-family: var(--dsw-font-family);\n}\n\n.sd-gridline {\n  stroke: var(--dsw-alias-border-l1);\n  stroke-width: 1;\n  stroke-dasharray: 3 4;\n}\n\n.sd-bar {\n  fill: var(--dsw-alias-state-business-primary);\n  opacity: 0.82;\n  transition: opacity 120ms ease;\n}\n\n.sd-bar:hover {\n  opacity: 1;\n}\n\n.sd-area {\n  fill: var(--dsw-alias-state-business-primary);\n  opacity: 0.12;\n}\n\n.sd-line {\n  fill: none;\n  stroke: var(--dsw-alias-state-business-primary);\n  stroke-width: 1.8;\n  stroke-linejoin: round;\n  stroke-linecap: round;\n}\n\n.sd-dot {\n  fill: var(--dsw-alias-bg-layer-1);\n  stroke: var(--dsw-alias-state-business-primary);\n  stroke-width: 1.6;\n}\n\n.sd-tip {\n  position: absolute;\n  z-index: 5;\n  transform: translate(-50%, -100%);\n  pointer-events: none;\n  padding: 6px 8px;\n  border-radius: var(--dsw-radius-sm);\n  background: var(--dsw-alias-tooltip-bg);\n  color: var(--dsw-alias-tooltip-label, var(--dsw-alias-label-primary-foreground));\n  font-size: 11px;\n  line-height: 1.5;\n  white-space: nowrap;\n  box-shadow: var(--dsw-shadow-lv2);\n}\n\n.sd-tip b {\n  font-weight: 600;\n}\n\n/* 甜甜圈 */\n.sd-donut {\n  position: relative;\n  width: 100%;\n  max-width: 190px;\n  margin: 0 auto;\n}\n\n.sd-donut svg {\n  display: block;\n  width: 100%;\n}\n\n.sd-donut-center {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  pointer-events: none;\n  text-align: center;\n}\n\n.sd-donut-value {\n  font-size: 20px;\n  font-weight: 600;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-donut-label {\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n  margin-top: 2px;\n}\n\n.sd-legend {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  margin-top: 14px;\n}\n\n.sd-legend-row {\n  display: grid;\n  grid-template-columns: 10px minmax(0, 1fr) auto auto;\n  gap: 8px;\n  align-items: center;\n  font-size: 11.5px;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.sd-legend-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 2px;\n}\n\n.sd-legend-name {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--dsw-alias-label-primary);\n  font-weight: 500;\n}\n\n.sd-legend-share {\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-legend-tokens {\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-tertiary);\n  min-width: 48px;\n  text-align: right;\n}\n\n/* 横向条 */\n.sd-bars {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.sd-bar-row {\n  display: grid;\n  grid-template-columns: minmax(86px, 0.9fr) minmax(0, 2fr) auto;\n  gap: 10px;\n  align-items: center;\n  font-size: 11.5px;\n}\n\n.sd-bar-name {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--dsw-alias-label-secondary);\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 11px;\n}\n\n.sd-bar-track {\n  height: 6px;\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-3);\n  overflow: hidden;\n}\n\n.sd-bar-fill {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 0.85;\n}\n\n.sd-bar-value {\n  min-width: 52px;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-bar-value b {\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n}\n\n/* ---------- 会话表 ---------- */\n.sd-toolbar {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 10px;\n}\n\n.sd-search {\n  position: relative;\n  flex: 1 1 240px;\n  min-width: 180px;\n  max-width: 380px;\n}\n\n.sd-search svg {\n  position: absolute;\n  left: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 13px;\n  height: 13px;\n  color: var(--dsw-alias-label-tertiary);\n  pointer-events: none;\n}\n\n.sd-search input {\n  width: 100%;\n  height: 30px;\n  box-sizing: border-box;\n  padding: 0 10px 0 30px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-sm);\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 12px;\n  outline: none;\n}\n\n.sd-search input::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-search input:focus {\n  border-color: var(--dsw-alias-state-business-primary);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 18%, transparent);\n}\n\n.sd-table {\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-lg);\n  overflow: hidden;\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.sd-thead,\n.sd-tr {\n  display: grid;\n  grid-template-columns: minmax(0, 2.7fr) minmax(92px, 0.8fr) 64px 84px 78px 70px 104px;\n  gap: 10px;\n  align-items: center;\n  padding: 0 14px;\n}\n\n.sd-thead {\n  height: 36px;\n  border-bottom: 1px solid var(--dsw-alias-border-l1);\n  background: var(--dsw-alias-bg-layer-2);\n  font-size: 10.5px;\n  font-weight: 600;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-th {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  border: 0;\n  padding: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  letter-spacing: inherit;\n  text-transform: inherit;\n  cursor: pointer;\n}\n\n.sd-th:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-th[data-on='true'] {\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-th--r {\n  justify-content: flex-end;\n}\n\n.sd-tbody {\n  display: flex;\n  flex-direction: column;\n}\n\n.sd-tr {\n  min-height: 52px;\n  padding-top: 9px;\n  padding-bottom: 9px;\n  border: 0;\n  border-bottom: 1px solid var(--dsw-alias-border-l1);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  text-align: left;\n  font-family: inherit;\n  cursor: pointer;\n  transition: background 120ms ease;\n}\n\n.sd-tr:last-child {\n  border-bottom: 0;\n}\n\n.sd-tr:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.sd-tr:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: -2px;\n}\n\n.sd-session {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n\n.sd-status {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  flex: none;\n  background: var(--dsw-alias-state-idle-primary);\n}\n\n.sd-status[data-state='running'] {\n  background: var(--dsw-alias-state-success-primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 20%, transparent);\n  animation: sd-pulse 1.8s ease-in-out infinite;\n}\n\n.sd-status[data-state='archived'] {\n  background: var(--dsw-alias-state-warn-primary);\n  opacity: 0.7;\n}\n\n@keyframes sd-pulse {\n  0%, 100% { opacity: 1; }\n  50% { opacity: 0.45; }\n}\n\n.sd-session-text {\n  min-width: 0;\n}\n\n.sd-session-title {\n  display: block;\n  font-size: 12.5px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-primary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-session-meta {\n  display: block;\n  margin-top: 2px;\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-chip {\n  display: inline-flex;\n  width: fit-content;\n  justify-self: start;\n  align-items: center;\n  max-width: 100%;\n  height: 19px;\n  padding: 0 7px;\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-3);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  font-weight: 500;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-chip--model {\n  background: var(--dsw-alias-state-business-tertiary);\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  letter-spacing: -0.01em;\n}\n\n.sd-chip--warn {\n  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 16%, transparent);\n  color: var(--dsw-alias-state-warn-primary);\n}\n\n.sd-chip--error {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.sd-num {\n  font-variant-numeric: tabular-nums;\n  font-size: 12px;\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n}\n\n.sd-num--r {\n  text-align: right;\n}\n\n.sd-num--cost {\n  color: var(--dsw-alias-label-primary);\n  font-weight: 500;\n}\n\n.sd-table-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 10px 14px;\n  border-top: 1px solid var(--dsw-alias-border-l1);\n  background: var(--dsw-alias-bg-layer-2);\n  font-size: 11.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n/* ---------- 明细 ---------- */\n.sd-detail-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px;\n  flex-wrap: wrap;\n  margin-bottom: 16px;\n}\n\n.sd-detail-title {\n  margin: 6px 0 0;\n  font-size: 22px;\n  line-height: 1.25;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-detail-chips {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin-top: 9px;\n}\n\n.sd-detail-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1.55fr) minmax(280px, 1fr);\n  gap: 12px;\n  align-items: start;\n}\n\n.sd-mini-kpis {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 8px;\n  margin-bottom: 12px;\n}\n\n.sd-mini {\n  padding: 10px 12px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-bg-layer-2);\n}\n\n.sd-mini-label {\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-mini-value {\n  margin-top: 4px;\n  font-size: 17px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-turn-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.sd-turn {\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-bg-layer-1);\n  overflow: hidden;\n}\n\n.sd-turn-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 12px;\n  border-bottom: 1px solid var(--dsw-alias-border-l1);\n  background: var(--dsw-alias-bg-layer-2);\n  font-size: 11px;\n  color: var(--dsw-alias-label-tertiary);\n  flex-wrap: wrap;\n}\n\n.sd-turn-no {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 22px;\n  height: 20px;\n  padding: 0 6px;\n  border-radius: var(--dsw-radius-xs);\n  background: var(--dsw-alias-state-business-tertiary);\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n  font-size: 10.5px;\n  font-variant-numeric: tabular-nums;\n}\n\n.sd-turn-spacer {\n  flex: 1;\n}\n\n.sd-turn-body {\n  padding: 10px 12px 12px;\n}\n\n.sd-msg {\n  display: grid;\n  grid-template-columns: 42px minmax(0, 1fr);\n  gap: 10px;\n  padding: 6px 0;\n}\n\n.sd-msg + .sd-msg {\n  border-top: 1px dashed var(--dsw-alias-border-l1);\n  margin-top: 2px;\n}\n\n.sd-msg-role {\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.06em;\n  color: var(--dsw-alias-label-tertiary);\n  padding-top: 2px;\n  text-transform: uppercase;\n}\n\n.sd-msg-text {\n  min-width: 0;\n  font-size: 12px;\n  line-height: 1.7;\n  color: var(--dsw-alias-label-secondary);\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n\n.sd-msg-text--user {\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-msg-text[data-clamp='true'] {\n  display: -webkit-box;\n  -webkit-line-clamp: 5;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n\n.sd-msg-empty {\n  font-size: 11.5px;\n  color: var(--dsw-alias-label-tertiary);\n  font-style: italic;\n}\n\n.sd-msg-more {\n  margin-top: 4px;\n  border: 0;\n  background: transparent;\n  padding: 0;\n  color: var(--dsw-alias-link);\n  font-family: inherit;\n  font-size: 11px;\n  cursor: pointer;\n}\n\n.sd-turn-foot {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px solid var(--dsw-alias-border-l1);\n}\n\n.sd-side-card + .sd-side-card {\n  margin-top: 12px;\n}\n\n.sd-meta-list {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  font-size: 11.5px;\n}\n\n.sd-meta-row {\n  display: grid;\n  grid-template-columns: 62px minmax(0, 1fr);\n  gap: 8px;\n}\n\n.sd-meta-key {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-meta-val {\n  color: var(--dsw-alias-label-secondary);\n  overflow-wrap: anywhere;\n}\n\n.sd-meta-val code {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 10.5px;\n  background: var(--dsw-alias-markdown-inline-code);\n  border-radius: 3px;\n  padding: 1px 3px;\n}\n\n/* ---------- 状态 ---------- */\n.sd-loading {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.sd-skel {\n  border-radius: var(--dsw-radius-md);\n  background: linear-gradient(\n    100deg,\n    var(--dsw-alias-bg-skeleton) 20%,\n    color-mix(in srgb, var(--dsw-alias-bg-skeleton) 55%, transparent) 40%,\n    var(--dsw-alias-bg-skeleton) 60%\n  );\n  background-size: 220% 100%;\n  animation: sd-shimmer 1.4s ease-in-out infinite;\n}\n\n@keyframes sd-shimmer {\n  0% { background-position: 120% 0; }\n  100% { background-position: -80% 0; }\n}\n\n.sd-empty,\n.sd-error {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 52px 20px;\n  border: 1px dashed var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-lg);\n  background: var(--dsw-alias-bg-layer-1);\n  text-align: center;\n}\n\n.sd-empty-icon,\n.sd-error-icon {\n  display: inline-flex;\n  width: 34px;\n  height: 34px;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: var(--dsw-alias-bg-layer-3);\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-empty-title,\n.sd-error-title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-empty-text,\n.sd-error-text {\n  max-width: 520px;\n  font-size: 11.5px;\n  line-height: 1.6;\n  color: var(--dsw-alias-label-tertiary);\n  overflow-wrap: anywhere;\n}\n\n.sd-error-icon {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n/* ---------- 会话内视图 ---------- */\n.sd-view {\n  box-sizing: border-box;\n  height: 100%;\n  overflow-y: auto;\n  padding: 18px 22px 40px;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-base);\n  font-family: var(--dsw-font-family);\n  font-size: 13px;\n}\n\n.sd-view .sd-shell {\n  max-width: 1080px;\n}\n\n.sd-view .sd-title {\n  font-size: 19px;\n}\n\n.sd-view .sd-kpis {\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}\n\n.sd-view .sd-detail-grid {\n  grid-template-columns: minmax(0, 1.6fr) minmax(240px, 1fr);\n}\n\n.sd-view-note {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 14px;\n  padding: 8px 11px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-sm);\n  background: var(--dsw-alias-bg-layer-2);\n  font-size: 11.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n/* ---------- 响应式 ---------- */\n@media (max-width: 1180px) {\n  .sd-kpis { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n  .sd-grid { grid-template-columns: minmax(0, 1fr); }\n  .sd-grid--3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .sd-detail-grid { grid-template-columns: minmax(0, 1fr); }\n  .sd-thead, .sd-tr { grid-template-columns: minmax(0, 2.2fr) minmax(88px, 0.8fr) 56px 78px 72px 62px 92px; }\n}\n\n@media (max-width: 820px) {\n  .sd-root { padding: calc(var(--dsh-frame-top-clearance, 0px) + 22px) 16px 48px; }\n  .sd-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .sd-grid--3 { grid-template-columns: minmax(0, 1fr); }\n  .sd-thead { display: none; }\n  .sd-tr {\n    grid-template-columns: minmax(0, 1fr) auto;\n    grid-auto-rows: minmax(0, auto);\n    row-gap: 4px;\n    padding: 10px 12px;\n  }\n  .sd-tr > .sd-num { justify-self: end; }\n  .sd-tr > .sd-chip { display: none; }\n  .sd-mini-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .sd-title { font-size: 23px; }\n  .sd-view { padding: 14px 14px 32px; }\n  .sd-view .sd-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .sd-status[data-state='running'],\n  .sd-pulse,\n  .sd-skel {\n    animation: none;\n  }\n  .sd-tr,\n  .sd-tile,\n  .sd-turn,\n  .sd-row-arrow {\n    transition: none;\n  }\n}\n\n/* ================================================================== */\n/* v2 · 视觉升级（Hero / Bento / 时间线 / 统计条）                      */\n/* ================================================================== */\n\n.sd-root {\n  background:\n    radial-gradient(1100px 420px at 8% -10%, color-mix(in srgb, var(--dsw-alias-state-business-primary) 9%, transparent), transparent 62%),\n    radial-gradient(900px 380px at 100% -6%, color-mix(in srgb, var(--dsw-alias-link) 7%, transparent), transparent 60%),\n    var(--dsw-alias-bg-base);\n  padding-top: calc(var(--dsh-frame-top-clearance, 0px) + 30px);\n}\n\n/* ---------- Hero ---------- */\n.sd-hero {\n  position: relative;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: 26px;\n  align-items: end;\n  margin-bottom: 20px;\n  padding: 26px 28px 24px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-panel);\n  background:\n    linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-state-business-primary) 8%, var(--dsw-alias-bg-layer-1)) 0%, var(--dsw-alias-bg-layer-1) 46%, color-mix(in srgb, var(--dsw-alias-link) 6%, var(--dsw-alias-bg-layer-1)) 100%);\n  box-shadow: var(--dsw-shadow-lv1);\n  overflow: hidden;\n}\n\n.sd-hero::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  background-image:\n    linear-gradient(color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent) 1px, transparent 1px),\n    linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent) 1px, transparent 1px);\n  background-size: 26px 26px;\n  mask-image: radial-gradient(120% 100% at 0% 0%, #000 0%, transparent 62%);\n  opacity: 0.5;\n}\n\n.sd-hero::after {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  height: 3px;\n  background: linear-gradient(90deg, var(--dsw-alias-state-business-primary), var(--dsw-alias-link) 46%, transparent 92%);\n  opacity: 0.85;\n}\n\n.sd-hero-main {\n  position: relative;\n  z-index: 1;\n  min-width: 0;\n}\n\n.sd-eyebrow {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 10px;\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-eyebrow-sep {\n  opacity: 0.45;\n  letter-spacing: 0;\n}\n\n.sd-pulse {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  flex: none;\n  background: var(--dsw-alias-state-success-primary);\n  box-shadow: 0 0 0 4px color-mix(in srgb, var(--dsw-alias-state-success-primary) 16%, transparent);\n  animation: sd-pulse-dot 2.4s ease-in-out infinite;\n}\n\n@keyframes sd-pulse-dot {\n  0%, 100% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 18%, transparent); }\n  50% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--dsw-alias-state-success-primary) 3%, transparent); }\n}\n\n.sd-hero .sd-title {\n  font-size: 34px;\n  line-height: 1.12;\n  letter-spacing: -0.025em;\n  font-weight: 700;\n}\n\n.sd-hero .sd-sub {\n  max-width: 680px;\n  margin-top: 10px;\n  font-size: 12.5px;\n  line-height: 1.7;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.sd-hero-chips {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n  margin-top: 15px;\n}\n\n.sd-hero-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 24px;\n  padding: 0 10px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 72%, transparent);\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-secondary);\n  font-variant-numeric: tabular-nums;\n}\n\n.sd-hero-chip--live {\n  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 34%, transparent);\n  color: var(--dsw-alias-state-success-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 9%, transparent);\n}\n\n.sd-hero-chip--live i {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n  box-shadow: 0 0 0 3px color-mix(in srgb, currentColor 16%, transparent);\n}\n\n.sd-hero-side {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 10px;\n  min-width: 260px;\n}\n\n.sd-today {\n  display: flex;\n  align-items: baseline;\n  gap: 7px;\n  padding: 10px 14px;\n  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 22%, var(--dsw-alias-border-l1));\n  border-radius: var(--dsw-radius-md);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 7%, var(--dsw-alias-bg-layer-1));\n  box-shadow: var(--dsw-shadow-lv1);\n  white-space: nowrap;\n}\n\n.sd-today-label {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-state-business-primary);\n}\n\n.sd-today-value {\n  font-size: 19px;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-today-unit {\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-today-divider {\n  width: 1px;\n  height: 13px;\n  background: var(--dsw-alias-border-l2);\n  margin: 0 2px;\n}\n\n.sd-today-cost {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--dsw-alias-state-success-primary);\n  font-variant-numeric: tabular-nums;\n}\n\n.sd-today-turns {\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-hero-controls {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n\n.sd-updated {\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n  font-variant-numeric: tabular-nums;\n}\n\n/* ---------- Bento ---------- */\n.sd-bento {\n  display: grid;\n  grid-template-columns: repeat(12, minmax(0, 1fr));\n  gap: 12px;\n  margin-bottom: 14px;\n}\n\n.sd-tile {\n  position: relative;\n  grid-column: span 2;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 136px;\n  padding: 15px 15px 16px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-lg);\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--sd-accent, var(--dsw-alias-state-business-primary)) 4.5%, var(--dsw-alias-bg-layer-1)) 0%, var(--dsw-alias-bg-layer-1) 62%);\n  box-shadow: var(--dsw-shadow-lv1);\n  overflow: hidden;\n}\n\n.sd-tile::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  width: 3px;\n  background: var(--sd-accent, var(--dsw-alias-state-business-primary));\n  opacity: 0.75;\n}\n\n.sd-tile--tokens {\n  grid-column: span 4;\n  min-height: 136px;\n}\n\n.sd-tile-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n\n.sd-tile-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  flex: none;\n  border-radius: 8px;\n  background: color-mix(in srgb, var(--sd-accent, var(--dsw-alias-state-business-primary)) 12%, transparent);\n  color: var(--sd-accent, var(--dsw-alias-state-business-primary));\n}\n\n.sd-tile-label {\n  min-width: 0;\n  font-size: 11.5px;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-tile-badge {\n  margin-left: auto;\n  padding: 2px 7px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--sd-accent, var(--dsw-alias-state-business-primary)) 10%, transparent);\n  color: var(--sd-accent, var(--dsw-alias-state-business-primary));\n  font-size: 9.5px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n.sd-tile-value {\n  margin-top: 10px;\n  font-size: 27px;\n  line-height: 1.05;\n  font-weight: 700;\n  letter-spacing: -0.03em;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-primary);\n  white-space: nowrap;\n}\n\n.sd-tile--tokens .sd-tile-value {\n  font-size: 31px;\n}\n\n.sd-tile-value small {\n  margin-left: 4px;\n  font-size: 11px;\n  font-weight: 500;\n  letter-spacing: 0.02em;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-tile-foot {\n  margin-top: 7px;\n  min-height: 15px;\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n\n.sd-tile .sd-kpi-spark {\n  left: 0;\n  right: 0;\n  bottom: 0;\n  top: auto;\n  width: 100%;\n  height: 40px;\n  opacity: 0.11;\n  pointer-events: none;\n}\n\n.sd-tile .sd-stack {\n  margin-top: auto;\n}\n\n.sd-stack {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-top: 12px;\n}\n\n.sd-stack-bar {\n  display: flex;\n  width: 100%;\n  height: 8px;\n  border-radius: 999px;\n  overflow: hidden;\n  background: var(--dsw-alias-bg-layer-3);\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent);\n}\n\n.sd-stack-seg {\n  display: block;\n  height: 100%;\n  min-width: 3px;\n}\n\n.sd-stack-seg + .sd-stack-seg {\n  box-shadow: -2px 0 0 0 var(--dsw-alias-bg-layer-1);\n}\n\n.sd-stack-legend {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 4px 12px;\n  font-size: 10px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-stack-item {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  white-space: nowrap;\n}\n\n.sd-stack-item i {\n  width: 6px;\n  height: 6px;\n  border-radius: 2px;\n  flex: none;\n}\n\n.sd-stack-item b {\n  color: var(--dsw-alias-label-secondary);\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n/* ---------- 图表卡 ---------- */\n.sd-card--chart {\n  padding: 16px 18px 12px;\n}\n\n.sd-stat-chips {\n  display: flex;\n  align-items: flex-start;\n  gap: 22px;\n  flex-wrap: wrap;\n  margin: -2px 0 6px;\n  padding-bottom: 10px;\n  border-bottom: 1px dashed var(--dsw-alias-border-l1);\n}\n\n.sd-stat-chip {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  font-size: 10px;\n  color: var(--dsw-alias-label-tertiary);\n  letter-spacing: 0.02em;\n}\n\n.sd-stat-chip b {\n  font-size: 14px;\n  font-weight: 650;\n  color: var(--dsw-alias-label-primary);\n  font-variant-numeric: tabular-nums;\n  letter-spacing: -0.01em;\n}\n\n.sd-chart--bars,\n.sd-chart--area {\n  margin-top: 2px;\n}\n\n.sd-average-line {\n  stroke: color-mix(in srgb, var(--dsw-alias-label-primary) 28%, transparent);\n  stroke-width: 1;\n  stroke-dasharray: 4 5;\n}\n\n.sd-peak-line {\n  stroke: color-mix(in srgb, var(--dsw-alias-link) 30%, transparent);\n  stroke-width: 1;\n  stroke-dasharray: 2 4;\n}\n\n.sd-dot--last {\n  fill: var(--dsw-alias-link);\n  stroke: var(--dsw-alias-bg-layer-1);\n  stroke-width: 1.6;\n}\n\n.sd-dot--peak {\n  fill: var(--dsw-alias-bg-layer-1);\n  stroke: var(--dsw-alias-link);\n  stroke-width: 1.4;\n}\n\n.sd-dot-halo {\n  fill: color-mix(in srgb, var(--dsw-alias-link) 16%, transparent);\n  stroke: none;\n}\n\n.sd-area {\n  opacity: 1;\n}\n\n.sd-donut-wrap {\n  display: flex;\n  flex-direction: column;\n}\n\n.sd-donut {\n  max-width: 196px;\n  margin: 2px auto 0;\n}\n\n.sd-donut-value {\n  font-size: 21px;\n}\n\n.sd-legend {\n  margin-top: 12px;\n  gap: 6px;\n}\n\n.sd-legend-row {\n  grid-template-columns: 8px minmax(0, 1fr) auto auto;\n  font-size: 11px;\n  padding: 3px 0;\n}\n\n.sd-legend-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n}\n\n.sd-legend-tokens {\n  min-width: 54px;\n}\n\n.sd-bars {\n  gap: 9px;\n  margin-top: 2px;\n}\n\n.sd-bar-row {\n  grid-template-columns: 20px minmax(74px, 0.85fr) minmax(0, 2fr) auto;\n  gap: 9px;\n}\n\n.sd-bar-rank {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 9.5px;\n  color: var(--dsw-alias-label-caption);\n  letter-spacing: 0.04em;\n}\n\n.sd-bar-name {\n  font-size: 10.5px;\n}\n\n.sd-bar-track {\n  height: 7px;\n  background: var(--dsw-alias-bg-layer-3);\n}\n\n.sd-bar-fill {\n  background: linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-state-business-primary) 55%, transparent), var(--dsw-alias-state-business-primary));\n  opacity: 1;\n}\n\n.sd-bar-value {\n  font-size: 10.5px;\n  min-width: 62px;\n}\n\n.sd-bar-value em {\n  margin-left: 5px;\n  font-style: normal;\n  font-size: 9.5px;\n  color: var(--dsw-alias-state-error-primary);\n}\n\n/* ---------- 表格 v2 ---------- */\n.sd-thead,\n.sd-tr {\n  grid-template-columns: minmax(0, 2.45fr) 104px 54px 82px 78px 60px 92px 22px;\n}\n\n.sd-thead {\n  height: 38px;\n  letter-spacing: 0.08em;\n  background:\n    linear-gradient(180deg, var(--dsw-alias-bg-layer-2), color-mix(in srgb, var(--dsw-alias-bg-layer-2) 65%, var(--dsw-alias-bg-layer-1)));\n}\n\n.sd-th--arrow {\n  min-width: 0;\n}\n\n.sd-tr {\n  position: relative;\n  min-height: 56px;\n  padding-top: 10px;\n  padding-bottom: 10px;\n}\n\n.sd-tr::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  top: 12px;\n  bottom: 12px;\n  width: 2px;\n  border-radius: 2px;\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 0;\n  transition: opacity 140ms ease;\n}\n\n.sd-tr:hover {\n  background: linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-state-business-primary) 5%, transparent), transparent 55%);\n}\n\n.sd-tr:hover::before {\n  opacity: 0.85;\n}\n\n.sd-tr:focus-visible {\n  outline-offset: -2px;\n}\n\n.sd-session {\n  gap: 11px;\n}\n\n.sd-session-title {\n  font-size: 12.8px;\n  font-weight: 600;\n  letter-spacing: -0.005em;\n}\n\n.sd-session-meta {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 3px;\n  font-size: 10px;\n}\n\n.sd-ws {\n  display: inline-flex;\n  align-items: center;\n  max-width: 150px;\n  height: 16px;\n  padding: 0 6px;\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-3);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 9.5px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-dot-sep {\n  color: var(--dsw-alias-label-caption);\n  opacity: 0.65;\n}\n\n.sd-meta-warn {\n  color: var(--dsw-alias-state-warn-primary);\n}\n\n.sd-num--cost {\n  font-size: 12.5px;\n  font-weight: 650;\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-num--time {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n}\n\n.sd-row-arrow {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--dsw-alias-label-caption);\n  opacity: 0;\n  transform: translateX(-3px);\n  transition: opacity 140ms ease, transform 140ms ease;\n}\n\n.sd-tr:hover .sd-row-arrow,\n.sd-tr:focus-visible .sd-row-arrow {\n  opacity: 1;\n  transform: translateX(0);\n}\n\n/* ---------- 明细 Hero ---------- */\n.sd-detail-hero {\n  position: relative;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: 24px;\n  align-items: end;\n  margin-bottom: 16px;\n  padding: 22px 24px 20px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-panel);\n  background:\n    linear-gradient(140deg, color-mix(in srgb, var(--dsw-alias-state-business-primary) 7%, var(--dsw-alias-bg-layer-1)) 0%, var(--dsw-alias-bg-layer-1) 55%, color-mix(in srgb, var(--dsw-alias-link) 5%, var(--dsw-alias-bg-layer-1)) 100%);\n  box-shadow: var(--dsw-shadow-lv1);\n  overflow: hidden;\n}\n\n.sd-detail-hero::after {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  height: 2px;\n  background: linear-gradient(90deg, var(--dsw-alias-state-business-primary), transparent 70%);\n}\n\n.sd-detail-hero-copy {\n  min-width: 0;\n}\n\n.sd-detail-hero-copy .sd-btn--ghost {\n  margin-left: -8px;\n  margin-bottom: 8px;\n}\n\n.sd-detail-title {\n  margin: 4px 0 0;\n  font-size: 26px;\n  line-height: 1.22;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  color: var(--dsw-alias-label-primary);\n  overflow-wrap: anywhere;\n}\n\n.sd-detail-chips {\n  margin-top: 11px;\n  gap: 6px;\n}\n\n.sd-chip-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  margin-right: 5px;\n  background: var(--dsw-alias-state-idle-primary);\n}\n\n.sd-chip-dot[data-state='running'] {\n  background: var(--dsw-alias-state-success-primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 18%, transparent);\n}\n\n.sd-chip-dot[data-state='archived'] {\n  background: var(--dsw-alias-state-warn-primary);\n}\n\n.sd-detail-hero-side {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 10px;\n  min-width: 220px;\n}\n\n.sd-score {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  padding: 9px 14px;\n  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-success-primary) 22%, var(--dsw-alias-border-l1));\n  border-radius: var(--dsw-radius-md);\n  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 7%, var(--dsw-alias-bg-layer-1));\n}\n\n.sd-score-label {\n  font-size: 9.5px;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-state-success-primary);\n}\n\n.sd-score-value {\n  margin-top: 2px;\n  font-size: 25px;\n  line-height: 1.1;\n  font-weight: 700;\n  letter-spacing: -0.025em;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-score-foot {\n  font-size: 9.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-detail-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n\n/* ---------- 明细：指标条 / 构成 ---------- */\n.sd-statstrip {\n  display: grid;\n  grid-template-columns: repeat(6, minmax(0, 1fr));\n  margin-bottom: 12px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-lg);\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: var(--dsw-shadow-lv1);\n  overflow: hidden;\n}\n\n.sd-stat {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: 13px 16px;\n  min-width: 0;\n}\n\n.sd-stat + .sd-stat {\n  border-left: 1px solid var(--dsw-alias-border-l1);\n}\n\n.sd-stat-label {\n  font-size: 10px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-stat-value {\n  font-size: 19px;\n  line-height: 1.1;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-primary);\n  white-space: nowrap;\n}\n\n.sd-compose {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-bottom: 12px;\n  padding: 12px 16px 13px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-lg);\n  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, var(--dsw-alias-bg-layer-1));\n}\n\n.sd-compose-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.sd-compose-title {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-compose-hit {\n  font-size: 10.5px;\n  color: var(--dsw-alias-state-success-primary);\n  font-variant-numeric: tabular-nums;\n}\n\n.sd-compose .sd-stack {\n  margin-top: 0;\n}\n\n/* ---------- 时间线 ---------- */\n.sd-timeline {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n  padding-top: 2px;\n}\n\n.sd-tl-item {\n  display: grid;\n  grid-template-columns: 46px minmax(0, 1fr);\n  gap: 12px;\n  align-items: stretch;\n}\n\n.sd-tl-rail {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding-top: 4px;\n}\n\n.sd-tl-node {\n  position: relative;\n  z-index: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 32px;\n  height: 24px;\n  padding: 0 7px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-secondary);\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 9.5px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  box-shadow: var(--dsw-shadow-lv1);\n}\n\n.sd-tl-line {\n  flex: 1;\n  width: 1px;\n  margin: 4px 0 0;\n  background: linear-gradient(180deg, var(--dsw-alias-border-l2), color-mix(in srgb, var(--dsw-alias-border-l1) 30%, transparent));\n}\n\n.sd-tl-item:last-child .sd-tl-line {\n  display: none;\n}\n\n.sd-tl-item > .sd-turn {\n  margin-bottom: 12px;\n}\n\n.sd-tl-item:last-child > .sd-turn {\n  margin-bottom: 0;\n}\n\n.sd-turn {\n  border-radius: var(--dsw-radius-md);\n  box-shadow: var(--dsw-shadow-lv1);\n  transition: border-color 140ms ease, box-shadow 140ms ease;\n}\n\n.sd-turn:hover {\n  border-color: var(--dsw-alias-border-l2);\n  box-shadow: var(--dsw-shadow-lv2);\n}\n\n.sd-turn-head {\n  padding: 8px 12px;\n  gap: 10px;\n  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 70%, var(--dsw-alias-bg-layer-1));\n}\n\n.sd-turn-when {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 10.5px;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-turn-when em {\n  font-style: normal;\n  color: var(--dsw-alias-label-caption);\n}\n\n.sd-turn-metrics {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 10px;\n  color: var(--dsw-alias-label-caption);\n  font-variant-numeric: tabular-nums;\n}\n\n.sd-turn-metrics span {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n\n.sd-turn-metrics span + span::before {\n  content: '·';\n  margin-right: 3px;\n  opacity: 0.6;\n}\n\n.sd-turn-cost {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 1px;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.sd-turn-cost b {\n  font-size: 11.5px;\n  font-weight: 650;\n  color: var(--dsw-alias-label-primary);\n}\n\n.sd-turn-cost span {\n  font-size: 9.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.sd-turn-body {\n  padding: 10px 12px 12px;\n}\n\n.sd-msg {\n  grid-template-columns: 46px minmax(0, 1fr);\n  gap: 12px;\n  padding: 7px 0;\n}\n\n.sd-msg--user {\n  padding: 10px 12px;\n  margin: 2px 0 4px;\n  border-radius: var(--dsw-radius-sm);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 5.5%, transparent);\n}\n\n.sd-msg--user .sd-msg-role {\n  color: var(--dsw-alias-state-business-primary);\n}\n\n.sd-msg + .sd-msg {\n  border-top: 0;\n  margin-top: 0;\n}\n\n.sd-msg--user + .sd-msg {\n  border-top: 0;\n}\n\n.sd-msg-role {\n  padding-top: 3px;\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n  color: var(--dsw-alias-label-caption);\n}\n\n.sd-msg-text {\n  font-size: 11.8px;\n  line-height: 1.72;\n}\n\n.sd-msg-text--user {\n  font-size: 12px;\n}\n\n.sd-msg-more {\n  margin-top: 5px;\n  color: var(--dsw-alias-link);\n  font-size: 10.5px;\n}\n\n.sd-turn-foot {\n  margin-top: 9px;\n  padding-top: 9px;\n}\n\n/* ---------- 明细右栏 ---------- */\n.sd-rail {\n  position: sticky;\n  top: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.sd-rail .sd-card {\n  padding: 14px 16px;\n}\n\n.sd-rail .sd-side-card,\n.sd-rail .sd-card + .sd-card {\n  margin-top: 0;\n}\n\n.sd-detail-grid {\n  grid-template-columns: minmax(0, 1.6fr) minmax(300px, 1fr);\n  gap: 14px;\n}\n\n.sd-card--timeline {\n  padding: 16px 18px 14px;\n}\n\n.sd-meta-list {\n  gap: 8px;\n}\n\n.sd-meta-row {\n  grid-template-columns: 66px minmax(0, 1fr);\n}\n\n/* ---------- 会话内视图 ---------- */\n.sd-view {\n  background:\n    radial-gradient(900px 340px at 10% -12%, color-mix(in srgb, var(--dsw-alias-state-business-primary) 7%, transparent), transparent 60%),\n    var(--dsw-alias-bg-base);\n}\n\n.sd-view .sd-bento {\n  margin-bottom: 12px;\n}\n\n.sd-bento--compact .sd-tile {\n  grid-column: span 3;\n  min-height: 126px;\n}\n\n.sd-bento--compact .sd-tile--tokens {\n  grid-column: span 3;\n}\n\n.sd-view .sd-detail-grid {\n  grid-template-columns: minmax(0, 1.55fr) minmax(260px, 1fr);\n}\n\n/* ---------- 响应式 v2 ---------- */\n@media (max-width: 1180px) {\n  .sd-hero {\n    grid-template-columns: minmax(0, 1fr);\n    align-items: start;\n  }\n  .sd-hero-side {\n    align-items: flex-start;\n    flex-direction: row;\n    flex-wrap: wrap;\n    min-width: 0;\n  }\n  .sd-tile {\n    grid-column: span 3;\n  }\n  .sd-tile--tokens {\n    grid-column: span 12;\n  }\n  .sd-thead,\n  .sd-tr {\n    grid-template-columns: minmax(0, 2.1fr) 96px 48px 76px 72px 54px 84px 18px;\n  }\n  .sd-detail-hero {\n    grid-template-columns: minmax(0, 1fr);\n    align-items: start;\n  }\n  .sd-detail-hero-side {\n    flex-direction: row;\n    align-items: flex-end;\n    flex-wrap: wrap;\n    min-width: 0;\n  }\n  .sd-detail-grid,\n  .sd-view .sd-detail-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .sd-statstrip {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .sd-stat:nth-child(4) {\n    border-left: 0;\n    border-top: 1px solid var(--dsw-alias-border-l1);\n  }\n  .sd-stat:nth-child(n + 4) {\n    border-top: 1px solid var(--dsw-alias-border-l1);\n  }\n  .sd-rail {\n    position: static;\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 12px;\n  }\n  .sd-rail .sd-card:last-child {\n    grid-column: span 2;\n  }\n}\n\n@media (max-width: 820px) {\n  .sd-hero {\n    padding: 20px 18px 18px;\n  }\n  .sd-hero .sd-title {\n    font-size: 27px;\n  }\n  .sd-tile,\n  .sd-tile--tokens,\n  .sd-bento--compact .sd-tile,\n  .sd-bento--compact .sd-tile--tokens {\n    grid-column: span 6;\n  }\n  .sd-statstrip {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .sd-stat:nth-child(n + 3) {\n    border-top: 1px solid var(--dsw-alias-border-l1);\n  }\n  .sd-stat:nth-child(odd) {\n    border-left: 0;\n  }\n  .sd-rail {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .sd-rail .sd-card:last-child {\n    grid-column: auto;\n  }\n  .sd-tl-item {\n    grid-template-columns: 38px minmax(0, 1fr);\n    gap: 8px;\n  }\n  .sd-msg {\n    grid-template-columns: 38px minmax(0, 1fr);\n  }\n  .sd-detail-title {\n    font-size: 22px;\n  }\n  .sd-tr {\n    grid-template-columns: minmax(0, 1fr) auto;\n  }\n}\n\n/* ---------- 会话内视图 Hero ---------- */\n.sd-view-hero {\n  position: relative;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: 18px;\n  align-items: end;\n  margin-bottom: 14px;\n  padding: 18px 20px 16px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-panel);\n  background:\n    linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-state-business-primary) 7%, var(--dsw-alias-bg-layer-1)) 0%, var(--dsw-alias-bg-layer-1) 55%, color-mix(in srgb, var(--dsw-alias-link) 5%, var(--dsw-alias-bg-layer-1)) 100%);\n  box-shadow: var(--dsw-shadow-lv1);\n  overflow: hidden;\n}\n\n.sd-view-hero::after {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  height: 2px;\n  background: linear-gradient(90deg, var(--dsw-alias-state-business-primary), transparent 70%);\n}\n\n.sd-view-hero-copy {\n  min-width: 0;\n}\n\n.sd-view-title {\n  margin: 2px 0 0;\n  font-size: 22px;\n  line-height: 1.24;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  color: var(--dsw-alias-label-primary);\n  overflow-wrap: anywhere;\n}\n\n.sd-view-title + .sd-sub {\n  margin-top: 6px;\n  font-size: 11.5px;\n}\n\n.sd-view-actions {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 6px;\n}\n\n@media (max-width: 820px) {\n  .sd-view-hero {\n    grid-template-columns: minmax(0, 1fr);\n    align-items: start;\n  }\n  .sd-view-actions {\n    flex-direction: row;\n    align-items: center;\n  }\n}\n\n/* ================================================================== */\n/* Signal Room — 技术编辑部 / 仪器面板                                   */\n/* ================================================================== */\n\n.sd-root,\n.sd-view {\n  --sr-paper: #f2f3f1;\n  --sr-surface: #ffffff;\n  --sr-ink: #0f1110;\n  --sr-muted: #5b635d;\n  --sr-line: #d5d9d3;\n  --sr-line-soft: #e1e4df;\n  --sr-accent: #2442f0;\n  --sr-orange: #e85d2a;\n  --sr-teal: #0e7c6b;\n  --sr-amber: #b7791f;\n  --sr-band-bg: #0f1110;\n  --sr-band-fg: #f4f5f1;\n  --sr-band-line: #2a2f2a;\n  --sr-band-muted: #8e968f;\n  background: var(--sr-paper);\n  color: var(--sr-ink);\n  font-family: var(--dsw-font-family, \"Helvetica Neue\", \"PingFang SC\", Arial, sans-serif);\n}\n\nbody[data-ds-dark-theme] .sd-root,\nbody[data-ds-dark-theme] .sd-view {\n  --sr-paper: #0b0d0c;\n  --sr-surface: #121512;\n  --sr-ink: #f2f3f1;\n  --sr-muted: #a7aea7;\n  --sr-line: #2a2f2a;\n  --sr-line-soft: #20251f;\n  --sr-accent: #6e86ff;\n  --sr-orange: #ff8a5c;\n  --sr-teal: #4fd1b6;\n  --sr-amber: #e0b15a;\n  --sr-band-bg: #171b17;\n  --sr-band-fg: #f2f3f1;\n  --sr-band-line: #2a2f2a;\n  --sr-band-muted: #8e968f;\n}\n\n.sd-root {\n  padding: calc(var(--dsh-frame-top-clearance, 0px) + 26px) 36px 48px;\n  background: var(--sr-paper);\n}\n\n.sd-view {\n  padding: 18px 22px 36px;\n  background: var(--sr-paper);\n}\n\n.sd-root .sd-shell,\n.sd-view .sd-shell {\n  width: 100%;\n  max-width: 1320px;\n}\n\n.sd-root .sd-grid > *,\n.sd-view .sd-grid > *,\n.sd-root .sd-detail-grid > *,\n.sd-view .sd-detail-grid > * {\n  min-width: 0;\n}\n\n.sd-root .sd-card,\n.sd-view .sd-card,\n.sd-root .sd-panel,\n.sd-view .sd-panel {\n  min-width: 0;\n}\n\n/* ---------- 基础控件 ---------- */\n.sd-root .sd-btn,\n.sd-view .sd-btn {\n  height: 34px;\n  padding: 0 12px;\n  border: 1px solid var(--sr-ink);\n  border-radius: 0;\n  background: var(--sr-surface);\n  color: var(--sr-ink);\n  font-family: var(--dsw-font-family, \"Helvetica Neue\", \"PingFang SC\", Arial, sans-serif);\n  font-size: 11px;\n  letter-spacing: 0.02em;\n  box-shadow: none;\n}\n\n.sd-root .sd-btn:hover,\n.sd-view .sd-btn:hover {\n  background: var(--sr-ink);\n  color: var(--sr-paper);\n}\n\n.sd-root .sd-btn--primary,\n.sd-view .sd-btn--primary {\n  background: var(--sr-ink);\n  border-color: var(--sr-ink);\n  color: var(--sr-paper);\n}\n\n.sd-root .sd-btn--primary:hover,\n.sd-view .sd-btn--primary:hover {\n  background: var(--sr-accent);\n  border-color: var(--sr-accent);\n  color: #fff;\n}\n\n.sd-root .sd-btn--ghost,\n.sd-view .sd-btn--ghost {\n  border-color: transparent;\n  background: transparent;\n  color: var(--sr-accent);\n  padding-left: 0;\n}\n\n.sd-root .sd-btn--ghost:hover,\n.sd-view .sd-btn--ghost:hover {\n  background: transparent;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-btn--sm,\n.sd-view .sd-btn--sm {\n  height: 28px;\n  padding: 0 9px;\n  font-size: 10px;\n}\n\n.sd-root .sd-seg,\n.sd-view .sd-seg {\n  display: inline-flex;\n  padding: 0;\n  border: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: var(--sr-surface);\n}\n\n.sd-root .sd-seg button,\n.sd-view .sd-seg button {\n  height: 32px;\n  padding: 0 12px;\n  border: 0;\n  border-right: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: transparent;\n  color: var(--sr-muted);\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 9px;\n  letter-spacing: 0.04em;\n}\n\n.sd-root .sd-seg button:last-child,\n.sd-view .sd-seg button:last-child {\n  border-right: 0;\n}\n\n.sd-root .sd-seg button[data-on='true'],\n.sd-view .sd-seg button[data-on='true'] {\n  background: var(--sr-ink);\n  color: var(--sr-paper);\n  box-shadow: none;\n  font-weight: 500;\n}\n\n.sd-root .sd-controls-note,\n.sd-view .sd-controls-note,\n.sd-root .sd-updated,\n.sd-view .sd-updated {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8.5px;\n  color: var(--sr-muted);\n  letter-spacing: 0.04em;\n}\n\n/* ---------- Masthead ---------- */\n.sd-root .sd-hero {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: 40px;\n  align-items: end;\n  padding: 26px 0 20px;\n  margin: 0;\n  border: 0;\n  border-bottom: 1px solid var(--sr-ink);\n  border-radius: 0;\n  background: none;\n  box-shadow: none;\n  overflow: visible;\n}\n\n.sd-root .sd-hero::before,\n.sd-root .sd-hero::after {\n  display: none;\n}\n\n.sd-hero-main {\n  min-width: 0;\n}\n\n.sd-root .sd-eyebrow,\n.sd-view .sd-eyebrow {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  margin: 0;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8.5px;\n  font-weight: 500;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-pulse,\n.sd-view .sd-pulse {\n  width: 6px;\n  height: 6px;\n  flex: none;\n  border-radius: 0;\n  background: var(--sr-teal);\n  box-shadow: none;\n  animation: none;\n}\n\n.sd-eyebrow-sep {\n  color: var(--sr-line);\n  letter-spacing: 0;\n}\n\n.sd-root .sd-title,\n.sd-view .sd-title {\n  margin: 14px 0 0;\n  font-family: var(--dsw-font-family, \"Helvetica Neue\", \"PingFang SC\", Arial, sans-serif);\n  font-size: 48px;\n  line-height: 0.98;\n  font-weight: 700;\n  letter-spacing: -0.045em;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-sub,\n.sd-view .sd-sub {\n  max-width: 600px;\n  margin: 12px 0 0;\n  font-size: 13px;\n  line-height: 1.7;\n  color: var(--sr-muted);\n}\n\n.sd-hero-side {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 14px;\n  min-width: 0;\n}\n\n.sd-hero-meta {\n  display: grid;\n  grid-template-columns: repeat(3, auto);\n  gap: 30px;\n  border-top: 1px solid var(--sr-line);\n  padding-top: 12px;\n  text-align: right;\n}\n\n.sd-hero-meta-cell {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 3px;\n  min-width: 0;\n}\n\n.sd-hero-meta-label {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  letter-spacing: 0.12em;\n  color: var(--sr-muted);\n}\n\n.sd-hero-meta-value {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 24px;\n  line-height: 1.1;\n  font-weight: 600;\n  letter-spacing: -0.05em;\n  color: var(--sr-ink);\n}\n\n.sd-hero-meta-sub {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  letter-spacing: 0.04em;\n  color: var(--sr-muted);\n}\n\n.sd-hero-meta-sub--alert {\n  color: var(--sr-orange);\n}\n\n.sd-hero-controls {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n\n/* ---------- 今日带 ---------- */\n.sd-root .sd-today {\n  display: grid;\n  grid-template-columns: 1.05fr repeat(4, 1fr);\n  margin: 18px 0 0;\n  border: 0;\n  border-radius: 0;\n  background: var(--sr-band-bg);\n  color: var(--sr-band-fg);\n  box-shadow: none;\n  overflow: hidden;\n}\n\n.sd-today-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 13px 16px;\n  min-width: 0;\n  border-right: 1px solid var(--sr-band-line);\n}\n\n.sd-today-cell:last-child {\n  border-right: 0;\n}\n\n.sd-today-kicker,\n.sd-today-label,\n.sd-today-sub {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  letter-spacing: 0.12em;\n  color: var(--sr-band-muted);\n}\n\n.sd-today-lead {\n  gap: 5px;\n}\n\n.sd-today-date {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 18px;\n  line-height: 1.1;\n  font-weight: 500;\n  letter-spacing: -0.02em;\n}\n\n.sd-today-live {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 7.5px;\n  letter-spacing: 0.08em;\n  color: var(--sr-orange);\n}\n\n.sd-today-live i {\n  width: 5px;\n  height: 5px;\n  background: var(--sr-orange);\n}\n\n.sd-today-value {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 24px;\n  line-height: 1.1;\n  font-weight: 600;\n  letter-spacing: -0.05em;\n  color: var(--sr-band-fg);\n}\n\n/* ---------- 数据读表 ---------- */\n.sd-root .sd-readout,\n.sd-view .sd-readout {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  border: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: var(--sr-surface);\n  box-shadow: none;\n  margin: 0;\n}\n\n.sd-readout--compact {\n  grid-template-columns: repeat(4, 1fr);\n}\n\n.sd-readout-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n  padding: 13px 16px;\n  border-right: 1px solid var(--sr-line-soft);\n}\n\n.sd-readout-cell:last-child {\n  border-right: 0;\n}\n\n.sd-readout-label {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  letter-spacing: 0.13em;\n  color: var(--sr-muted);\n}\n\n.sd-readout-value {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 28px;\n  line-height: 1.05;\n  font-weight: 600;\n  letter-spacing: -0.05em;\n  color: var(--sr-ink);\n  white-space: nowrap;\n}\n\n.sd-readout-sub {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  letter-spacing: 0.03em;\n  color: var(--sr-muted);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-readout-sub--alert {\n  color: var(--sr-orange);\n}\n\n/* ---------- 章节头 ---------- */\n.sd-root .sd-section-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 16px;\n  margin: 26px 0 10px;\n  padding-bottom: 7px;\n  border-bottom: 1px solid var(--sr-ink);\n}\n\n.sd-root .sd-section-head span {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8.5px;\n  letter-spacing: 0.16em;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-section-head span:first-child {\n  color: var(--sr-ink);\n}\n\n/* ---------- 面板 / 卡片 ---------- */\n.sd-root .sd-card,\n.sd-view .sd-card {\n  padding: 0;\n  border: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: var(--sr-surface);\n  box-shadow: none;\n  overflow: hidden;\n}\n\n.sd-root .sd-card-head,\n.sd-view .sd-card-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 0;\n  padding: 11px 16px;\n  border-bottom: 1px solid var(--sr-line-soft);\n}\n\n.sd-root .sd-card-title,\n.sd-view .sd-card-title {\n  margin: 0;\n  font-family: var(--dsw-font-family, \"Helvetica Neue\", \"PingFang SC\", Arial, sans-serif);\n  font-size: 13px;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-card-note,\n.sd-view .sd-card-note {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8.5px;\n  letter-spacing: 0.06em;\n  color: var(--sr-muted);\n  white-space: nowrap;\n}\n\n.sd-root .sd-grid,\n.sd-view .sd-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 340px;\n  gap: 16px;\n  margin: 0 0 16px;\n}\n\n.sd-root .sd-card--chart .sd-chart,\n.sd-view .sd-card--chart .sd-chart {\n  padding: 8px 12px 4px;\n}\n\n.sd-root .sd-card--chart .sd-bars,\n.sd-view .sd-card--chart .sd-bars {\n  padding: 10px 16px 12px;\n}\n\n.sd-root .sd-card--chart .sd-modelmix,\n.sd-view .sd-card--chart .sd-modelmix {\n  padding: 12px 16px 13px;\n}\n\n.sd-root .sd-chart-empty {\n  padding: 30px 16px;\n  text-align: center;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 9px;\n  letter-spacing: 0.08em;\n  color: var(--sr-muted);\n}\n\n/* ---------- 模型构成 ---------- */\n.sd-modelmix {\n  display: flex;\n  flex-direction: column;\n}\n\n.sd-modelmix-bar {\n  display: flex;\n  height: 10px;\n  background: var(--sr-line-soft);\n  overflow: hidden;\n}\n\n.sd-modelmix-bar span {\n  display: block;\n  height: 100%;\n}\n\n.sd-modelmix-bar span + span {\n  box-shadow: -2px 0 0 0 var(--sr-surface);\n}\n\n.sd-modelmix-scale {\n  display: flex;\n  justify-content: space-between;\n  margin-top: 5px;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 7.5px;\n  color: var(--sr-muted);\n}\n\n.sd-modelmix-legend {\n  margin-top: 10px;\n}\n\n.sd-modelmix-row {\n  display: grid;\n  grid-template-columns: 8px minmax(0, 1fr) 42px 58px;\n  gap: 8px;\n  align-items: center;\n  padding: 4px 0;\n  border-bottom: 1px solid var(--sr-line-soft);\n}\n\n.sd-modelmix-row:last-child {\n  border-bottom: 0;\n}\n\n.sd-modelmix-dot {\n  width: 7px;\n  height: 7px;\n}\n\n.sd-modelmix-name {\n  min-width: 0;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 9px;\n  color: var(--sr-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-modelmix-share,\n.sd-modelmix-tokens {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 9px;\n  color: var(--sr-muted);\n  text-align: right;\n  white-space: nowrap;\n}\n\n.sd-modelmix-share {\n  color: var(--sr-ink);\n}\n\n.sd-modelmix-foot {\n  display: flex;\n  justify-content: space-between;\n  margin-top: 10px;\n  padding-top: 8px;\n  border-top: 1px solid var(--sr-ink);\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  letter-spacing: 0.06em;\n  color: var(--sr-muted);\n}\n\n/* ---------- 工具排行 ---------- */\n.sd-root .sd-bars,\n.sd-view .sd-bars {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.sd-root .sd-bar-row,\n.sd-view .sd-bar-row {\n  display: grid;\n  grid-template-columns: 18px minmax(0, 1fr) 92px 52px;\n  gap: 8px;\n  align-items: center;\n}\n\n.sd-bar-rank {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  color: var(--sr-muted);\n}\n\n.sd-bar-name {\n  min-width: 0;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 9.5px;\n  color: var(--sr-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-bar-track {\n  height: 3px;\n  background: var(--sr-line-soft);\n  overflow: hidden;\n}\n\n.sd-bar-fill {\n  display: block;\n  height: 3px;\n  background: var(--sr-accent);\n  opacity: 1;\n}\n\n.sd-bar-value {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 9px;\n  color: var(--sr-muted);\n  text-align: right;\n  white-space: nowrap;\n}\n\n.sd-bar-value b {\n  color: var(--sr-ink);\n  font-weight: 500;\n}\n\n.sd-bar-value em {\n  margin-left: 4px;\n  font-style: normal;\n  font-size: 8px;\n  color: var(--sr-orange);\n}\n\n/* ---------- 会话表 ---------- */\n.sd-root .sd-toolbar {\n  padding: 10px 16px 6px;\n  margin: 0;\n  gap: 10px;\n}\n\n.sd-root .sd-search {\n  max-width: 340px;\n  flex: 1 1 220px;\n}\n\n.sd-root .sd-search svg {\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-search input {\n  height: 32px;\n  border: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: var(--sr-surface);\n  color: var(--sr-ink);\n  font-family: var(--dsw-font-family, \"Helvetica Neue\", \"PingFang SC\", Arial, sans-serif);\n  font-size: 11.5px;\n  box-shadow: none;\n}\n\n.sd-root .sd-search input::placeholder {\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-search input:focus {\n  border-color: var(--sr-accent);\n  box-shadow: none;\n}\n\n.sd-root .sd-table,\n.sd-view .sd-table {\n  border: 0;\n  border-radius: 0;\n  background: var(--sr-surface);\n  max-width: 100%;\n  overflow-x: auto;\n}\n\n.sd-root .sd-thead,\n.sd-root .sd-tr {\n  display: grid;\n  grid-template-columns: minmax(0, 2.2fr) 110px 54px 82px 76px 56px 86px 22px;\n  gap: 10px;\n  align-items: center;\n  padding: 0 14px;\n}\n\n.sd-root .sd-thead {\n  height: 32px;\n  border-bottom: 1px solid var(--sr-ink);\n  background: var(--sr-surface);\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  font-weight: 500;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-th {\n  font: inherit;\n  letter-spacing: inherit;\n  text-transform: inherit;\n  color: inherit;\n}\n\n.sd-root .sd-th:hover,\n.sd-root .sd-th[data-on='true'] {\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-tr {\n  min-height: 46px;\n  padding-top: 8px;\n  padding-bottom: 8px;\n  border-bottom: 1px solid var(--sr-line-soft);\n  background: transparent;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-tr:last-child {\n  border-bottom: 0;\n}\n\n.sd-root .sd-tr::before {\n  display: none;\n}\n\n.sd-root .sd-tr:hover {\n  background: color-mix(in srgb, var(--sr-accent) 4%, var(--sr-surface));\n}\n\n.sd-root .sd-session {\n  gap: 10px;\n}\n\n.sd-root .sd-status {\n  width: 6px;\n  height: 6px;\n  border-radius: 0;\n  background: var(--sr-line);\n}\n\n.sd-root .sd-status[data-state='running'] {\n  background: var(--sr-orange);\n  box-shadow: none;\n  animation: none;\n}\n\n.sd-root .sd-status[data-state='archived'] {\n  background: var(--sr-amber);\n  opacity: 0.8;\n}\n\n.sd-root .sd-session-title {\n  display: block;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--sr-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-root .sd-session-meta {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 2px;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-ws {\n  height: auto;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  color: var(--sr-muted);\n  font-size: 8px;\n  max-width: 150px;\n}\n\n.sd-root .sd-dot-sep {\n  color: var(--sr-line);\n}\n\n.sd-root .sd-meta-warn {\n  color: var(--sr-orange);\n}\n\n.sd-root .sd-chip,\n.sd-view .sd-chip {\n  height: 20px;\n  padding: 0 6px;\n  border: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: transparent;\n  color: var(--sr-ink);\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  font-weight: 400;\n  letter-spacing: 0.02em;\n}\n\n.sd-root .sd-chip--model,\n.sd-view .sd-chip--model {\n  border-color: var(--sr-line);\n  background: transparent;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-chip--warn,\n.sd-view .sd-chip--warn {\n  border-color: color-mix(in srgb, var(--sr-orange) 55%, var(--sr-line));\n  color: var(--sr-orange);\n}\n\n.sd-root .sd-chip--error,\n.sd-view .sd-chip--error {\n  border-color: color-mix(in srgb, var(--sr-orange) 55%, var(--sr-line));\n  color: var(--sr-orange);\n}\n\n.sd-root .sd-chip-dot {\n  width: 5px;\n  height: 5px;\n  border-radius: 0;\n  margin-right: 4px;\n  background: var(--sr-line);\n}\n\n.sd-root .sd-chip-dot[data-state='running'] {\n  background: var(--sr-orange);\n  box-shadow: none;\n}\n\n.sd-root .sd-num {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 9.5px;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-num--cost {\n  font-size: 10px;\n  font-weight: 500;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-num--time {\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-row-arrow {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--sr-muted);\n  opacity: 0;\n  transform: translateX(-2px);\n  transition: opacity 120ms ease, transform 120ms ease;\n}\n\n.sd-root .sd-tr:hover .sd-row-arrow,\n.sd-root .sd-tr:focus-visible .sd-row-arrow {\n  opacity: 1;\n  transform: translateX(0);\n  color: var(--sr-accent);\n}\n\n.sd-root .sd-table-foot {\n  padding: 9px 16px;\n  border-top: 1px solid var(--sr-line-soft);\n  background: var(--sr-surface);\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8.5px;\n  color: var(--sr-muted);\n}\n\n/* ---------- 会话明细 ---------- */\n.sd-root .sd-detail-hero {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: 36px;\n  align-items: end;\n  margin: 0;\n  padding: 24px 0 18px;\n  border: 0;\n  border-bottom: 1px solid var(--sr-ink);\n  border-radius: 0;\n  background: none;\n  box-shadow: none;\n  overflow: visible;\n}\n\n.sd-root .sd-detail-hero::after {\n  display: none;\n}\n\n.sd-root .sd-detail-title {\n  margin: 10px 0 0;\n  font-size: 40px;\n  line-height: 1.04;\n  font-weight: 700;\n  letter-spacing: -0.04em;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-detail-chips {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin-top: 11px;\n}\n\n.sd-root .sd-detail-hero-side {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 10px;\n  min-width: 220px;\n}\n\n.sd-root .sd-score {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  padding: 10px 14px;\n  border: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: transparent;\n}\n\n.sd-root .sd-score-label {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  letter-spacing: 0.13em;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-score-value {\n  margin-top: 4px;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 30px;\n  line-height: 1.05;\n  font-weight: 600;\n  letter-spacing: -0.05em;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-score-foot {\n  margin-top: 4px;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-detail-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n\n.sd-root .sd-statstrip {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  border: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: var(--sr-surface);\n  box-shadow: none;\n  overflow: hidden;\n}\n\n.sd-root .sd-stat {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: 11px 14px;\n  min-width: 0;\n  border: 0;\n  border-right: 1px solid var(--sr-line-soft);\n}\n\n.sd-root .sd-stat:last-child {\n  border-right: 0;\n}\n\n.sd-root .sd-stat-label {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  letter-spacing: 0.1em;\n  color: var(--sr-muted);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sd-root .sd-stat-value {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 21px;\n  line-height: 1.1;\n  font-weight: 600;\n  letter-spacing: -0.05em;\n  color: var(--sr-ink);\n  white-space: nowrap;\n}\n\n.sd-root .sd-compose {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin: 0 0 12px;\n  padding: 11px 16px 12px;\n  border: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: var(--sr-surface);\n  box-shadow: none;\n}\n\n.sd-root .sd-compose-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.sd-root .sd-compose-title {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  font-weight: 500;\n  letter-spacing: 0.13em;\n  text-transform: uppercase;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-compose-hit {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8.5px;\n  color: var(--sr-teal);\n}\n\n.sd-root .sd-stack {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.sd-root .sd-stack-bar {\n  display: flex;\n  width: 100%;\n  height: 8px;\n  border-radius: 0;\n  overflow: hidden;\n  background: var(--sr-line-soft);\n  box-shadow: none;\n}\n\n.sd-root .sd-stack-seg {\n  display: block;\n  height: 100%;\n  min-width: 2px;\n}\n\n.sd-root .sd-stack-seg + .sd-stack-seg {\n  box-shadow: -2px 0 0 0 var(--sr-surface);\n}\n\n.sd-root .sd-stack-legend {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 4px 12px;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-stack-item {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  white-space: nowrap;\n}\n\n.sd-root .sd-stack-item i {\n  width: 6px;\n  height: 6px;\n  flex: none;\n}\n\n.sd-root .sd-stack-item b {\n  color: var(--sr-ink);\n  font-weight: 500;\n}\n\n.sd-root .sd-detail-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 340px;\n  gap: 16px;\n  align-items: start;\n}\n\n.sd-root .sd-rail {\n  position: sticky;\n  top: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.sd-root .sd-rail .sd-card {\n  padding: 0;\n}\n\n.sd-root .sd-card--timeline {\n  padding: 0;\n}\n\n.sd-root .sd-card--timeline .sd-timeline {\n  padding: 14px 16px 16px;\n}\n\n.sd-root .sd-timeline {\n  border-left: 1px solid var(--sr-ink);\n  margin-left: 2px;\n  padding-left: 22px;\n}\n\n.sd-root .sd-tl-item {\n  display: grid;\n  grid-template-columns: 34px minmax(0, 1fr);\n  gap: 10px;\n  align-items: stretch;\n}\n\n.sd-root .sd-tl-rail {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding-top: 4px;\n}\n\n.sd-root .sd-tl-node {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 28px;\n  height: 22px;\n  padding: 0 6px;\n  border: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: var(--sr-surface);\n  color: var(--sr-muted);\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  box-shadow: none;\n}\n\n.sd-root .sd-tl-line {\n  flex: 1;\n  width: 1px;\n  margin: 4px 0 0;\n  background: var(--sr-line-soft);\n}\n\n.sd-root .sd-tl-item:last-child .sd-tl-line {\n  display: none;\n}\n\n.sd-root .sd-turn {\n  margin-bottom: 12px;\n  border: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: var(--sr-surface);\n  box-shadow: none;\n  transition: none;\n}\n\n.sd-root .sd-tl-item:last-child .sd-turn {\n  margin-bottom: 0;\n}\n\n.sd-root .sd-turn:hover {\n  border-color: var(--sr-line);\n  box-shadow: none;\n}\n\n.sd-root .sd-turn-head {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  flex-wrap: wrap;\n  padding: 7px 12px;\n  border-bottom: 1px solid var(--sr-line-soft);\n  background: var(--sr-surface);\n}\n\n.sd-root .sd-turn-when {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8.5px;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-turn-when em {\n  font-style: normal;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-turn-metrics {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-turn-metrics span + span::before {\n  content: '·';\n  margin-right: 3px;\n  opacity: 0.5;\n}\n\n.sd-root .sd-turn-cost {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 1px;\n  white-space: nowrap;\n}\n\n.sd-root .sd-turn-cost b {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-turn-cost span {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-turn-body {\n  padding: 9px 12px 11px;\n}\n\n.sd-root .sd-msg {\n  display: grid;\n  grid-template-columns: 42px minmax(0, 1fr);\n  gap: 10px;\n  padding: 6px 0;\n}\n\n.sd-root .sd-msg--user {\n  padding: 8px 10px;\n  margin: 2px 0 4px;\n  border-radius: 0;\n  background: color-mix(in srgb, var(--sr-accent) 4%, var(--sr-surface));\n}\n\n.sd-root .sd-msg + .sd-msg {\n  border-top: 0;\n  margin-top: 0;\n}\n\n.sd-root .sd-msg-role {\n  padding-top: 2px;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 7.5px;\n  font-weight: 500;\n  letter-spacing: 0.12em;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-msg--user .sd-msg-role {\n  color: var(--sr-accent);\n}\n\n.sd-root .sd-msg-text {\n  font-size: 11.5px;\n  line-height: 1.7;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-msg-text--user {\n  font-size: 11.5px;\n}\n\n.sd-root .sd-msg-empty {\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8.5px;\n  color: var(--sr-muted);\n  font-style: normal;\n}\n\n.sd-root .sd-msg-more {\n  margin-top: 4px;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--sr-accent);\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8.5px;\n  cursor: pointer;\n}\n\n.sd-root .sd-turn-foot {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-wrap: wrap;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px solid var(--sr-line-soft);\n}\n\n.sd-root .sd-meta-list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 10px 16px 12px;\n}\n\n.sd-root .sd-meta-row {\n  display: grid;\n  grid-template-columns: 66px minmax(0, 1fr);\n  gap: 8px;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  line-height: 1.55;\n}\n\n.sd-root .sd-meta-key {\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-meta-val {\n  color: var(--sr-ink);\n  overflow-wrap: anywhere;\n}\n\n.sd-root .sd-view-note {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 12px 0;\n  padding: 8px 12px;\n  border: 1px solid var(--sr-line);\n  border-radius: 0;\n  background: var(--sr-surface);\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8px;\n  color: var(--sr-muted);\n}\n\n/* ---------- 会话内视图 ---------- */\n.sd-root .sd-view-hero,\n.sd-view .sd-view-hero {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: 20px;\n  align-items: end;\n  margin: 0 0 14px;\n  padding: 0 0 14px;\n  border: 0;\n  border-bottom: 1px solid var(--sr-ink);\n  border-radius: 0;\n  background: none;\n  box-shadow: none;\n  overflow: visible;\n}\n\n.sd-root .sd-view-hero::after {\n  display: none;\n}\n\n.sd-root .sd-view-title,\n.sd-view .sd-view-title {\n  margin: 8px 0 0;\n  font-size: 26px;\n  line-height: 1.1;\n  font-weight: 700;\n  letter-spacing: -0.03em;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-view-actions,\n.sd-view .sd-view-actions {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 6px;\n}\n\n.sd-view .sd-readout {\n  margin-bottom: 0;\n}\n\n.sd-view .sd-detail-grid {\n  grid-template-columns: minmax(0, 1fr) 300px;\n  gap: 14px;\n}\n\n/* ---------- 加载 / 空 / 错误 ---------- */\n.sd-root .sd-empty,\n.sd-root .sd-error,\n.sd-view .sd-empty,\n.sd-view .sd-error {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 46px 20px;\n  border: 1px dashed var(--sr-line);\n  border-radius: 0;\n  background: var(--sr-surface);\n}\n\n.sd-root .sd-empty-icon,\n.sd-root .sd-error-icon,\n.sd-view .sd-empty-icon,\n.sd-view .sd-error-icon {\n  width: 28px;\n  height: 28px;\n  border-radius: 0;\n  background: var(--sr-paper);\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-empty-title,\n.sd-root .sd-error-title,\n.sd-view .sd-empty-title,\n.sd-view .sd-error-title {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--sr-ink);\n}\n\n.sd-root .sd-empty-text,\n.sd-root .sd-error-text,\n.sd-view .sd-empty-text,\n.sd-view .sd-error-text {\n  max-width: 480px;\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\n  font-size: 8.5px;\n  line-height: 1.65;\n  color: var(--sr-muted);\n}\n\n.sd-root .sd-error-icon,\n.sd-view .sd-error-icon {\n  background: color-mix(in srgb, var(--sr-orange) 12%, var(--sr-surface));\n  color: var(--sr-orange);\n}\n\n.sd-root .sd-loading,\n.sd-view .sd-loading {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding-top: 20px;\n}\n\n.sd-root .sd-skel,\n.sd-view .sd-skel {\n  border-radius: 0;\n  background: var(--sr-line-soft);\n  animation: none;\n}\n\n.sd-root .sd-loading .sd-empty-text {\n  text-align: center;\n  padding: 10px 0;\n}\n\n/* ---------- 响应式 ---------- */\n@media (max-width: 1100px) {\n  .sd-root .sd-hero {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 22px;\n    align-items: start;\n  }\n  .sd-hero-side {\n    align-items: flex-start;\n  }\n  .sd-hero-meta {\n    text-align: left;\n  }\n  .sd-hero-meta-cell {\n    align-items: flex-start;\n  }\n  .sd-hero-controls {\n    justify-content: flex-start;\n  }\n  .sd-root .sd-today {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .sd-root .sd-today-cell:nth-child(2n) {\n    border-right: 0;\n  }\n  .sd-root .sd-readout {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .sd-root .sd-readout--compact {\n    grid-template-columns: repeat(4, 1fr);\n  }\n  .sd-root .sd-readout-cell:nth-child(2n) {\n    border-right: 0;\n  }\n  .sd-root .sd-readout--compact .sd-readout-cell:nth-child(2n) {\n    border-right: 1px solid var(--sr-line-soft);\n  }\n  .sd-root .sd-readout--compact .sd-readout-cell:last-child {\n    border-right: 0;\n  }\n  .sd-root .sd-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .sd-root .sd-detail-hero {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 18px;\n    align-items: start;\n  }\n  .sd-root .sd-detail-hero-side {\n    align-items: flex-start;\n  }\n  .sd-root .sd-statstrip {\n    grid-template-columns: repeat(3, 1fr);\n  }\n  .sd-root .sd-stat:nth-child(3n) {\n    border-right: 0;\n  }\n  .sd-root .sd-stat:nth-child(n + 4) {\n    border-top: 1px solid var(--sr-line-soft);\n  }\n  .sd-root .sd-detail-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .sd-root .sd-rail {\n    position: static;\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 12px;\n  }\n  .sd-root .sd-rail .sd-card:last-child {\n    grid-column: span 2;\n  }\n  .sd-root .sd-view-hero,\n  .sd-view .sd-view-hero {\n    grid-template-columns: minmax(0, 1fr);\n    align-items: start;\n  }\n  .sd-root .sd-view-actions,\n  .sd-view .sd-view-actions {\n    flex-direction: row;\n    align-items: center;\n  }\n}\n\n@media (max-width: 820px) {\n  .sd-root {\n    padding: calc(var(--dsh-frame-top-clearance, 0px) + 18px) 16px 40px;\n  }\n  .sd-view {\n    padding: 14px 14px 32px;\n  }\n  .sd-root .sd-title,\n  .sd-view .sd-title {\n    font-size: 34px;\n  }\n  .sd-root .sd-hero-meta {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 14px;\n    width: 100%;\n  }\n  .sd-root .sd-today {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .sd-root .sd-readout,\n  .sd-view .sd-readout {\n    grid-template-columns: 1fr 1fr;\n  }\n  .sd-root .sd-readout--compact {\n    grid-template-columns: 1fr 1fr;\n  }\n  .sd-root .sd-readout-cell:nth-child(2n) {\n    border-right: 0;\n  }\n  .sd-root .sd-thead,\n  .sd-root .sd-tr {\n    min-width: 760px;\n    grid-template-columns: minmax(0, 2.2fr) 110px 54px 82px 76px 56px 86px 22px;\n  }\n  .sd-root .sd-thead {\n    display: grid;\n  }\n  .sd-root .sd-tr {\n    grid-template-columns: minmax(0, 2.2fr) 110px 54px 82px 76px 56px 86px 22px;\n  }\n  .sd-root .sd-tr > .sd-chip {\n    display: inline-flex;\n  }\n  .sd-root .sd-statstrip {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .sd-root .sd-stat:nth-child(2n) {\n    border-right: 0;\n  }\n  .sd-root .sd-stat:nth-child(n + 3) {\n    border-top: 1px solid var(--sr-line-soft);\n  }\n  .sd-root .sd-rail {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .sd-root .sd-rail .sd-card:last-child {\n    grid-column: auto;\n  }\n  .sd-root .sd-detail-title {\n    font-size: 32px;\n  }\n  .sd-root .sd-tl-item {\n    grid-template-columns: 28px minmax(0, 1fr);\n    gap: 8px;\n  }\n  .sd-root .sd-msg {\n    grid-template-columns: 36px minmax(0, 1fr);\n  }\n  .sd-root .sd-today-cell {\n    padding: 11px 12px;\n  }\n  .sd-root .sd-today-value {\n    font-size: 20px;\n  }\n  .sd-root .sd-readout-value {\n    font-size: 24px;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .sd-pulse,\n  .sd-skel {\n    animation: none;\n  }\n}\n";

    /*
     * dsh-session-dashboard · 浏览器半边运行时
     *
     * 由 build.mjs 拼进 lib/client.js：运行时可访问 React、CSS 与 API_BASE。
     * 职责：
     *   1. 侧栏入口「会话仪表盘」+ 主面板（全部会话总览、会话明细）
     *   2. 会话内 `conversation.view` 的「仪表盘」标签（当前会话专用）
     *   3. 只读 GET /session-dashboard-api/*，不写 DOM、不碰宿主存储
     */

    const PANEL_ID = 'session-dashboard';
    const VIEW_ID = 'session-dashboard-view';
    const STYLE_ID = 'dsh-session-dashboard-style';
    const API_BASE = '/session-dashboard-api';
    const LOCALE_NS = 'session-dashboard';

    /* ------------------------------------------------------------------ */
    /* 文案                                                               */
    /* ------------------------------------------------------------------ */

    const DICT = {
      zh: {
        panelLabel: '会话仪表盘',
        viewLabel: '仪表盘',
        eyebrow: 'LOCAL ANALYTICS',
        title: '会话仪表盘',
        subtitle: '对 DSH 上任意会话与对话的本地只读视图：总量、时间线、逐轮对话、模型与工具构成。',
        viewTitle: '本会话仪表盘',
        viewSubtitle: '当前对话的实时指标；数据来自本机会话日志与投影缓存。',
        rangeLabel: '每日范围',
        today: '今日',
        heroSessions: '{n} 个会话',
        heroWorkspaces: '{n} 个工作区',
        heroActive: '24h 活跃 {n}',
        avgCost: '≈ {v} / 会话',
        tokenComposition: 'Token 构成',
        cacheHit: '缓存命中',
        peakDay: '峰值 {v} / 日',
        peak: '单日峰值',
        totalTurns: '累计轮次',
        errorsLabel: '失败',
        modelsCountLabel: '模型数',
        avgLabel: '均值',
        activityTotal: '合计 {v} 轮',
        modelsCount: '{n} 个模型',
        toolsTotal: '合计 {v} 次',
        errorsCount: '{n} 错误',
        openHint: '查看逐轮明细',
        sessionReport: 'SESSION REPORT',
        rangeAll: '全部',
        range7: '近 7 天',
        range30: '近 30 天',
        refresh: '刷新',
        refreshing: '刷新中',
        updated: '更新于 {time}',
        loadingTitle: '正在汇总本机会话…',
        loadingText: '首次打开需要解析会话日志，通常几秒内完成。',
        loadErrorTitle: '加载失败',
        retry: '重试',
        kpiSessions: '会话',
        kpiSessionsFoot: '近 24 小时 {n} 个活跃',
        kpiTurns: '对话轮次',
        kpiTurnsFoot: '{n} 个步骤',
        kpiTokens: 'Token 总量',
        kpiTokensFoot: '缓存命中 {p}% · 输出 {c}',
        kpiTokensTitle: '未命中 {a} · 缓存命中 {b} · 输出 {c}',
        toolErrorsShort: '· {n} 错误',
        kpiCost: '估算成本',
        kpiCostFoot: '按官方价目表·峰谷计价',
        kpiTools: '工具调用',
        kpiToolsFoot: '{n} 次失败',
        chartActivity: '对话活动',
        chartActivityNote: '近 {n} 天 · 轮次',
        chartTokens: 'Token 消耗',
        chartTokensNote: '缓存命中占比 {p}%',
        chartModels: '模型构成',
        chartModelsNote: '按 Token',
        chartTools: '工具使用 Top',
        chartToolsNote: '按调用次数',
        sessionsTitle: '全部会话',
        sessionsNote: '{n} 个会话 · 点击查看逐轮明细',
        searchPlaceholder: '搜索标题、工作区、模型…',
        colSession: '会话',
        colModel: '模型',
        colTurns: '轮次',
        colTokens: 'Token',
        colCost: '成本',
        colTools: '工具',
        colActive: '最近活跃',
        sortHint: '点击表头排序',
        tableEmpty: '没有匹配的会话',
        tableEmptyHint: '换个关键词，或把范围切到「全部」。',
        showing: '显示 {a} / {b} 个会话',
        loadMore: '加载更多',
        back: '返回总览',
        openInSession: '在会话中打开',
        detailTurns: '轮次',
        detailSteps: '步骤',
        detailTokens: 'Token',
        detailCost: '成本',
        detailTools: '工具调用',
        detailDuration: '模型+工具耗时',
        detailTimeline: '逐轮对话',
        detailTimelineNote: '共 {n} 轮 · 点击「展开」看全文',
        detailMeta: '会话信息',
        detailModelNote: '按 Token',
        metaWorkspace: '工作区',
        metaPath: '路径',
        metaPreset: 'Agent 预设',
        metaCreated: '创建时间',
        metaLastActive: '最近活跃',
        metaSource: '数据来源',
        metaLogFile: '日志文件',
        sourceLog: '会话日志 + 投影缓存',
        sourceProjection: '仅投影缓存（无日志）',
        outlineNote: '该会话没有可解析的日志，以下轮次来自投影缓存的摘要（无逐轮 token/耗时）。',
        logNote: '逐轮 token、工具与耗时来自会话日志；总量以投影缓存为准。',
        autoTurn: '（自动轮次：goal / 定时续跑，无用户输入）',
        noPrompt: '（无用户输入）',
        noResponse: '（本轮无文本回复）',
        roleUser: '用户',
        roleAssistant: '助手',
        roleSystem: '系统',
        expand: '展开',
        collapse: '收起',
        statusRunning: '进行中',
        statusIdle: '空闲',
        statusArchived: '已归档',
        tokensIn: '未命中输入',
        tokensCache: '缓存命中',
        tokensOut: '输出',
        tokensWrite: '缓存写入',
        unknownModel: '未知模型',
        noTurns: '还没有对话轮次',
        noTurnsHint: '开始对话后，这里会出现逐轮时间线。',
        viewEmpty: '没有可展示的会话',
        viewEmptyHint: '请从左侧会话列表打开一个会话。',
        turnsShown: '已显示 {a} / {b} 轮',
        toolErrors: '{n} 错误',
        costEstimate: '估算',
        chartEmpty: '暂无数据',
        total: '合计',
        perSession: '平均 {v} / 会话',
        justNow: '刚刚',
        engineStale: '宿主引擎暂未返回逐轮数据（可能仍在运行安装时的旧模块）。重启一次 DSH Desktop 并刷新页面后，成本与时间线会恢复完整。',
      },
      en: {
        panelLabel: 'Session dashboard',
        viewLabel: 'Dashboard',
        eyebrow: 'LOCAL ANALYTICS',
        title: 'Session dashboard',
        subtitle: 'A local, read-only view of every DSH session and conversation: totals, timeline, per-turn detail, models and tools.',
        viewTitle: 'This conversation',
        viewSubtitle: 'Live metrics for the current conversation, derived from local session logs and projections.',
        rangeLabel: 'Daily range',
        today: 'Today',
        heroSessions: '{n} sessions',
        heroWorkspaces: '{n} workspaces',
        heroActive: '{n} active in 24h',
        avgCost: '≈ {v} / session',
        tokenComposition: 'Token mix',
        cacheHit: 'cache hit',
        peakDay: 'peak {v} / day',
        peak: 'Peak day',
        totalTurns: 'Total turns',
        errorsLabel: 'Errors',
        modelsCountLabel: 'Models',
        avgLabel: 'avg',
        activityTotal: '{v} turns total',
        modelsCount: '{n} models',
        toolsTotal: '{v} calls total',
        errorsCount: '{n} errors',
        openHint: 'Open turn detail',
        sessionReport: 'SESSION REPORT',
        rangeAll: 'All',
        range7: '7 days',
        range30: '30 days',
        refresh: 'Refresh',
        refreshing: 'Refreshing',
        updated: 'Updated {time}',
        loadingTitle: 'Aggregating local sessions…',
        loadingText: 'The first open parses session logs; this usually takes a few seconds.',
        loadErrorTitle: 'Failed to load',
        retry: 'Retry',
        kpiSessions: 'Sessions',
        kpiSessionsFoot: '{n} active in 24h',
        kpiTurns: 'Turns',
        kpiTurnsFoot: '{n} steps',
        kpiTokens: 'Tokens',
        kpiTokensFoot: 'cached {p}% · out {c}',
        kpiTokensTitle: 'uncached {a} · cache {b} · out {c}',
        toolErrorsShort: '· {n} err',
        kpiCost: 'Estimated cost',
        kpiCostFoot: 'Official pricing · peak/off-peak',
        kpiTools: 'Tool calls',
        kpiToolsFoot: '{n} failures',
        chartActivity: 'Conversation activity',
        chartActivityNote: 'Last {n} days · turns',
        chartTokens: 'Token usage',
        chartTokensNote: '{p}% cache reads',
        chartModels: 'Model mix',
        chartModelsNote: 'by tokens',
        chartTools: 'Top tools',
        chartToolsNote: 'by calls',
        sessionsTitle: 'All sessions',
        sessionsNote: '{n} sessions · click a row for turns',
        searchPlaceholder: 'Search title, workspace, model…',
        colSession: 'Session',
        colModel: 'Model',
        colTurns: 'Turns',
        colTokens: 'Tokens',
        colCost: 'Cost',
        colTools: 'Tools',
        colActive: 'Active',
        sortHint: 'Click a header to sort',
        tableEmpty: 'No matching sessions',
        tableEmptyHint: 'Try another keyword, or switch the range to All.',
        showing: 'Showing {a} / {b} sessions',
        loadMore: 'Load more',
        back: 'Back to overview',
        openInSession: 'Open session',
        detailTurns: 'Turns',
        detailSteps: 'Steps',
        detailTokens: 'Tokens',
        detailCost: 'Cost',
        detailTools: 'Tool calls',
        detailDuration: 'Model + tool time',
        detailTimeline: 'Turn timeline',
        detailTimelineNote: '{n} turns · expand for full text',
        detailMeta: 'Session info',
        detailModelNote: 'by tokens',
        metaWorkspace: 'Workspace',
        metaPath: 'Path',
        metaPreset: 'Agent preset',
        metaCreated: 'Created',
        metaLastActive: 'Last active',
        metaSource: 'Data source',
        metaLogFile: 'Log file',
        sourceLog: 'Session log + projection',
        sourceProjection: 'Projection only (no log)',
        outlineNote: 'No parsable log for this session; turns below come from the projection summary (no per-turn tokens or timing).',
        logNote: 'Per-turn tokens, tools and timing come from the session log; totals use the projection cache.',
        autoTurn: '(automatic turn: goal / timer, no user input)',
        noPrompt: '(no user input)',
        noResponse: '(no text reply in this turn)',
        roleUser: 'you',
        roleAssistant: 'assistant',
        roleSystem: 'system',
        expand: 'Expand',
        collapse: 'Collapse',
        statusRunning: 'Running',
        statusIdle: 'Idle',
        statusArchived: 'Archived',
        tokensIn: 'uncached input',
        tokensCache: 'cache read',
        tokensOut: 'output',
        tokensWrite: 'cache write',
        unknownModel: 'unknown model',
        noTurns: 'No turns yet',
        noTurnsHint: 'The timeline appears after the conversation starts.',
        viewEmpty: 'No session to show',
        viewEmptyHint: 'Open a session from the left to see its dashboard.',
        turnsShown: 'Showing {a} / {b} turns',
        toolErrors: '{n} errors',
        costEstimate: 'estimated',
        chartEmpty: 'No data yet',
        total: 'total',
        perSession: '{v} avg / session',
        justNow: 'now',
        engineStale: 'The Host engine has not returned per-turn data (it may still be running the module generation from installation). Restart DSH Desktop once and refresh this page to restore cost and timelines.',
      },
    };

    function interpolate(template, vars) {
      if (!vars) return template;
      return String(template).replace(/\{(\w+)\}/g, (match, key) =>
        Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match
      );
    }

    /* ------------------------------------------------------------------ */
    /* 图标                                                               */
    /* ------------------------------------------------------------------ */

    function IconDashboard(props) {
      const size = (props && props.size) || 18;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('rect', { x: 3.2, y: 3.2, width: 7.2, height: 7.2, rx: 1.6 }),
        React.createElement('rect', { x: 13.6, y: 3.2, width: 7.2, height: 4.4, rx: 1.6 }),
        React.createElement('rect', { x: 3.2, y: 13.6, width: 7.2, height: 7.2, rx: 1.6 }),
        React.createElement('rect', { x: 13.6, y: 10.8, width: 7.2, height: 10, rx: 1.6 })
      );
    }

    function IconRefresh(props) {
      const size = (props && props.size) || 14;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('path', { d: 'M20 11a8 8 0 1 0-2.3 6.4' }),
        React.createElement('path', { d: 'M20 4v7h-7' })
      );
    }

    function IconBack(props) {
      const size = (props && props.size) || 14;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('path', { d: 'M15 5l-7 7 7 7' })
      );
    }

    function IconSearch(props) {
      const size = (props && props.size) || 14;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('circle', { cx: 11, cy: 11, r: 6.4 }),
        React.createElement('path', { d: 'M16 16l4.2 4.2' })
      );
    }

    function IconOpen(props) {
      const size = (props && props.size) || 14;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('path', { d: 'M14 4h6v6' }),
        React.createElement('path', { d: 'M20 4l-9 9' }),
        React.createElement('path', { d: 'M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5' })
      );
    }

    function IconChevron(props) {
      const size = (props && props.size) || 14;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('path', { d: 'M9 5l7 7-7 7' })
      );
    }

    function IconChat(props) {
      const size = (props && props.size) || 15;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('path', { d: 'M20 11.4a7.4 7.4 0 0 1-7.4 7.4H8.6L4 22v-4.2A7.4 7.4 0 0 1 12 4a7.4 7.4 0 0 1 8 7.4Z' }),
        React.createElement('path', { d: 'M8.5 11.5h7M8.5 8.5h4.5' })
      );
    }

    function IconTurns(props) {
      const size = (props && props.size) || 15;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('path', { d: 'M4 7h13a3 3 0 0 1 0 6h-2' }),
        React.createElement('path', { d: 'M17 17H7a3 3 0 0 1 0-6h2' }),
        React.createElement('path', { d: 'M7 4l3 3-3 3' }),
        React.createElement('path', { d: 'M17 14l-3 3 3 3' })
      );
    }

    function IconCoin(props) {
      const size = (props && props.size) || 15;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('circle', { cx: 12, cy: 12, r: 8 }),
        React.createElement('path', { d: 'M9 10.4h6M9 13.6h6M12 8v8' })
      );
    }

    function IconWrench(props) {
      const size = (props && props.size) || 15;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('path', { d: 'M14.5 6.2a4 4 0 0 0 5.3 5.3L10.8 20a2.2 2.2 0 0 1-3.1-3.1L16.6 8' }),
        React.createElement('path', { d: 'M14.5 6.2 17 3.7M19.8 11.5 22.3 9' })
      );
    }

    function IconEmpty(props) {
      const size = (props && props.size) || 18;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('path', { d: 'M4 19h16' }),
        React.createElement('path', { d: 'M7 19V9' }),
        React.createElement('path', { d: 'M12 19V5' }),
        React.createElement('path', { d: 'M17 19v-7' })
      );
    }

    function IconError(props) {
      const size = (props && props.size) || 18;
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        React.createElement('circle', { cx: 12, cy: 12, r: 8.2 }),
        React.createElement('path', { d: 'M12 8v5' }),
        React.createElement('circle', { cx: 12, cy: 16.2, r: 0.9, fill: 'currentColor', stroke: 'none' })
      );
    }

    /* ------------------------------------------------------------------ */
    /* 格式化                                                             */
    /* ------------------------------------------------------------------ */

    function asInt(value) {
      return Number.isFinite(value) ? Math.trunc(value) : 0;
    }

    function fmtInt(value) {
      return asInt(value).toLocaleString('en-US');
    }

    function fmtCompact(value) {
      const n = Number(value);
      if (!Number.isFinite(n)) return '0';
      const abs = Math.abs(n);
      if (abs >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
      if (abs >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
      if (abs >= 1e4) return `${(n / 1e3).toFixed(1)}K`;
      if (abs >= 1e3) return `${(n / 1e3).toFixed(2)}K`;
      return String(Math.round(n));
    }

    function fmtCny(value) {
      const n = Number(value);
      if (!Number.isFinite(n) || n <= 0) return '¥0';
      if (n >= 1000) return `¥${(n / 1000).toFixed(2)}k`;
      if (n >= 1) return `¥${n.toFixed(2)}`;
      return `¥${n.toFixed(4)}`;
    }

    function fmtDuration(ms) {
      const n = Number(ms);
      if (!Number.isFinite(n) || n <= 0) return '—';
      if (n < 1000) return `${Math.round(n)}ms`;
      const sec = n / 1000;
      if (sec < 60) return `${sec < 10 ? sec.toFixed(1) : Math.round(sec)}s`;
      const min = Math.floor(sec / 60);
      const rest = Math.round(sec % 60);
      if (min < 60) return rest > 0 ? `${min}m ${rest}s` : `${min}m`;
      const hour = Math.floor(min / 60);
      const restMin = min % 60;
      return restMin > 0 ? `${hour}h ${restMin}m` : `${hour}h`;
    }

    function toDate(value) {
      if (!Number.isFinite(value) || value <= 0) return null;
      const d = new Date(value);
      return Number.isNaN(d.getTime()) ? null : d;
    }

    function pad2(n) {
      return String(n).padStart(2, '0');
    }

    function fmtDateTime(value) {
      const d = toDate(value);
      if (!d) return '—';
      return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
    }

    function fmtShortDate(value) {
      const d = toDate(value);
      if (!d) return '—';
      return `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
    }

    function fmtRelative(value, t) {
      const d = toDate(value);
      if (!d) return '—';
      const diff = Date.now() - d.getTime();
      if (diff < 0) return fmtDateTime(value);
      const min = Math.floor(diff / 60000);
      if (min < 1) return t('justNow', {});
      if (min < 60) return `${min}m`;
      const hour = Math.floor(min / 60);
      if (hour < 24) return `${hour}h`;
      const day = Math.floor(hour / 24);
      if (day < 7) return `${day}d`;
      return `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    }

    function pctOf(part, total) {
      if (!Number.isFinite(part) || !Number.isFinite(total) || total <= 0) return 0;
      return (part / total) * 100;
    }

    /* ------------------------------------------------------------------ */
    /* 数据请求                                                           */
    /* ------------------------------------------------------------------ */

    async function fetchJson(path, signal) {
      const response = await fetch(path, {
        signal,
        headers: { accept: 'application/json' },
        credentials: 'same-origin',
      });
      let body = null;
      try {
        body = await response.json();
      } catch {
        body = null;
      }
      if (!response.ok || !body || body.ok === false) {
        const message = body && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`;
        throw new Error(message);
      }
      return body;
    }

    function useFetch(path, refreshMs, options) {
      const opts = options || {};
      const enabled = opts.enabled !== false;
      const [state, setState] = React.useState({ data: null, error: null, loading: enabled, updatedAt: 0 });
      const [nonce, setNonce] = React.useState(0);

      React.useEffect(() => {
        if (!enabled) return undefined;
        let alive = true;
        let controller = null;

        const run = async (silent) => {
          if (controller) controller.abort();
          controller = new AbortController();
          if (!silent) {
            setState((prev) => ({ ...prev, loading: true, error: null }));
          }
          try {
            const data = await fetchJson(path, controller.signal);
            if (!alive) return;
            setState({ data, error: null, loading: false, updatedAt: Date.now() });
          } catch (error) {
            if (!alive || (error && error.name === 'AbortError')) return;
            setState((prev) => ({
              data: prev.data,
              error: error instanceof Error ? error.message : String(error),
              loading: false,
              updatedAt: prev.updatedAt,
            }));
          }
        };

        run(state.data !== null);
        const timer = refreshMs && refreshMs > 0 ? setInterval(() => run(true), refreshMs) : null;
        return () => {
          alive = false;
          if (timer) clearInterval(timer);
          if (controller) controller.abort();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [path, refreshMs, enabled, nonce]);

      return {
        data: state.data,
        error: state.error,
        loading: state.loading,
        updatedAt: state.updatedAt,
        refresh: () => setNonce((n) => n + 1),
      };
    }

    function useLocaleRevision(locale) {
      const [, force] = React.useReducer((x) => x + 1, 0);
      React.useEffect(() => {
        if (!locale || typeof locale.subscribe !== 'function') return undefined;
        return locale.subscribe(() => force());
      }, [locale]);
    }

    /* ------------------------------------------------------------------ */
    /* 通用小组件                                                         */
    /* ------------------------------------------------------------------ */

    function Btn(props) {
      const { children, onClick, disabled, variant, size, title, icon } = props;
      const classes = ['sd-btn'];
      if (variant === 'primary') classes.push('sd-btn--primary');
      if (variant === 'ghost') classes.push('sd-btn--ghost');
      if (size === 'sm') classes.push('sd-btn--sm');
      return React.createElement(
        'button',
        {
          type: 'button',
          className: classes.join(' '),
          onClick,
          disabled: Boolean(disabled),
          title,
        },
        icon || null,
        children
      );
    }

    function Card(props) {
      return React.createElement(
        'section',
        { className: props.className ? `sd-card ${props.className}` : 'sd-card' },
        props.title
          ? React.createElement(
              'div',
              { className: 'sd-card-head' },
              React.createElement('h3', { className: 'sd-card-title' }, props.title),
              props.note ? React.createElement('span', { className: 'sd-card-note' }, props.note) : null
            )
          : null,
        props.children
      );
    }

    function Chip(props) {
      const classes = ['sd-chip'];
      if (props.tone) classes.push(`sd-chip--${props.tone}`);
      return React.createElement('span', { className: classes.join(' '), title: props.title || props.children }, props.children);
    }

    function Kpi(props) {
      return React.createElement(
        'div',
        { className: 'sd-kpi', style: props.accent ? { '--sd-accent': `var(${props.accent})` } : undefined },
        React.createElement(
          'div',
          { className: 'sd-kpi-label' },
          props.icon ? React.createElement('span', { className: 'sd-ic' }, props.icon) : null,
          props.label
        ),
        React.createElement('div', { className: 'sd-kpi-value' }, props.value, props.unit ? React.createElement('small', null, props.unit) : null),
        React.createElement('div', { className: 'sd-kpi-foot', title: props.footTitle || undefined }, props.foot || null),
        props.spark ? React.createElement(Sparkline, { points: props.spark, accent: props.accent }) : null
      );
    }

    function Sparkline(props) {
      const points = Array.isArray(props.points) ? props.points : [];
      if (points.length === 0) return null;
      const max = Math.max(...points, 1);
      const width = 62;
      const height = 22;
      const step = points.length > 1 ? width / (points.length - 1) : width;
      const d = points
        .map((value, index) => {
          const x = index * step;
          const y = height - (Math.max(0, value) / max) * (height - 3) - 1.5;
          return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
        })
        .join(' ');
      const area = `${d} L${width} ${height} L0 ${height} Z`;
      return React.createElement(
        'svg',
        { className: 'sd-kpi-spark', viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: 'none', 'aria-hidden': 'true' },
        React.createElement('path', { d: area, fill: `var(${props.accent || '--dsw-alias-state-business-primary'})`, opacity: 0.35 }),
        React.createElement('path', { d, fill: 'none', stroke: `var(${props.accent || '--dsw-alias-state-business-primary'})`, strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' })
      );
    }

    function EmptyState(props) {
      return React.createElement(
        'div',
        { className: 'sd-empty' },
        React.createElement('span', { className: 'sd-empty-icon' }, IconEmpty({ size: 18 })),
        React.createElement('div', { className: 'sd-empty-title' }, props.title),
        props.text ? React.createElement('div', { className: 'sd-empty-text' }, props.text) : null
      );
    }

    function ErrorState(props) {
      return React.createElement(
        'div',
        { className: 'sd-error' },
        React.createElement('span', { className: 'sd-error-icon' }, IconError({ size: 18 })),
        React.createElement('div', { className: 'sd-error-title' }, props.title || 'Error'),
        props.text ? React.createElement('div', { className: 'sd-error-text' }, props.text) : null,
        props.onRetry
          ? React.createElement(
              'div',
              { style: { marginTop: '6px' } },
              React.createElement(Btn, { size: 'sm', onClick: props.onRetry }, props.retryLabel || 'Retry')
            )
          : null
      );
    }

    function LoadingState(props) {
      return React.createElement(
        'div',
        { className: 'sd-loading', 'aria-busy': 'true' },
        React.createElement('div', { className: 'sd-skel', style: { height: '92px' } }),
        React.createElement('div', { className: 'sd-skel', style: { height: '150px' } }),
        React.createElement('div', { className: 'sd-skel', style: { height: '240px' } }),
        React.createElement('div', { className: 'sd-skel', style: { height: '34px', width: '220px' } }),
        React.createElement('div', { className: 'sd-empty-text', style: { textAlign: 'center' } }, props.text || '')
      );
    }

    function Segmented(props) {
      return React.createElement(
        'div',
        { className: 'sd-seg', role: 'group', 'aria-label': props.label },
        props.options.map((option) =>
          React.createElement(
            'button',
            {
              key: option.value,
              type: 'button',
              'data-on': String(option.value === props.value),
              onClick: () => props.onChange(option.value),
            },
            option.label
          )
        )
      );
    }

    /* ------------------------------------------------------------------ */
    /* 图表                                                               */
    /* ------------------------------------------------------------------ */

    const SERIES = [
      '--dsw-alias-state-business-primary',
      '--dsw-alias-link',
      '--dsw-alias-state-success-primary',
      '--dsw-alias-state-warn-primary',
      '--dsw-alias-state-error-primary',
      '--dsw-alias-label-primary-bluish',
      '--dsw-alias-state-error-secondary',
      '--dsw-alias-state-idle-primary',
    ];

    function seriesColor(index) {
      return `var(${SERIES[index % SERIES.length]})`;
    }

    function StatChips(props) {
      const items = Array.isArray(props.items) ? props.items : [];
      if (items.length === 0) return null;
      return React.createElement(
        'div',
        { className: 'sd-stat-chips' },
        items.map((item) =>
          React.createElement(
            'span',
            { className: 'sd-stat-chip', key: item.label, title: item.title || undefined },
            React.createElement('span', null, item.label),
            React.createElement('b', null, item.value)
          )
        )
      );
    }

    function BarsChart(props) {
      const daily = Array.isArray(props.daily) ? props.daily : [];
      const accessor = typeof props.accessor === 'function' ? props.accessor : (d) => d.turns;
      const formatValue = props.formatValue || fmtInt;
      if (daily.length === 0) {
        return React.createElement('div', { className: 'sd-chart-empty' }, props.emptyLabel || 'No data');
      }
      const width = 820;
      const height = 240;
      const padLeft = 38;
      const padRight = 10;
      const padTop = 12;
      const padBottom = 30;
      const plotW = width - padLeft - padRight;
      const plotH = height - padTop - padBottom;
      const values = daily.map((d) => Math.max(0, asInt(accessor(d))));
      const max = Math.max(...values, 1);
      const average = values.reduce((sum, value) => sum + value, 0) / values.length;
      const slot = plotW / daily.length;
      const barW = Math.max(4, Math.min(16, slot * 0.55));
      const avgY = padTop + plotH - (average / max) * plotH;

      return React.createElement(
        'div',
        { className: 'sd-chart sd-chart--bars' },
        React.createElement(
          'svg',
          { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': props.ariaLabel || 'bar chart', style: { display: 'block', width: '100%', height: 'auto' } },
          [0, 0.5, 1].map((ratio) =>
            React.createElement(
              'g',
              { key: `g${ratio}` },
              React.createElement('line', {
                x1: padLeft,
                x2: width - padRight,
                y1: padTop + plotH * (1 - ratio),
                y2: padTop + plotH * (1 - ratio),
                stroke: 'var(--sr-line-soft)',
                strokeWidth: 1,
                strokeDasharray: ratio === 0 ? 'none' : '2 5',
              }),
              React.createElement(
                'text',
                { x: padLeft - 8, y: padTop + plotH * (1 - ratio) + 3, textAnchor: 'end', fontFamily: 'var(--dsh-font-family-code, monospace)', fontSize: 9, fill: 'var(--sr-muted)' },
                fmtCompact(Math.round(max * ratio))
              )
            )
          ),
          React.createElement('line', {
            x1: padLeft,
            x2: width - padRight,
            y1: Number(avgY.toFixed(1)),
            y2: Number(avgY.toFixed(1)),
            stroke: 'var(--sr-orange)',
            strokeWidth: 1,
            strokeDasharray: '3 5',
            opacity: 0.55,
          }),
          daily.map((d, index) => {
            const value = values[index];
            const barH = (value / max) * plotH;
            const x = padLeft + index * slot + (slot - barW) / 2;
            const y = padTop + plotH - barH;
            const isLast = index === daily.length - 1;
            return React.createElement(
              'rect',
              {
                key: d.date,
                x: Number(x.toFixed(2)),
                y: Number(y.toFixed(2)),
                width: Number(barW.toFixed(2)),
                height: Number(Math.max(value > 0 ? 2 : 0, barH).toFixed(2)),
                fill: isLast ? 'var(--sr-orange)' : 'var(--sr-accent)',
              },
              React.createElement('title', null, `${d.date} · ${formatValue(value)}`)
            );
          }),
          daily.map((d, index) => {
            if (index % Math.max(1, Math.ceil(daily.length / 6)) !== 0 && index !== daily.length - 1) return null;
            const x = padLeft + index * slot + slot / 2;
            const labelX = index === daily.length - 1 ? Math.min(x, width - 14) : x;
            return React.createElement(
              'text',
              { key: `x${d.date}`, x: Number(labelX.toFixed(1)), y: height - 8, textAnchor: 'middle', fontFamily: 'var(--dsh-font-family-code, monospace)', fontSize: 9, fill: index === daily.length - 1 ? 'var(--sr-orange)' : 'var(--sr-muted)' },
              d.date.slice(5)
            );
          })
        )
      );
    }

    function smoothLine(points) {
      if (points.length === 0) return '';
      if (points.length === 1) return `M${points[0][0]} ${points[0][1]}`;
      let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
      for (let i = 1; i < points.length; i += 1) {
        const previous = points[i - 1];
        const current = points[i];
        const midX = ((previous[0] + current[0]) / 2).toFixed(1);
        d += ` C${midX} ${previous[1].toFixed(1)} ${midX} ${current[1].toFixed(1)} ${current[0].toFixed(1)} ${current[1].toFixed(1)}`;
      }
      return d;
    }

    function AreaChart(props) {
      const daily = Array.isArray(props.daily) ? props.daily : [];
      const accessor = typeof props.accessor === 'function' ? props.accessor : (d) => d.tokens;
      const formatValue = props.formatValue || fmtCompact;
      if (daily.length === 0) {
        return React.createElement('div', { className: 'sd-chart-empty' }, props.emptyLabel || 'No data');
      }
      const width = 820;
      const height = 240;
      const padLeft = 38;
      const padRight = 10;
      const padTop = 12;
      const padBottom = 30;
      const plotW = width - padLeft - padRight;
      const plotH = height - padTop - padBottom;
      const values = daily.map((d) => Math.max(0, Number(accessor(d)) || 0));
      const max = Math.max(...values, 1);
      const step = daily.length > 1 ? plotW / (daily.length - 1) : plotW;
      const points = values.map((value, index) => [padLeft + index * step, padTop + plotH - (value / max) * plotH]);
      const line = smoothLine(points);
      const area = `${line} L${(padLeft + plotW).toFixed(1)} ${padTop + plotH} L${padLeft} ${padTop + plotH} Z`;
      const peakIndex = values.indexOf(Math.max(...values));
      const lastIndex = values.length - 1;

      return React.createElement(
        'div',
        { className: 'sd-chart sd-chart--area' },
        React.createElement(
          'svg',
          { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': props.ariaLabel || 'area chart', style: { display: 'block', width: '100%', height: 'auto' } },
          [0, 0.5, 1].map((ratio) =>
            React.createElement(
              'g',
              { key: `g${ratio}` },
              React.createElement('line', {
                x1: padLeft,
                x2: width - padRight,
                y1: padTop + plotH * (1 - ratio),
                y2: padTop + plotH * (1 - ratio),
                stroke: 'var(--sr-line-soft)',
                strokeWidth: 1,
                strokeDasharray: ratio === 0 ? 'none' : '2 5',
              }),
              React.createElement(
                'text',
                { x: padLeft - 8, y: padTop + plotH * (1 - ratio) + 3, textAnchor: 'end', fontFamily: 'var(--dsh-font-family-code, monospace)', fontSize: 9, fill: 'var(--sr-muted)' },
                fmtCompact(Math.round(max * ratio))
              )
            )
          ),
          React.createElement('path', { d: area, fill: 'var(--sr-accent)', fillOpacity: 0.08 }),
          React.createElement('path', { d: line, fill: 'none', stroke: 'var(--sr-accent)', strokeWidth: 1.8, strokeLinejoin: 'round', strokeLinecap: 'round' }),
          peakIndex !== lastIndex
            ? React.createElement('circle', { cx: Number(points[peakIndex][0].toFixed(1)), cy: Number(points[peakIndex][1].toFixed(1)), r: 2.6, fill: 'var(--sr-surface)', stroke: 'var(--sr-accent)', strokeWidth: 1.4 })
            : null,
          React.createElement('circle', { cx: Number(points[lastIndex][0].toFixed(1)), cy: Number(points[lastIndex][1].toFixed(1)), r: 3.2, fill: 'var(--sr-accent)' }),
          daily.map((d, index) => {
            if (index % Math.max(1, Math.ceil(daily.length / 6)) !== 0 && index !== daily.length - 1) return null;
            const x = padLeft + index * step;
            const labelX = index === daily.length - 1 ? Math.min(x, width - 14) : x;
            return React.createElement(
              'text',
              { key: `x${d.date}`, x: Number(labelX.toFixed(1)), y: height - 8, textAnchor: 'middle', fontFamily: 'var(--dsh-font-family-code, monospace)', fontSize: 9, fill: index === daily.length - 1 ? 'var(--sr-orange)' : 'var(--sr-muted)' },
              d.date.slice(5)
            );
          })
        )
      );
    }

    function Donut(props) {
      const items = (Array.isArray(props.items) ? props.items : []).filter((item) => Number(item.value) > 0);
      if (items.length === 0) {
        return React.createElement('div', { className: 'sd-empty-text', style: { padding: '26px 0', textAlign: 'center' } }, props.emptyLabel || 'No data');
      }
      const total = items.reduce((sum, item) => sum + Number(item.value || 0), 0);
      const radius = 52;
      const circumference = 2 * Math.PI * radius;
      const gap = items.length > 1 ? 5 : 0;
      let offset = 0;

      return React.createElement(
        'div',
        { className: 'sd-donut-wrap' },
        React.createElement(
          'div',
          { className: 'sd-donut' },
          React.createElement(
            'svg',
            { viewBox: '0 0 140 140', role: 'img', 'aria-label': props.ariaLabel || 'donut chart' },
            React.createElement('circle', { cx: 70, cy: 70, r: radius, fill: 'none', stroke: 'var(--dsw-alias-bg-layer-3)', strokeWidth: 15 }),
            items.map((item, index) => {
              const value = Number(item.value || 0);
              const length = (value / total) * circumference;
              const visible = Math.max(0, length - gap);
              const circle = React.createElement(
                'circle',
                {
                  key: item.key || item.label,
                  cx: 70,
                  cy: 70,
                  r: radius,
                  fill: 'none',
                  stroke: item.color || seriesColor(index),
                  strokeWidth: 15,
                  strokeDasharray: `${visible.toFixed(2)} ${(circumference - visible).toFixed(2)}`,
                  strokeDashoffset: (-offset).toFixed(2),
                  strokeLinecap: 'round',
                  transform: 'rotate(-90 70 70)',
                },
                React.createElement('title', null, `${item.label} · ${fmtCompact(value)} (${pctOf(value, total).toFixed(1)}%)`)
              );
              offset += length;
              return circle;
            })
          ),
          React.createElement(
            'div',
            { className: 'sd-donut-center' },
            React.createElement('div', { className: 'sd-donut-value' }, props.centerValue || fmtCompact(total)),
            React.createElement('div', { className: 'sd-donut-label' }, props.centerLabel || '')
          )
        ),
        React.createElement(
          'div',
          { className: 'sd-legend' },
          items.slice(0, props.maxLegend || 6).map((item, index) =>
            React.createElement(
              'div',
              { className: 'sd-legend-row', key: item.key || item.label },
              React.createElement('span', { className: 'sd-legend-dot', style: { background: item.color || seriesColor(index) } }),
              React.createElement('span', { className: 'sd-legend-name', title: item.label }, item.label),
              React.createElement('span', { className: 'sd-legend-share' }, `${pctOf(item.value, total).toFixed(1)}%`),
              React.createElement('span', { className: 'sd-legend-tokens' }, item.extra || fmtCompact(item.value))
            )
          )
        )
      );
    }

    function HBarList(props) {
      const items = Array.isArray(props.items) ? props.items : [];
      if (items.length === 0) {
        return React.createElement('div', { className: 'sd-empty-text', style: { padding: '26px 0', textAlign: 'center' } }, props.emptyLabel || 'No data');
      }
      const max = Math.max(...items.map((item) => Number(item.value) || 0), 1);
      return React.createElement(
        'div',
        { className: 'sd-bars' },
        items.slice(0, props.limit || 8).map((item, index) =>
          React.createElement(
            'div',
            { className: 'sd-bar-row', key: item.key || item.label },
            React.createElement('span', { className: 'sd-bar-rank' }, String(index + 1).padStart(2, '0')),
            React.createElement('span', { className: 'sd-bar-name', title: item.label }, item.label),
            React.createElement(
              'span',
              { className: 'sd-bar-track' },
              React.createElement('span', {
                className: 'sd-bar-fill',
                style: { width: `${Math.max(2, (Number(item.value) / max) * 100).toFixed(1)}%` },
              })
            ),
            React.createElement(
              'span',
              { className: 'sd-bar-value' },
              React.createElement('b', null, fmtCompact(item.value)),
              item.extra ? React.createElement('em', null, item.extra) : ''
            )
          )
        )
      );
    }

    /* ------------------------------------------------------------------ */
    /* 会话表                                                             */
    /* ------------------------------------------------------------------ */

    const SORTS = [
      { field: 'lastActiveAt', labelKey: 'colActive' },
      { field: 'turns', labelKey: 'colTurns' },
      { field: 'tokens', labelKey: 'colTokens' },
      { field: 'costCny', labelKey: 'colCost' },
      { field: 'toolCalls', labelKey: 'colTools' },
    ];

    function sortValue(session, field) {
      if (field === 'tokens') return session.tokens ? session.tokens.total : 0;
      return Number(session[field]) || 0;
    }

    function sessionMatches(session, query) {
      if (!query) return true;
      const haystack = `${session.title || ''} ${session.workspace || ''} ${session.model || ''} ${session.cwd || ''}`.toLowerCase();
      return haystack.includes(query);
    }

    function SessionsTable(props) {
      const { sessions, t, onSelect } = props;
      const [query, setQuery] = React.useState('');
      const [sort, setSort] = React.useState({ field: 'lastActiveAt', dir: 'desc' });
      const [limit, setLimit] = React.useState(30);

      const filtered = React.useMemo(() => {
        const lowered = query.trim().toLowerCase();
        const arr = sessions.filter((session) => sessionMatches(session, lowered));
        arr.sort((a, b) => {
          const av = sortValue(a, sort.field);
          const bv = sortValue(b, sort.field);
          return sort.dir === 'asc' ? av - bv : bv - av;
        });
        return arr;
      }, [sessions, query, sort]);

      const visible = filtered.slice(0, limit);
      const toggleSort = (field) => {
        setSort((prev) => {
          if (prev.field === field) return { field, dir: prev.dir === 'asc' ? 'desc' : 'asc' };
          return { field, dir: field === 'lastActiveAt' ? 'desc' : 'desc' };
        });
      };

      return React.createElement(
        'div',
        null,
        React.createElement(
          'div',
          { className: 'sd-toolbar' },
          React.createElement(
            'div',
            { className: 'sd-search' },
            IconSearch({ size: 13 }),
            React.createElement('input', {
              type: 'search',
              value: query,
              placeholder: t('searchPlaceholder'),
              onChange: (event) => {
                setQuery(event.target.value);
                setLimit(30);
              },
              'aria-label': t('searchPlaceholder'),
            })
          ),
          React.createElement('span', { className: 'sd-controls-note' }, t('showing', { a: visible.length, b: filtered.length }))
        ),
        React.createElement(
          'div',
          { className: 'sd-table' },
          React.createElement(
            'div',
            { className: 'sd-thead', role: 'row' },
            React.createElement(
              'span',
              { className: 'sd-th', role: 'columnheader' },
              'SESSION'
            ),
            React.createElement('span', { className: 'sd-th', role: 'columnheader' }, 'MODEL'),
            [...SORTS.slice(1), SORTS[0]].map((sortItem) =>
              React.createElement(
                'button',
                {
                  key: sortItem.field,
                  type: 'button',
                  className: 'sd-th sd-th--r',
                  role: 'columnheader',
                  'data-on': String(sort.field === sortItem.field),
                  onClick: () => toggleSort(sortItem.field),
                  title: t('sortHint'),
                },
                ({ lastActiveAt: 'LAST', turns: 'TURNS', tokens: 'TOKENS', costCny: 'COST', toolCalls: 'TOOLS' })[sortItem.field] || sortItem.field,
                sort.field === sortItem.field ? (sort.dir === 'asc' ? ' ↑' : ' ↓') : ''
              )
            ),
            React.createElement('span', { className: 'sd-th sd-th--arrow', 'aria-hidden': 'true' }, '')
          ),
          React.createElement(
            'div',
            { className: 'sd-tbody' },
            visible.length === 0
              ? React.createElement(
                  'div',
                  { style: { padding: '12px' } },
                  React.createElement(EmptyState, { title: t('tableEmpty'), text: t('tableEmptyHint') })
                )
              : visible.map((session) =>
                  React.createElement(
                    'div',
                    {
                      key: session.id,
                      className: 'sd-tr',
                      role: 'button',
                      tabIndex: 0,
                      onClick: () => onSelect(session.id),
                      onKeyDown: (event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          onSelect(session.id);
                        }
                      },
                    },
                    React.createElement(
                      'span',
                      { className: 'sd-session' },
                      React.createElement('span', { className: 'sd-status', 'data-state': session.status }),
                      React.createElement(
                        'span',
                        { className: 'sd-session-text' },
                        React.createElement('span', { className: 'sd-session-title' }, session.title || session.id),
                        React.createElement(
                          'span',
                          { className: 'sd-session-meta' },
                          React.createElement('span', { className: 'sd-ws' }, session.workspace || '—'),
                          React.createElement('span', { className: 'sd-dot-sep' }, '·'),
                          React.createElement('span', null, session.preset || '—'),
                          session.archived
                            ? React.createElement(
                                React.Fragment,
                                null,
                                React.createElement('span', { className: 'sd-dot-sep' }, '·'),
                                React.createElement('span', { className: 'sd-meta-warn' }, t('statusArchived'))
                              )
                            : null
                        )
                      )
                    ),
                    React.createElement(Chip, { tone: 'model', title: session.model || t('unknownModel') }, session.model || t('unknownModel')),
                    React.createElement('span', { className: 'sd-num sd-num--r' }, fmtInt(session.turns)),
                    React.createElement('span', { className: 'sd-num sd-num--r', title: fmtInt(session.tokens ? session.tokens.total : 0) }, fmtCompact(session.tokens ? session.tokens.total : 0)),
                    React.createElement(
                      'span',
                      { className: 'sd-num sd-num--r sd-num--cost' },
                      fmtCny(session.costCny),
                      session.costEstimated ? '*' : ''
                    ),
                    React.createElement('span', { className: 'sd-num sd-num--r' }, fmtInt(session.toolCalls)),
                    React.createElement('span', { className: 'sd-num sd-num--r sd-num--time', title: fmtDateTime(session.lastActiveAt) }, fmtRelative(session.lastActiveAt, t)),
                    React.createElement('span', { className: 'sd-row-arrow', title: t('openHint') }, IconChevron({ size: 13 }))
                  )
                )
          ),
          visible.length < filtered.length
            ? React.createElement(
                'div',
                { className: 'sd-table-foot' },
                React.createElement('span', null, t('showing', { a: visible.length, b: filtered.length })),
                React.createElement(Btn, { size: 'sm', onClick: () => setLimit((n) => n + 60) }, t('loadMore'))
              )
            : React.createElement(
                'div',
                { className: 'sd-table-foot' },
                React.createElement('span', null, t('showing', { a: visible.length, b: filtered.length })),
                React.createElement('span', null, t('sortHint'))
              )
        )
      );
    }

    /* ------------------------------------------------------------------ */
    /* 总览                                                               */
    /* ------------------------------------------------------------------ */

    function StackedTokens(props) {
      const { tokens, t } = props;
      const parts = [
        { key: 'in', label: 'UNCACHED', value: tokens.uncachedInput || 0, color: 'var(--sr-accent)' },
        { key: 'cache', label: 'CACHE READ', value: tokens.cacheRead || 0, color: 'var(--sr-ink)' },
        { key: 'write', label: 'CACHE WRITE', value: tokens.cacheWrite || 0, color: 'var(--sr-amber)' },
        { key: 'out', label: 'OUTPUT', value: tokens.output || 0, color: 'var(--sr-orange)' },
      ].filter((part) => part.value > 0);
      const total = parts.reduce((sum, part) => sum + part.value, 0);
      if (total <= 0) return null;

      return React.createElement(
        'div',
        { className: 'sd-stack' },
        React.createElement(
          'div',
          { className: 'sd-stack-bar', role: 'img', 'aria-label': t('tokenComposition') },
          parts.map((part) =>
            React.createElement('span', {
              key: part.key,
              className: 'sd-stack-seg',
              style: { width: `${Math.max(1.5, (part.value / total) * 100).toFixed(2)}%`, background: part.color },
              title: `${part.label} ${fmtCompact(part.value)} (${pctOf(part.value, total).toFixed(1)}%)`,
            })
          )
        ),
        React.createElement(
          'div',
          { className: 'sd-stack-legend' },
          parts.map((part) =>
            React.createElement(
              'span',
              { key: part.key, className: 'sd-stack-item', title: fmtInt(part.value) },
              React.createElement('i', { style: { background: part.color } }),
              part.label,
              React.createElement('b', null, `${pctOf(part.value, total).toFixed(1)}%`)
            )
          )
        )
      );
    }

    function KpiTile(props) {
      return React.createElement(
        'article',
        {
          className: `sd-tile ${props.className || ''}`.trim(),
          style: props.accent ? { '--sd-accent': `var(${props.accent})` } : undefined,
        },
        React.createElement(
          'div',
          { className: 'sd-tile-head' },
          React.createElement('span', { className: 'sd-tile-icon' }, props.icon),
          React.createElement('span', { className: 'sd-tile-label' }, props.label),
          props.badge ? React.createElement('span', { className: 'sd-tile-badge' }, props.badge) : null
        ),
        React.createElement(
          'div',
          { className: 'sd-tile-value' },
          props.value,
          props.unit ? React.createElement('small', null, props.unit) : null
        ),
        React.createElement('div', { className: 'sd-tile-foot', title: props.footTitle || undefined }, props.foot || null),
        props.children || null,
        props.spark ? React.createElement(Sparkline, { points: props.spark, accent: props.accent }) : null
      );
    }

    function KpiRow(props) {
      const { overview } = props;
      const totals = overview.totals || {};
      const tokens = totals.tokens || {};
      const cacheShare = pctOf(tokens.cacheRead || 0, tokens.total || 0);
      const avgCost = totals.sessions > 0 ? totals.costCny / totals.sessions : 0;

      return React.createElement(
        'section',
        { className: 'sd-readout', 'aria-label': '累计指标' },
        React.createElement(
          'div',
          { className: 'sd-readout-cell' },
          React.createElement('span', { className: 'sd-readout-label' }, 'SESSIONS'),
          React.createElement('span', { className: 'sd-readout-value' }, fmtInt(totals.sessions)),
          React.createElement('span', { className: 'sd-readout-sub' }, `${fmtInt(totals.active24h)} active · ${fmtInt(totals.archived)} archived`)
        ),
        React.createElement(
          'div',
          { className: 'sd-readout-cell' },
          React.createElement('span', { className: 'sd-readout-label' }, 'TURNS'),
          React.createElement('span', { className: 'sd-readout-value' }, fmtCompact(totals.turns)),
          React.createElement('span', { className: 'sd-readout-sub' }, `${fmtCompact(totals.steps)} steps`)
        ),
        React.createElement(
          'div',
          { className: 'sd-readout-cell' },
          React.createElement('span', { className: 'sd-readout-label' }, 'TOKENS'),
          React.createElement('span', { className: 'sd-readout-value' }, fmtCompact(tokens.total || 0)),
          React.createElement('span', { className: 'sd-readout-sub' }, `${cacheShare.toFixed(1)}% cache read`)
        ),
        React.createElement(
          'div',
          { className: 'sd-readout-cell' },
          React.createElement('span', { className: 'sd-readout-label' }, 'EST. COST'),
          React.createElement('span', { className: 'sd-readout-value' }, fmtCny(totals.costCny)),
          React.createElement('span', { className: 'sd-readout-sub' }, `${fmtCny(avgCost)} avg / session`)
        ),
        React.createElement(
          'div',
          { className: 'sd-readout-cell' },
          React.createElement('span', { className: 'sd-readout-label' }, 'TOOL CALLS'),
          React.createElement('span', { className: 'sd-readout-value' }, fmtCompact(totals.toolCalls)),
          React.createElement('span', { className: 'sd-readout-sub sd-readout-sub--alert' }, `${fmtInt(totals.toolErrors)} errors`)
        )
      );
    }

    function ModelStack(props) {
      const models = Array.isArray(props.models) ? props.models : [];
      const palette = ['var(--sr-accent)', 'var(--sr-teal)', 'var(--sr-amber)', 'var(--sr-orange)', 'var(--sr-muted)'];
      const items = models
        .map((model, index) => {
          const value = Number(model.tokens ?? model.value ?? 0);
          return {
            key: model.key || `${model.provider || ''}:${model.model || model.label || index}`,
            label: model.model || model.label || '未知模型',
            value,
            calls: Number(model.calls) || 0,
            color: palette[index % palette.length],
          };
        })
        .filter((item) => item.value > 0);
      const total = items.reduce((sum, item) => sum + item.value, 0);
      const calls = items.reduce((sum, item) => sum + item.calls, 0);
      if (items.length === 0) {
        return React.createElement('div', { className: 'sd-chart-empty' }, props.emptyLabel || 'No data');
      }

      return React.createElement(
        'div',
        { className: 'sd-modelmix' },
        React.createElement(
          'div',
          { className: 'sd-modelmix-bar', role: 'img', 'aria-label': items.map((item) => `${item.label} ${pctOf(item.value, total).toFixed(1)}%`).join('，') },
          items.map((item) =>
            React.createElement('span', {
              key: item.key,
              style: { width: `${Math.max(0.4, (item.value / total) * 100).toFixed(2)}%`, background: item.color },
              title: `${item.label} · ${fmtCompact(item.value)} (${pctOf(item.value, total).toFixed(1)}%)`,
            })
          )
        ),
        React.createElement(
          'div',
          { className: 'sd-modelmix-scale' },
          React.createElement('span', null, '0%'),
          React.createElement('span', null, '100%')
        ),
        React.createElement(
          'div',
          { className: 'sd-modelmix-legend' },
          items.map((item) =>
            React.createElement(
              'div',
              { className: 'sd-modelmix-row', key: item.key },
              React.createElement('span', { className: 'sd-modelmix-dot', style: { background: item.color } }),
              React.createElement('span', { className: 'sd-modelmix-name', title: item.label }, item.label),
              React.createElement('span', { className: 'sd-modelmix-share' }, `${pctOf(item.value, total).toFixed(1)}%`),
              React.createElement('span', { className: 'sd-modelmix-tokens' }, fmtCompact(item.value))
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'sd-modelmix-foot' },
          React.createElement('span', null, `${items.length} MODELS`),
          React.createElement('span', null, `${fmtCompact(calls)} CALLS`)
        )
      );
    }

    function OverviewCharts(props) {
      const { overview, t } = props;
      const daily = overview.daily || [];
      const totals = overview.totals || {};
      const tokens = totals.tokens || {};
      const models = overview.models || [];
      const totalTurns = daily.reduce((sum, day) => sum + asInt(day.turns), 0);

      return React.createElement(
        React.Fragment,
        null,
        React.createElement(
          'div',
          { className: 'sd-grid' },
          React.createElement(
            Card,
            { className: 'sd-card--chart', title: t('chartActivity'), note: `${fmtCompact(totalTurns)} TURNS · ${daily.length}D` },
            BarsChart({ daily, accessor: (day) => day.turns, ariaLabel: t('chartActivity') })
          ),
          React.createElement(
            Card,
            { className: 'sd-card--chart', title: t('chartModels'), note: 'BY TOKEN' },
            React.createElement(ModelStack, { models, emptyLabel: t('chartEmpty') })
          )
        ),
      );
    }

    function Overview(props) {
      const { t, onSelect } = props;
      const [range, setRange] = React.useState('30');
      const endpoint = `${API_BASE}/overview?range=${range}`;
      const fetchState = useFetch(endpoint, 60000);
      const data = fetchState.data;
      const totals = (data && data.totals) || {};
      const daily = (data && data.daily) || [];
      const today = daily.length > 0 ? daily[daily.length - 1] : null;

      return React.createElement(
        'div',
        { className: 'sd-shell' },
        React.createElement(
          'header',
          { className: 'sd-hero' },
          React.createElement(
            'div',
            { className: 'sd-hero-main' },
            React.createElement(
              'p',
              { className: 'sd-eyebrow' },
              React.createElement('span', { className: 'sd-pulse' }),
              'LOCAL ANALYTICS',
              React.createElement('span', { className: 'sd-eyebrow-sep' }, '/'),
              'SESSION DASHBOARD'
            ),
            React.createElement('h1', { className: 'sd-title' }, t('title')),
            React.createElement('p', { className: 'sd-sub' }, t('subtitle'))
          ),
          React.createElement(
            'div',
            { className: 'sd-hero-side' },
            React.createElement(
              'div',
              { className: 'sd-hero-meta' },
              React.createElement(
                'div',
                { className: 'sd-hero-meta-cell' },
                React.createElement('span', { className: 'sd-hero-meta-label' }, 'SESSIONS'),
                React.createElement('strong', { className: 'sd-hero-meta-value' }, fmtInt(totals.sessions)),
                React.createElement('span', { className: 'sd-hero-meta-sub' }, `+${fmtInt(totals.active24h)} / 24H`)
              ),
              React.createElement(
                'div',
                { className: 'sd-hero-meta-cell' },
                React.createElement('span', { className: 'sd-hero-meta-label' }, 'WORKSPACES'),
                React.createElement('strong', { className: 'sd-hero-meta-value' }, fmtInt(totals.workspaces)),
                React.createElement('span', { className: 'sd-hero-meta-sub' }, 'LOCAL DIRS')
              ),
              React.createElement(
                'div',
                { className: 'sd-hero-meta-cell' },
                React.createElement('span', { className: 'sd-hero-meta-label' }, 'ACTIVE / 24H'),
                React.createElement('strong', { className: 'sd-hero-meta-value' }, fmtInt(totals.active24h)),
                React.createElement('span', { className: 'sd-hero-meta-sub sd-hero-meta-sub--alert' }, `RUNNING ${fmtInt(totals.running)}`)
              )
            ),
            React.createElement(
              'div',
              { className: 'sd-hero-controls' },
              React.createElement('span', { className: 'sd-controls-note' }, t('rangeLabel')),
              React.createElement(Segmented, {
                value: range,
                onChange: setRange,
                label: t('rangeAll'),
                options: [
                  { value: '30', label: t('range30') },
                  { value: '7', label: t('range7') },
                  { value: 'all', label: t('rangeAll') },
                ],
              }),
              React.createElement(
                Btn,
                { variant: 'primary', onClick: fetchState.refresh, disabled: fetchState.loading, title: t('refresh') },
                IconRefresh({ size: 13 }),
                fetchState.loading ? t('refreshing') : t('refresh')
              )
            ),
            React.createElement(
              'span',
              { className: 'sd-updated' },
              fetchState.updatedAt ? t('updated', { time: fmtShortDate(fetchState.updatedAt) }) : ''
            )
          )
        ),
        today
          ? React.createElement(
              'section',
              { className: 'sd-today', 'aria-label': '今日概览' },
              React.createElement(
                'div',
                { className: 'sd-today-cell sd-today-lead' },
                React.createElement('span', { className: 'sd-today-kicker' }, 'TODAY'),
                React.createElement('strong', { className: 'sd-today-date' }, today.date ? today.date.slice(5) : '—'),
                React.createElement('span', { className: 'sd-today-live' }, React.createElement('i', null), 'LIVE')
              ),
              React.createElement(
                'div',
                { className: 'sd-today-cell' },
                React.createElement('span', { className: 'sd-today-label' }, 'TOKENS'),
                React.createElement('strong', { className: 'sd-today-value' }, fmtCompact(today.tokens || 0)),
                React.createElement('span', { className: 'sd-today-sub' }, 'LOGGED TODAY')
              ),
              React.createElement(
                'div',
                { className: 'sd-today-cell' },
                React.createElement('span', { className: 'sd-today-label' }, 'EST. COST'),
                React.createElement('strong', { className: 'sd-today-value' }, fmtCny(today.costCny || 0)),
                React.createElement('span', { className: 'sd-today-sub' }, 'PEAK + OFF-PEAK')
              ),
              React.createElement(
                'div',
                { className: 'sd-today-cell' },
                React.createElement('span', { className: 'sd-today-label' }, 'TURNS'),
                React.createElement('strong', { className: 'sd-today-value' }, fmtInt(today.turns || 0)),
                React.createElement('span', { className: 'sd-today-sub' }, `${fmtInt(today.calls || 0)} CALLS`)
              ),
              React.createElement(
                'div',
                { className: 'sd-today-cell' },
                React.createElement('span', { className: 'sd-today-label' }, 'SESSIONS'),
                React.createElement('strong', { className: 'sd-today-value' }, fmtInt(today.sessions || 0)),
                React.createElement('span', { className: 'sd-today-sub' }, 'ACTIVE TODAY')
              )
            )
          : null,
        fetchState.error && !data
          ? React.createElement(ErrorState, { title: t('loadErrorTitle'), text: fetchState.error, onRetry: fetchState.refresh, retryLabel: t('retry') })
          : !data
            ? React.createElement(LoadingState, { text: t('loadingText') })
            : React.createElement(
                React.Fragment,
                null,
                fetchState.error
                  ? React.createElement('div', { className: 'sd-view-note' }, `${t('loadErrorTitle')}: ${fetchState.error}`)
                  : null,
                data.totals && data.totals.tokens && data.totals.tokens.total > 0 && (!data.totals.costCny || (data.daily || []).every((day) => !day.tokens))
                  ? React.createElement('div', { className: 'sd-view-note' }, t('engineStale'))
                  : null,
                React.createElement(
                  'div',
                  { className: 'sd-section-head' },
                  React.createElement('span', null, '02 / READOUT'),
                  React.createElement('span', null, `ALL SESSIONS · ${fmtInt(totals.sessions)}`)
                ),
                React.createElement(KpiRow, { overview: data, t }),
                React.createElement(
                  'div',
                  { className: 'sd-section-head' },
                  React.createElement('span', null, '03 / ACTIVITY'),
                  React.createElement('span', null, `LAST ${fmtInt(daily.length)} DAYS · TURNS / DAY`)
                ),
                React.createElement(OverviewCharts, { overview: data, t }),
                React.createElement(
                  'div',
                  { className: 'sd-section-head' },
                  React.createElement('span', null, '04 / SESSIONS'),
                  React.createElement('span', null, `ALL WORKSPACES · ${fmtInt(totals.workspaces)}`)
                ),
                React.createElement(
                  'div',
                  { className: 'sd-grid' },
                  React.createElement(
                    Card,
                    { title: t('sessionsTitle'), note: t('sessionsNote', { n: fmtInt((data.sessions || []).length) }) },
                    React.createElement(SessionsTable, { sessions: data.sessions || [], t, onSelect })
                  ),
                  React.createElement(
                    Card,
                    {
                      className: 'sd-card--chart',
                      title: t('chartTools'),
                      note: `${fmtCompact((data.tools || []).reduce((sum, tool) => sum + asInt(tool.calls), 0))} CALLS`,
                    },
                    React.createElement(HBarList, {
                      items: (data.tools || []).map((tool) => ({
                        key: tool.name,
                        label: tool.name,
                        value: tool.calls,
                        extra: tool.errors > 0 ? t('toolErrorsShort', { n: tool.errors }) : '',
                      })),
                      limit: 8,
                      emptyLabel: t('chartEmpty'),
                    })
                  )
                ),
                React.createElement(
                  'p',
                  { className: 'sd-sub', style: { marginTop: '14px', fontSize: '11px' } },
                  `${t('sourceLog')} · ${data.pricing ? data.pricing.snapshot : ''} · ${t('kpiCostFoot')}`
                )
              )
      );
    }

    /* ------------------------------------------------------------------ */
    /* 会话明细                                                           */
    /* ------------------------------------------------------------------ */

    function MessageBlock(props) {
      const { role, text, emptyText, t, tone } = props;
      const [expanded, setExpanded] = React.useState(false);
      const content = typeof text === 'string' ? text.trim() : '';
      const long = content.length > 420;

      return React.createElement(
        'div',
        { className: `sd-msg${tone === 'user' ? ' sd-msg--user' : ''}` },
        React.createElement('span', { className: 'sd-msg-role' }, role),
        React.createElement(
          'div',
          { style: { minWidth: 0 } },
          content
            ? React.createElement(
                React.Fragment,
                null,
                React.createElement(
                  'div',
                  {
                    className: `sd-msg-text${tone === 'user' ? ' sd-msg-text--user' : ''}`,
                    'data-clamp': String(long && !expanded),
                  },
                  content
                ),
                long
                  ? React.createElement(
                      'button',
                      { type: 'button', className: 'sd-msg-more', onClick: () => setExpanded((value) => !value) },
                      expanded ? t('collapse') : t('expand')
                    )
                  : null
              )
            : React.createElement('div', { className: 'sd-msg-empty' }, emptyText || t('noResponse'))
        )
      );
    }

    function TurnCard(props) {
      const { turn, t } = props;
      const tokens = turn.tokens || {};
      const toolChips = (turn.tools || []).slice(0, 5);

      return React.createElement(
        'article',
        { className: 'sd-turn' },
        React.createElement(
          'header',
          { className: 'sd-turn-head' },
          React.createElement(
            'span',
            { className: 'sd-turn-when' },
            turn.startTime ? React.createElement('span', { title: fmtDateTime(turn.startTime) }, fmtShortDate(turn.startTime)) : null,
            turn.durationMs ? React.createElement('em', null, fmtDuration(turn.durationMs)) : null
          ),
          React.createElement(
            'span',
            { className: 'sd-turn-metrics' },
            typeof turn.steps === 'number' && turn.steps > 0 ? React.createElement('span', null, `${turn.steps} ${t('detailSteps')}`) : null,
            turn.calls ? React.createElement('span', null, `${turn.calls} calls`) : null,
            turn.retries > 0 ? React.createElement('span', null, `${turn.retries} retries`) : null
          ),
          turn.reason && turn.reason !== 'completed' ? React.createElement(Chip, { tone: 'warn' }, String(turn.reason)) : null,
          React.createElement('span', { className: 'sd-turn-spacer' }),
          turn.tokens && turn.tokens.total > 0
            ? React.createElement(
                'span',
                { className: 'sd-turn-cost', title: `${t('tokensIn')} ${fmtInt(tokens.uncachedInput)} · ${t('tokensCache')} ${fmtInt(tokens.cacheRead)} · ${t('tokensOut')} ${fmtInt(tokens.output)}` },
                React.createElement('b', null, fmtCny(turn.costCny) + (turn.estimated ? '*' : '')),
                React.createElement('span', null, `${fmtCompact(tokens.total)} tokens`)
              )
            : null
        ),
        React.createElement(
          'div',
          { className: 'sd-turn-body' },
          React.createElement(MessageBlock, {
            role: t('roleUser'),
            text: turn.prompt,
            emptyText: turn.outlineOnly ? t('noPrompt') : t('autoTurn'),
            tone: 'user',
            t,
          }),
          React.createElement(MessageBlock, {
            role: t('roleAssistant'),
            text: turn.response,
            emptyText: t('noResponse'),
            t,
          }),
          toolChips.length > 0
            ? React.createElement(
                'div',
                { className: 'sd-turn-foot' },
                toolChips.map((tool) =>
                  React.createElement(
                    Chip,
                    { key: tool.name, tone: tool.errors > 0 ? 'error' : undefined, title: `${tool.name} × ${tool.calls}` },
                    `${tool.name} × ${tool.calls}`
                  )
                ),
                (turn.toolErrors || 0) > 0 ? React.createElement(Chip, { tone: 'error' }, t('toolErrors', { n: turn.toolErrors })) : null,
                turn.models && turn.models.length > 0
                  ? React.createElement(Chip, { tone: 'model' }, turn.models[0].model)
                  : null
              )
            : null
        )
      );
    }

    function TurnTimeline(props) {
      const { turns, t } = props;
      const [limit, setLimit] = React.useState(40);
      const list = Array.isArray(turns) ? turns : [];
      if (list.length === 0) {
        return React.createElement(EmptyState, { title: t('noTurns'), text: t('noTurnsHint') });
      }
      const visible = list.slice(0, limit);
      return React.createElement(
        'div',
        null,
        React.createElement(
          'div',
          { className: 'sd-timeline' },
          visible.map((turn) =>
            React.createElement(
              'div',
              { className: 'sd-tl-item', key: turn.turn },
              React.createElement(
                'div',
                { className: 'sd-tl-rail' },
                React.createElement('span', { className: 'sd-tl-node' }, `#${turn.turn}`),
                React.createElement('span', { className: 'sd-tl-line' })
              ),
              React.createElement(TurnCard, { turn, t })
            )
          )
        ),
        list.length > visible.length
          ? React.createElement(
              'div',
              { style: { display: 'flex', justifyContent: 'center', marginTop: '10px' } },
              React.createElement(Btn, { size: 'sm', onClick: () => setLimit((n) => n + 60) }, t('loadMore'))
            )
          : null,
        React.createElement(
          'div',
          { className: 'sd-card-note', style: { marginTop: '8px', textAlign: 'right' } },
          t('turnsShown', { a: visible.length, b: list.length })
        )
      );
    }

    function DetailMeta(props) {
      const { detail, t } = props;
      const session = detail.session || {};
      const rows = [
        [t('metaWorkspace'), session.workspace || '—'],
        [t('metaPath'), session.workspacePath || session.cwd || '—'],
        [t('metaPreset'), session.preset || '—'],
        [t('metaCreated'), fmtDateTime(session.createdAt)],
        [t('metaLastActive'), fmtDateTime(session.lastActiveAt)],
        [t('metaSource'), detail.source === 'log' ? t('sourceLog') : t('sourceProjection')],
      ];
      if (detail.coverage && detail.coverage.logFile) {
        rows.push([t('metaLogFile'), detail.coverage.logFile]);
      }
      return React.createElement(
        'div',
        { className: 'sd-meta-list' },
        rows.map(([key, value]) =>
          React.createElement(
            'div',
            { className: 'sd-meta-row', key },
            React.createElement('span', { className: 'sd-meta-key' }, key),
            React.createElement('span', { className: 'sd-meta-val', title: String(value) }, String(value))
          )
        )
      );
    }

    function DetailCharts(props) {
      const { detail, t } = props;
      const models = (detail.models || []).map((model, index) => ({
        key: `${model.provider || ''}::${model.model}`,
        label: model.model,
        value: model.tokens,
        extra: fmtCompact(model.tokens),
        color: seriesColor(index),
      }));
      const tools = (detail.tools || []).map((tool) => ({
        key: tool.name,
        label: tool.name,
        value: tool.calls,
        extra: tool.errors > 0 ? t('toolErrorsShort', { n: tool.errors }) : '',
      }));

      return React.createElement(
        React.Fragment,
        null,
        React.createElement(
          Card,
          { className: 'sd-card--chart', title: t('chartModels'), note: 'BY TOKEN' },
          React.createElement(ModelStack, { models: detail.models || [], emptyLabel: t('chartEmpty') })
        ),
        React.createElement(
          'div',
          { className: 'sd-side-card' },
          React.createElement(
            Card,
            { className: 'sd-card--chart', title: t('chartTools'), note: 'BY CALLS' },
            HBarList({ items: tools, limit: 8, emptyLabel: t('chartEmpty') })
          )
        ),
        React.createElement(
          'div',
          { className: 'sd-side-card' },
          React.createElement(Card, { title: t('detailMeta') }, React.createElement(DetailMeta, { detail, t }))
        )
      );
    }

    function SessionDetail(props) {
      const { sessionId, t, onBack, onOpen, uiWorkspace } = props;
      const fetchState = useFetch(`${API_BASE}/session/${encodeURIComponent(sessionId)}`, 0);
      const data = fetchState.data;
      const session = data ? data.session : null;
      const tokens = (data && data.tokens) || {};
      const cacheShare = pctOf(tokens.cacheRead || 0, tokens.total || 0);

      const openSession = () => {
        try {
          if (uiWorkspace && typeof uiWorkspace.openSession === 'function') uiWorkspace.openSession(sessionId);
          else if (onOpen) onOpen(sessionId);
        } catch (error) {
          console.error('[session-dashboard] 打开会话失败', error);
        }
      };

      const stats = data
        ? [
            { label: 'TURNS', value: fmtInt(session.turns) },
            { label: 'STEPS', value: fmtInt(session.steps) },
            { label: 'TOKENS', value: fmtCompact(tokens.total || 0), title: fmtInt(tokens.total) },
            { label: 'TOOL CALLS', value: fmtInt(session.toolCalls) },
            { label: 'TIME', value: fmtDuration(session.durationMs) },
            { label: 'MODELS', value: fmtInt((data.models || []).length) },
          ]
        : [];

      return React.createElement(
        'div',
        { className: 'sd-shell' },
        React.createElement(
          'header',
          { className: 'sd-detail-hero' },
          React.createElement(
            'div',
            { className: 'sd-detail-hero-copy' },
            React.createElement(
              Btn,
              { variant: 'ghost', size: 'sm', onClick: onBack, icon: IconBack({ size: 13 }) },
              t('back')
            ),
            React.createElement(
              'p',
              { className: 'sd-eyebrow' },
              React.createElement('span', { className: 'sd-pulse' }),
              t('sessionReport'),
              React.createElement('span', { className: 'sd-eyebrow-sep' }, '/'),
              React.createElement('span', null, session ? fmtDateTime(session.createdAt) : '')
            ),
            React.createElement('h2', { className: 'sd-detail-title' }, session ? session.title : sessionId),
            session
              ? React.createElement(
                  'div',
                  { className: 'sd-detail-chips' },
                  React.createElement(Chip, { tone: 'model' }, session.model || t('unknownModel')),
                  React.createElement(Chip, null, session.workspace || '—'),
                  session.preset ? React.createElement(Chip, null, session.preset) : null,
                  React.createElement(
                    Chip,
                    { tone: session.status === 'running' ? 'warn' : undefined },
                    React.createElement('i', { className: 'sd-chip-dot', 'data-state': session.status }),
                    (session.status === 'running' ? 'RUNNING' : session.status === 'archived' ? 'ARCHIVED' : 'IDLE')
                  ),
                  session.costEstimated ? React.createElement(Chip, { tone: 'warn' }, t('costEstimate')) : null
                )
              : null
          ),
          React.createElement(
            'div',
            { className: 'sd-detail-hero-side' },
            data
              ? React.createElement(
                  'div',
                  { className: 'sd-score' },
                  React.createElement('span', { className: 'sd-score-label' }, t('detailCost')),
                  React.createElement('strong', { className: 'sd-score-value' }, fmtCny(data.costCny)),
                  React.createElement(
                    'span',
                    { className: 'sd-score-foot' },
                    data.costEstimated ? t('costEstimate') : t('kpiCostFoot')
                  )
                )
              : null,
            React.createElement(
              'div',
              { className: 'sd-detail-actions' },
              React.createElement(
                Btn,
                { onClick: fetchState.refresh, disabled: fetchState.loading, title: t('refresh') },
                IconRefresh({ size: 13 }),
                fetchState.loading ? t('refreshing') : t('refresh')
              ),
              React.createElement(Btn, { onClick: openSession, title: t('openInSession') }, IconOpen({ size: 13 }), t('openInSession'))
            ),
            React.createElement(
              'span',
              { className: 'sd-updated' },
              fetchState.updatedAt ? t('updated', { time: fmtShortDate(fetchState.updatedAt) }) : ''
            )
          )
        ),
        fetchState.error && !data
          ? React.createElement(ErrorState, { title: t('loadErrorTitle'), text: fetchState.error, onRetry: fetchState.refresh, retryLabel: t('retry') })
          : !data
            ? React.createElement(LoadingState, { text: t('loadingText') })
            : React.createElement(
                React.Fragment,
                null,
                React.createElement(
                  'div',
                  { className: 'sd-section-head' },
                  React.createElement('span', null, '01 / SUMMARY'),
                  React.createElement('span', null, 'LOG + PROJECTION')
                ),
                React.createElement(
                  'div',
                  { className: 'sd-statstrip' },
                  stats.map((stat) =>
                    React.createElement(
                      'div',
                      { className: 'sd-stat', key: stat.label },
                      React.createElement('span', { className: 'sd-stat-label' }, stat.label),
                      React.createElement('strong', { className: 'sd-stat-value', title: stat.title }, stat.value)
                    )
                  )
                ),
                React.createElement(
                  'div',
                  { className: 'sd-compose' },
                  React.createElement(
                    'div',
                    { className: 'sd-compose-head' },
                    React.createElement('span', { className: 'sd-compose-title' }, t('tokenComposition')),
                    React.createElement(
                      'span',
                      { className: 'sd-compose-hit' },
                      `${cacheShare.toFixed(1)}% ${t('cacheHit')}`
                    )
                  ),
                  React.createElement(StackedTokens, { tokens, t })
                ),
                data.outlineOnly
                  ? React.createElement(
                      'div',
                      { className: 'sd-view-note' },
                      session.hasLog ? t('engineStale') : t('outlineNote')
                    )
                  : React.createElement('div', { className: 'sd-view-note' }, t('logNote')),
                React.createElement(
                  'div',
                  { className: 'sd-section-head' },
                  React.createElement('span', null, '02 / TIMELINE'),
                  React.createElement('span', null, `${fmtInt((data.turns || []).length)} TURNS`)
                ),
                React.createElement(
                  'div',
                  { className: 'sd-detail-grid' },
                  React.createElement(
                    Card,
                    { className: 'sd-card--timeline', title: t('detailTimeline'), note: t('detailTimelineNote', { n: fmtInt((data.turns || []).length) }) },
                    React.createElement(TurnTimeline, { turns: data.turns || [], t })
                  ),
                  React.createElement('div', { className: 'sd-rail' }, React.createElement(DetailCharts, { detail: data, t }))
                )
              )
      );
    }

    /* ------------------------------------------------------------------ */
    /* 主面板 / 会话内视图                                                 */
    /* ------------------------------------------------------------------ */

    function DashboardPanel(props) {
      const { t, locale, uiWorkspace } = props;
      useLocaleRevision(locale);
      const [selected, setSelected] = React.useState(null);
      return React.createElement(
        'div',
        { className: 'sd-root' },
        selected
          ? React.createElement(SessionDetail, { sessionId: selected, t, uiWorkspace, onBack: () => setSelected(null) })
          : React.createElement(Overview, { t, onSelect: setSelected })
      );
    }

    function SessionView(props) {
      const { t, locale } = props;
      useLocaleRevision(locale);
      const sessionId = typeof props.sessionId === 'string' ? props.sessionId : null;
      const fetchState = useFetch(sessionId ? `${API_BASE}/session/${encodeURIComponent(sessionId)}` : `${API_BASE}/health`, sessionId ? 30000 : 0, { enabled: Boolean(sessionId) });
      const data = fetchState.data;
      const session = data ? data.session : null;

      if (!sessionId) {
        return React.createElement(
          'div',
          { className: 'sd-view sd-root' },
          React.createElement(EmptyState, { title: t('viewEmpty'), text: t('viewEmptyHint') })
        );
      }

      return React.createElement(
        'div',
        { className: 'sd-view sd-root' },
        React.createElement(
          'div',
          { className: 'sd-shell' },
          React.createElement(
            'header',
            { className: 'sd-view-hero' },
            React.createElement(
              'div',
              { className: 'sd-view-hero-copy' },
              React.createElement(
                'p',
                { className: 'sd-eyebrow' },
                React.createElement('span', { className: 'sd-pulse' }),
                t('sessionReport'),
                React.createElement('span', { className: 'sd-eyebrow-sep' }, '/'),
                React.createElement('span', null, session ? fmtDateTime(session.createdAt) : fmtDateTime(Date.now()))
              ),
              React.createElement('h2', { className: 'sd-view-title' }, session ? session.title : t('viewTitle')),
              React.createElement('p', { className: 'sd-sub' }, t('viewSubtitle')),
              session
                ? React.createElement(
                    'div',
                    { className: 'sd-detail-chips' },
                    React.createElement(Chip, { tone: 'model' }, session.model || t('unknownModel')),
                    React.createElement(Chip, null, session.workspace || '—'),
                    React.createElement(
                      Chip,
                      { tone: session.status === 'running' ? 'warn' : undefined },
                      React.createElement('i', { className: 'sd-chip-dot', 'data-state': session.status }),
                      (session.status === 'running' ? 'RUNNING' : session.status === 'archived' ? 'ARCHIVED' : 'IDLE')
                    )
                  )
                : null
            ),
            React.createElement(
              'div',
              { className: 'sd-view-actions' },
              React.createElement(
                Btn,
                { variant: 'primary', size: 'sm', onClick: fetchState.refresh, disabled: fetchState.loading, title: t('refresh') },
                IconRefresh({ size: 12 }),
                fetchState.loading ? t('refreshing') : t('refresh')
              ),
              React.createElement(
                'span',
                { className: 'sd-updated' },
                fetchState.updatedAt ? t('updated', { time: fmtShortDate(fetchState.updatedAt) }) : ''
              )
            )
          ),
          fetchState.error && !data
            ? React.createElement(ErrorState, { title: t('loadErrorTitle'), text: fetchState.error, onRetry: fetchState.refresh, retryLabel: t('retry') })
            : !data
              ? React.createElement(LoadingState, { text: t('loadingText') })
              : React.createElement(
                  React.Fragment,
                  null,
                  React.createElement(
                    'section',
                    { className: 'sd-readout sd-readout--compact', 'aria-label': '本会话指标' },
                    React.createElement(
                      'div',
                      { className: 'sd-readout-cell' },
                      React.createElement('span', { className: 'sd-readout-label' }, 'TURNS'),
                      React.createElement('span', { className: 'sd-readout-value' }, fmtInt(session.turns)),
                      React.createElement('span', { className: 'sd-readout-sub' }, `${fmtInt(session.steps)} steps`)
                    ),
                    React.createElement(
                      'div',
                      { className: 'sd-readout-cell' },
                      React.createElement('span', { className: 'sd-readout-label' }, 'TOKENS'),
                      React.createElement('span', { className: 'sd-readout-value' }, fmtCompact((data.tokens || {}).total || 0)),
                      React.createElement('span', { className: 'sd-readout-sub' }, `${pctOf((data.tokens || {}).cacheRead || 0, (data.tokens || {}).total || 0).toFixed(1)}% cache`)
                    ),
                    React.createElement(
                      'div',
                      { className: 'sd-readout-cell' },
                      React.createElement('span', { className: 'sd-readout-label' }, 'EST. COST'),
                      React.createElement('span', { className: 'sd-readout-value' }, fmtCny(data.costCny)),
                      React.createElement('span', { className: 'sd-readout-sub' }, data.costEstimated ? t('costEstimate') : 'PEAK + OFF-PEAK')
                    ),
                    React.createElement(
                      'div',
                      { className: 'sd-readout-cell' },
                      React.createElement('span', { className: 'sd-readout-label' }, 'TOOL CALLS'),
                      React.createElement('span', { className: 'sd-readout-value' }, fmtCompact(session.toolCalls)),
                      React.createElement('span', { className: 'sd-readout-sub sd-readout-sub--alert' }, `${fmtInt(session.toolErrors)} errors`)
                    )
                  ),
                  React.createElement(
                    'div',
                    { className: 'sd-view-note' },
                    data.outlineOnly ? (session.hasLog ? t('engineStale') : t('outlineNote')) : t('logNote')
                  ),
                  React.createElement(
                    'div',
                    { className: 'sd-detail-grid' },
                    React.createElement(
                      Card,
                      { className: 'sd-card--timeline', title: t('detailTimeline'), note: t('detailTimelineNote', { n: fmtInt((data.turns || []).length) }) },
                      React.createElement(TurnTimeline, { turns: data.turns || [], t })
                    ),
                    React.createElement(
                      'div',
                      { className: 'sd-rail' },
                      React.createElement(
                        Card,
                        { className: 'sd-card--chart', title: t('chartModels'), note: 'BY TOKEN' },
                        React.createElement(ModelStack, { models: data.models || [], emptyLabel: t('chartEmpty') })
                      ),
                      React.createElement(
                        'div',
                        { className: 'sd-side-card' },
                        React.createElement(
                          Card,
                          { className: 'sd-card--chart', title: t('chartTools'), note: 'BY CALLS' },
                          React.createElement(HBarList, {
                            items: (data.tools || []).map((tool) => ({ key: tool.name, label: tool.name, value: tool.calls, extra: tool.errors > 0 ? t('toolErrorsShort', { n: tool.errors }) : '' })),
                            limit: 7,
                            emptyLabel: t('chartEmpty'),
                          })
                        )
                      )
                    )
                  )
                )
        )
      );
    }

    /* ------------------------------------------------------------------ */
    /* 插件入口                                                           */
    /* ------------------------------------------------------------------ */

    const inject = ['slots'];

    function injectStyles() {
      if (typeof document === 'undefined') return () => {};
      if (document.getElementById(STYLE_ID)) return () => {};
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.setAttribute('data-dsh-session-dashboard-style', '');
      style.textContent = CSS;
      document.head.appendChild(style);
      return () => {
        if (style.isConnected) style.remove();
      };
    }

    function apply(ctx) {
      const locale = typeof ctx.get === 'function' ? ctx.get('locale') : undefined;
      const uiWorkspace = typeof ctx.get === 'function' ? ctx.get('uiWorkspace') : undefined;

      let translate = (key, vars) => interpolate(DICT.zh[key] || key, vars);
      if (locale) {
        const disposers = [];
        try {
          if (typeof locale.register === 'function') {
            disposers.push(locale.register(LOCALE_NS, 'zh', DICT.zh));
            disposers.push(locale.register(LOCALE_NS, 'en', DICT.en));
          }
          if (typeof locale.bind === 'function') {
            const bound = locale.bind(LOCALE_NS);
            translate = (key, vars) => {
              const value = bound(key);
              return interpolate(value && value !== key ? value : DICT.zh[key] || key, vars);
            };
          }
        } catch (error) {
          console.warn('[session-dashboard] 文案注册失败，使用内置中文', error);
        }
        if (disposers.length > 0) {
          ctx.effect(
            () => () => {
              for (const dispose of disposers) {
                try {
                  dispose();
                } catch {
                  /* 已卸载 */
                }
              }
            },
            'session-dashboard: locale'
          );
        }
      }

      const removeStyles = injectStyles();
      ctx.effect(() => () => removeStyles(), 'session-dashboard: styles');

      ctx.slots.inject('sidebar.panellist', () =>
        ctx.slots.register(
          { name: 'sidebar.panellist', id: PANEL_ID, order: 5, label: () => translate('panelLabel') },
          IconDashboard
        )
      );

      ctx.slots.inject('main', () =>
        ctx.slots.register({ name: 'main', key: PANEL_ID }, () =>
          React.createElement(DashboardPanel, { t: translate, locale, uiWorkspace })
        )
      );

      ctx.slots.inject('conversation.view', () =>
        ctx.slots.register(
          { name: 'conversation.view', id: VIEW_ID, order: 45, label: () => translate('viewLabel') },
          (slotProps) => React.createElement(SessionView, { ...slotProps, t: translate, locale })
        )
      );

      ctx.effect(() => {
        window.__DSH_SESSION_DASHBOARD__ = {
          panelId: PANEL_ID,
          viewId: VIEW_ID,
          apiBase: API_BASE,
          components: {
            DashboardPanel,
            Overview,
            KpiRow,
            OverviewCharts,
            SessionsTable,
            SessionDetail,
            SessionView,
            TurnCard,
            TurnTimeline,
            Donut,
            ModelStack,
            BarsChart,
            AreaChart,
            HBarList,
            MessageBlock,
          },
          open: () => {
            try {
              const layout = typeof ctx.get === 'function' ? ctx.get('layout') : undefined;
              if (layout && typeof layout.selectPanel === 'function') layout.selectPanel(PANEL_ID);
            } catch {
              /* 忽略 */
            }
          },
        };
        return () => {
          delete window.__DSH_SESSION_DASHBOARD__;
        };
      }, 'session-dashboard: automation hook');
    }

    exports.apply = apply;
    exports.inject = inject;

    return module.exports;
  },
});
