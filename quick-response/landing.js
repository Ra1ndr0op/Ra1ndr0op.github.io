(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('#themeToggle');
  const nav = document.querySelector('#primaryNav');
  const menuButton = document.querySelector('#menuToggle');
  const form = document.querySelector('#demoForm');
  const status = document.querySelector('#formStatus');

  document.documentElement.classList.add('has-js');
  document.querySelector('#currentYear').textContent = new Date().getFullYear();

  let savedTheme = '';
  try { savedTheme = localStorage.getItem('qr-site-theme') || ''; } catch { /* Storage may be disabled. */ }
  if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;

  function updateThemeLabel() {
    const dark = root.dataset.theme === 'dark';
    themeButton.title = dark ? '切换浅色模式' : '切换深色模式';
    themeButton.setAttribute('aria-label', themeButton.title);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(root).getPropertyValue('--page').trim());
  }
  updateThemeLabel();
  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('qr-site-theme', root.dataset.theme); } catch { /* Theme still applies for this visit. */ }
    updateThemeLabel();
  });

  const header = document.querySelector('.site-header');
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map((link) => document.querySelector(link.hash));
  const demoSection = document.querySelector('#demo');
  const heroApply = document.querySelector('.hero-apply');
  const compact = matchMedia('(max-width: 840px)');
  function updateNavigation() {
    header.classList.toggle('pinned', window.scrollY > 4 || nav.classList.contains('is-open'));
    header.classList.toggle('show-apply', !compact.matches && heroApply.getBoundingClientRect().top < header.offsetHeight);
    const edge = header.offsetHeight + 32;
    const active = sections.findLastIndex((section) => section.getBoundingClientRect().top <= edge);
    links.forEach((link, index) => {
      if (index === active && demoSection.getBoundingClientRect().top > edge) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateNavigation, { passive: true });
  window.addEventListener('resize', updateNavigation);
  updateNavigation();

  const examples = {
    billing: {
      title: '账单争议', agent: '账单助手', scenario: '账单与售后',
      question: '订阅重复扣费了，可以退款吗？',
      answer: '我会请人工客服核对支付记录，再确认能否退款。',
      source: '重复扣费处理规范',
      excerpt: '先核对支付记录与订单状态。涉及账户核验或退款执行时，由人工按授权流程处理。',
      next: '需人工核验', nextDetail: '客服需核对订单与支付记录，确认是否重复扣费。只有获得授权的人员可以处理退款。',
    },
    policy: {
      title: '知识问答', agent: '知识助手', scenario: '知识库问答',
      question: '知识库可以上传哪些文件？',
      answer: '可以上传 TXT、Markdown、JSON、可搜索的 PDF 和 DOCX 文件。',
      source: '知识库接入说明',
      excerpt: '知识库支持 TXT、Markdown、JSON、可搜索 PDF 与 DOCX。上传仍受文件大小、页数和文本长度限制。',
      next: '核对后可回复', nextDetail: '客服可对照文档确认格式。若客户上传失败，还需核对文件大小、页数和文本长度。',
    },
    missing: {
      title: '知识不足', agent: '通用助手', scenario: '其他客服场景',
      question: '上周的特殊折扣，能再延长一个月吗？',
      answer: '这项折扣能否延期，需要请业务人员确认后再答复你。',
      source: '', excerpt: '现有政策只说明常规折扣的期限，没有这项特殊折扣的延期规则，不能据此承诺延期。',
      next: '需人工确认', nextDetail: '请负责折扣审批的同事确认适用条件，再向客户答复。后续可将核准的规则补入知识库。',
    },
  };
  const tabs = [...document.querySelectorAll('[data-example]')];
  const panel = document.querySelector('#recordPanel');
  const evidence = document.querySelector('#recordEvidence');
  const decision = document.querySelector('#decision');
  const exchange = document.querySelector('.exchange');
  let current = examples.billing;

  function selectExample(tab) {
    current = examples[tab.dataset.example];
    for (const item of tabs) {
      item.setAttribute('aria-selected', String(item === tab));
      item.tabIndex = item === tab ? 0 : -1;
    }
    panel.setAttribute('aria-labelledby', tab.id);
    evidence.open = decision.open = false;
    evidence.classList.toggle('unmatched', !current.source);
    decision.classList.toggle('standard', tab.dataset.example === 'policy');
    const fields = {
      recordTitle: current.title, recordLabel: current.title, recordAgent: current.agent,
      recordQuestion: current.question, recordAnswer: current.answer, recordExcerpt: current.excerpt,
      recordSource: current.source || '未匹配到适用资料',
      recordSourceDetail: current.source ? '查看知识库原文' : '为什么需要人工确认？',
      recordNext: current.next, recordNextDetail: current.nextDetail,
    };
    for (const [id, value] of Object.entries(fields)) document.getElementById(id).textContent = value;
    exchange.classList.remove('replay');
    requestAnimationFrame(() => exchange.classList.add('replay'));
  }

  function orientTabs() {
    document.querySelector('.scenarios').setAttribute('aria-orientation', compact.matches ? 'horizontal' : 'vertical');
    setMenuOpen(false);
  }
  compact.addEventListener('change', orientTabs);
  orientTabs();
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectExample(tab));
    tab.addEventListener('keydown', (event) => {
      const offset = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
      if (!(event.key in offset) && !['Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1
        : (index + tabs.length + offset[event.key]) % tabs.length;
      selectExample(tabs[next]);
      tabs[next].focus();
    });
  });

  const draft = document.querySelector('#draft');
  document.querySelector('#useExample').addEventListener('click', () => {
    draft.value = current.question;
    draft.focus();
  });
  document.querySelector('#draftForm').addEventListener('submit', (event) => {
    event.preventDefault();
    if (!draft.value.trim()) {
      location.assign(event.currentTarget.action);
      return;
    }
    try {
      sessionStorage.setItem('qr-workbench-draft', draft.value.trim());
      location.assign(event.currentTarget.action + '#draft');
    } catch {
      document.querySelector('#draftHint').textContent = '浏览器禁用了存储，请复制后进入工作台。';
      draft.select();
    }
  });

  const costForm = document.querySelector('#costForm');
  const costOutput = document.querySelector('#costResult');
  const costExplanation = document.querySelector('#costExplanation');
  const money = new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' });
  const costFields = [...costForm.querySelectorAll('input')];
  function updateCost() {
    const invalid = costFields.find(({ validity }) => validity.badInput || (!validity.valid && !validity.valueMissing));
    if (invalid) {
      costOutput.textContent = '请检查输入';
      const format = invalid.step === '1' ? '整数' : invalid.step === 'any' ? '数值' : '金额（最多两位小数）';
      costExplanation.textContent = invalid.labels[0].textContent + '，请填入 0 至 ' + invalid.max + ' 之间的' + format + '。';
      return;
    }
    if (costFields.some((field) => !field.value)) {
      costOutput.textContent = '待填写';
      costExplanation.textContent = '填完五项数据，即可比较节省的工时价值与每月费用。';
      return;
    }
    const { cases, baseline, review, hourly, fees } = Object.fromEntries(new FormData(costForm));
    const net = cases * (baseline - review) / 60 * hourly - fees;
    const cents = Math.sign(net) * Math.round(Math.abs(net) * 100);
    costOutput.textContent = money.format(cents === 0 ? 0 : cents / 100);
    costExplanation.textContent = cents === 0 ? '按分计，节省的工时价值与每月费用持平。'
      : cents > 0 ? '估算节省的工时价值高于每月费用。' : '估算节省的工时价值未覆盖每月费用。';
  }
  costForm.addEventListener('input', updateCost);
  costForm.addEventListener('change', updateCost);
  costForm.addEventListener('submit', (event) => event.preventDefault());

  document.querySelector('#downloadChecklist')?.addEventListener('click', () => {
    const rows = [
      ['检查项', '建议核验方式', '建议留存证据', '双方确认阈值', '负责人', '结果'],
      ['问题范围', '明确纳入与转人工的问题', '脱敏样本和升级规则', '', '', ''],
      ['回答质量', '业务人员复核答案和引用', '固定样本、判定规则、失败个案', '', '', ''],
      ['服务效率', '对照人工处理基线', '响应时间和评估周期', '', '', ''],
      ['人工接管', '检查应转人工的个案是否交接', '接管记录和漏转个案', '', '', ''],
      ['完整成本', '合并模型、服务、维护和复核费用', '用量记录、费用账单、成本测算', '', '', ''],
      ['停止与扩展', '试点开始前由双方确认决策条件', '验收会议纪要和后续决定', '', '', ''],
    ];
    const csv = '\uFEFF' + rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'quick-response-pilot-acceptance-checklist.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  function setMenuOpen(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.title = open ? '关闭导航' : '打开导航';
    menuButton.setAttribute('aria-label', menuButton.title);
    nav.classList.toggle('is-open', open);
    updateNavigation();
  }
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    setMenuOpen(open);
    if (open) nav.querySelector('a').focus();
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  function dismissMenu(event) {
    if (nav.classList.contains('is-open') && !nav.contains(event.target) && !menuButton.contains(event.target)) {
      setMenuOpen(false);
    }
  }
  document.addEventListener('click', dismissMenu);
  document.addEventListener('focusin', dismissMenu);

  const confirmPanel = document.querySelector('#confirmation');
  const submit = form.querySelector('[type="submit"]');
  const submitLabel = submit.querySelector('span');
  submit.disabled = false;
  function showForm() {
    form.hidden = false;
    confirmPanel.hidden = true;
  }
  document.querySelector('#anotherRequest').addEventListener('click', () => {
    showForm();
    form.elements.namedItem('name').focus();
  });
  document.querySelector('#applyExample').addEventListener('click', () => {
    showForm();
    form.elements.scenario.value = current.scenario;
  });

  function revealResult(element) {
    element.focus({ preventScroll: true });
    element.scrollIntoView({ block: 'center' });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    status.textContent = '';
    const values = new FormData(form);
    const payload = Object.fromEntries([...values].map(([key, value]) => [key, value.trim()]));
    payload.consent = values.has('consent');
    if (!form.reportValidity()) return;
    const invalid = ['name', 'company'].find((key) => payload[key].length < 2);
    if (invalid || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.email)) {
      const field = form.elements.namedItem(invalid || 'email');
      field.setCustomValidity(invalid ? '请至少填写两个有效字符。' : '请填写完整的工作邮箱。');
      field.reportValidity();
      field.setCustomValidity('');
      return;
    }
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    submitLabel.textContent = '正在提交…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    let failure = '暂时无法确认申请是否已收到。内容已保留，请检查网络后重试。';
    try {
      const response = await fetch('/api/quick-response-demo', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload), signal: controller.signal,
      });
      if (response.status === 400 || response.status === 422) failure = '申请信息有误，请检查称呼、公司和工作邮箱后重试。';
      else if (response.status === 429) failure = '提交过于频繁，填写内容已保留，请稍后重试。';
      else if (!response.ok) failure = '申请服务暂不可用，填写内容已保留，请稍后重试。';
      if (response.status !== 201) throw new Error('Submission failed');
      form.reset();
      form.hidden = true;
      confirmPanel.hidden = false;
      revealResult(confirmPanel);
    } catch {
      status.textContent = failure;
      revealResult(status);
    } finally {
      clearTimeout(timeout);
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
      submitLabel.textContent = form.hidden ? '提交场景评估' : '重新提交';
    }
  });
})();
