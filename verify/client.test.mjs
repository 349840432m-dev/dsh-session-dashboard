/**
 * 客户端产物冒烟测试：用最小 React/DOM 桩执行 lib/client.js 的 apply 与主要组件，
 * 确认模块格式、插槽注册、locale 注册与渲染路径不抛异常。
 *
 * 说明：这不是浏览器 E2E，只覆盖「模块能加载、组件能渲染出元素树」。
 */

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { DashboardEngine } from '../lib/engine/index.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CLIENT_FILE = path.join(ROOT, 'lib/client.js');

/* ------------------------------------------------------------------ */
/* 最小 React                                                         */
/* ------------------------------------------------------------------ */

function makeReact() {
  const Fragment = Symbol('Fragment');
  let hooks = [];
  let cursor = 0;
  const textOut = [];

  function createElement(type, props, ...children) {
    return { __el: true, type, props: { ...(props || {}), children: children.length <= 1 ? children[0] : children } };
  }
  function useState(initial) {
    const index = cursor++;
    if (!(index in hooks)) hooks[index] = typeof initial === 'function' ? initial() : initial;
    return [hooks[index], () => {}];
  }
  function useReducer(reducer, initial) {
    const index = cursor++;
    if (!(index in hooks)) hooks[index] = initial;
    return [hooks[index], () => {}];
  }
  function useEffect() {
    cursor += 1;
  }
  function useMemo(fn) {
    cursor += 1;
    return fn();
  }
  function useRef(initial) {
    const index = cursor++;
    if (!(index in hooks)) hooks[index] = { current: initial };
    return hooks[index];
  }

  function walk(node) {
    if (node === null || node === undefined || node === false || node === true) return;
    if (typeof node === 'string' || typeof node === 'number') {
      textOut.push(String(node));
      return;
    }
    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }
    if (!node.__el) return;
    if (node.type === Fragment) {
      walk(node.props.children);
      return;
    }
    if (typeof node.type === 'function') {
      const savedHooks = hooks;
      const savedCursor = cursor;
      hooks = [];
      cursor = 0;
      let rendered;
      try {
        rendered = node.type(node.props);
      } finally {
        hooks = savedHooks;
        cursor = savedCursor;
      }
      walk(rendered);
      return;
    }
    walk(node.props.children);
  }

  return {
    React: {
      createElement,
      Fragment,
      useState,
      useReducer,
      useEffect,
      useMemo,
      useRef,
      useCallback: (fn) => fn,
      memo: (component) => component,
    },
    render(component, props) {
      textOut.length = 0;
      hooks = [];
      cursor = 0;
      walk(component(props));
      return textOut.join(' ');
    },
    textOut,
  };
}

/* ------------------------------------------------------------------ */
/* 最小 DOM / loader                                                  */
/* ------------------------------------------------------------------ */

function makeDom() {
  const styleTags = [];
  return {
    styleTags,
    document: {
      getElementById(id) {
        return styleTags.find((tag) => tag.id === id) || null;
      },
      createElement() {
        const el = {
          id: '',
          textContent: '',
          isConnected: true,
          setAttribute() {},
          remove() {
            el.isConnected = false;
          },
        };
        return el;
      },
      head: {
        appendChild(el) {
          styleTags.push(el);
        },
      },
    },
  };
}

async function loadModule() {
  const bundle = await readFile(CLIENT_FILE, 'utf8');
  let captured = null;
  const window = {
    __ModuleLoader__: {
      load(definition) {
        captured = definition;
      },
    },
  };
  const { React } = makeReact();
  const sandboxRequire = (name) => {
    if (name === 'react') return React;
    throw new Error(`unexpected require: ${name}`);
  };
  const fn = new Function('window', 'document', 'console', bundle);
  const dom = makeDom();
  fn(window, dom.document, console);
  assert.ok(captured, 'bundle did not call window.__ModuleLoader__.load');
  const moduleExports = captured.factory(sandboxRequire);
  return { captured, moduleExports, window, dom };
}

function makeLocale() {
  const dicts = new Map();
  return {
    dicts,
    register(namespace, locale, dict) {
      if (dicts.has(locale)) throw new Error(`duplicate locale ${locale}`);
      dicts.set(locale, dict);
      return () => dicts.delete(locale);
    },
    bind() {
      return (key) => (dicts.get('zh') || {})[key] || key;
    },
    getLocale() {
      return { active: 'zh', locales: [], revision: 1 };
    },
    subscribe() {
      return () => {};
    },
  };
}

/* ------------------------------------------------------------------ */
/* 测试                                                               */
/* ------------------------------------------------------------------ */

const { captured, moduleExports, window } = await loadModule();
assert.equal(captured.id, 'dsh-session-dashboard', 'module id must equal package name');
assert.equal(typeof moduleExports.apply, 'function', 'exports.apply must be a function');
assert.deepEqual(moduleExports.inject, ['slots'], 'exports.inject must declare slots');

const registrations = [];
const effects = [];
const locale = makeLocale();
const ctx = {
  get(name) {
    return name === 'locale' ? locale : undefined;
  },
  effect(fn, label) {
    const dispose = fn();
    effects.push({ label, dispose });
    return dispose;
  },
  logger: { info() {}, warn() {}, error() {} },
  slots: {
    inject(key, callback) {
      callback();
      return () => {};
    },
    register(options, component) {
      registrations.push({ options, component });
      return () => {};
    },
  },
};

moduleExports.apply(ctx);

assert.equal(registrations.length, 3, 'expected three slot registrations');
const sidebar = registrations.find((r) => r.options.name === 'sidebar.panellist');
assert.ok(sidebar && sidebar.options.id === 'session-dashboard', 'sidebar entry registered');
assert.equal(sidebar.options.label(), '会话仪表盘');
const main = registrations.find((r) => r.options.name === 'main');
assert.ok(main && main.options.key === 'session-dashboard', 'main panel registered');
const view = registrations.find((r) => r.options.name === 'conversation.view');
assert.ok(view && view.options.id === 'session-dashboard-view', 'conversation view registered');
assert.equal(view.options.label(), '仪表盘');
assert.ok(window.__DSH_SESSION_DASHBOARD__, 'automation hook installed');
assert.ok(window.__DSH_SESSION_DASHBOARD__.components, 'components exposed for smoke test');

const components = window.__DSH_SESSION_DASHBOARD__.components;
const renderer = makeReact();

/* 真实数据夹具 */
const engine = new DashboardEngine({
  dataRoot: process.env.DSH_HOME || path.join(process.env.HOME || '', '.dsh'),
  cacheDir: path.join(ROOT, 'data'),
  version: 'verify',
});
let overview = null;
let detail = null;
try {
  overview = await engine.overview({ rangeDays: 30 });
  const sample = (overview.sessions || []).find((s) => s.hasLog) || (overview.sessions || [])[0];
  if (sample) detail = await engine.detail(sample.id);
} finally {
  engine.dispose();
}

const t = (key, vars) => {
  const dict = locale.dicts.get('zh') || {};
  let value = dict[key] || key;
  if (vars) value = String(value).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  return value;
};

function renderComponent(name, props) {
  const component = components[name];
  assert.equal(typeof component, 'function', `missing component ${name}`);
  const text = renderer.render(component, props);
  assert.ok(text.length > 0, `${name} rendered no text`);
  return text;
}

if (overview) {
  const header = renderComponent('OverviewCharts', { overview, t });
  assert.match(header, /模型构成|工具使用/, 'charts render titles');
  const table = renderComponent('SessionsTable', { sessions: overview.sessions.slice(0, 6), t, onSelect() {} });
  assert.match(table, /全部分话|全部会话|会话/, 'table renders session header');
  assert.match(table, /显示/, 'table renders count footer');

  if (detail && detail.turns.length > 0) {
    const timeline = renderComponent('TurnTimeline', { turns: detail.turns.slice(0, 3), t });
    assert.match(timeline, /#\d+/, 'turn cards render index');
    const card = renderComponent('TurnCard', { turn: detail.turns[0], t });
    assert.match(card, /用户|自动轮次|无用户输入/, 'turn card renders prompt area');
  }
  const kpis = renderComponent('KpiRow', { overview, t });
  assert.match(kpis, /SESSIONS|TURNS|TOKENS/, 'kpi row renders labels');
  const bars = renderComponent('BarsChart', { daily: overview.daily, t });
  assert.match(bars, /svg|chart|/, 'bars chart renders');
  const modelStack = renderComponent('ModelStack', { models: overview.models, t });
  assert.match(modelStack, /%/, 'model stack legend renders share');
} else {
  console.warn('[client.test] 没有本机会话数据，跳过数据渲染断言');
  const loading = renderComponent('DashboardPanel', { t, locale });
  assert.match(loading, /会话仪表盘/, 'loading panel renders title');
}

// 清理副作用（style / automation hook）
for (const effect of effects) {
  try {
    if (typeof effect.dispose === 'function') effect.dispose();
  } catch {
    /* ignore */
  }
}
assert.equal(window.__DSH_SESSION_DASHBOARD__, undefined, 'automation hook cleaned up');

console.log('[client.test] PASS');
