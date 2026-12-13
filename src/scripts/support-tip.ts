/**
 * Bistro's Tavern V1.8 — 「请作者喝酒」收款码弹窗
 *
 * 交互：按钮打开；右上角 ×、点击遮罩、ESC 关闭；打开时锁定背景滚动；
 * 焦点移入弹窗并在 Tab / Shift+Tab 间循环，关闭后还原到触发按钮。
 * 纯原生，无依赖；与站内其它脚本互不干扰。
 */

export function initSupportTip(): void {
  const modal = document.getElementById('tip-modal');
  const opener = document.querySelector<HTMLElement>('[data-tip-open]');
  if (!modal || !opener) return;

  const card = modal.querySelector<HTMLElement>('.tip-modal__card');
  let open = false;
  let lastFocus: HTMLElement | null = null;

  const lockScroll = (on: boolean) => {
    if (on) {
      // 补偿滚动条宽度，避免打开时页面横向跳动
      const gap = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.setProperty('--tip-sb', `${Math.max(0, gap)}px`);
      document.body.classList.add('is-tip-open');
    } else {
      document.body.classList.remove('is-tip-open');
      document.body.style.removeProperty('--tip-sb');
    }
  };

  const show = () => {
    if (open) return;
    open = true;
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modal.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    lockScroll(true);
    if (card) {
      card.scrollTop = 0;
      // 聚焦对话框容器而非关闭按钮：读屏会播报标题，也不会一打开就显示按钮焦点框
      card.focus({ preventScroll: true });
      if (document.activeElement !== card) {
        window.requestAnimationFrame(() => card.focus({ preventScroll: true }));
      }
    }
  };

  const hide = () => {
    if (!open) return;
    open = false;
    modal.hidden = true;
    opener.setAttribute('aria-expanded', 'false');
    lockScroll(false);
    // 还原焦点；触发点不是可聚焦元素时退回按钮，避免焦点留在隐藏的弹窗里
    const back =
      lastFocus && lastFocus !== document.body && lastFocus.isConnected ? lastFocus : opener;
    back.focus({ preventScroll: true });
  };

  opener.addEventListener('click', show);

  modal.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('[data-tip-close]')) hide();
  });

  document.addEventListener('keydown', (event) => {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      hide();
      return;
    }
    if (event.key !== 'Tab' || !card) return;
    // 焦点循环，避免 Tab 跑到背景页面
    const focusables = card.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // 触屏从遮罩滑动不应带动背景
  modal.querySelector('.tip-modal__scrim')?.addEventListener('touchmove', (event) => {
    event.preventDefault();
  }, { passive: false });

  /**
   * 分享链接直达：?sponsor=1 或 #sponsor
   * 先滚到按钮（保留「店主档案」上下文），等滚动到位再打开弹窗，
   * 最后清掉 URL 标识，避免刷新重复弹出。只删自己的参数，其余原样保留。
   */
  const cleanSponsorUrl = () => {
    try {
      const url = new URL(window.location.href);
      let dirty = false;
      if (url.searchParams.get('sponsor') === '1') {
        url.searchParams.delete('sponsor');
        dirty = true;
      }
      if (url.hash === '#sponsor') {
        url.hash = '';
        dirty = true;
      }
      if (dirty) {
        window.history.replaceState(
          window.history.state,
          '',
          `${url.pathname}${url.search}${url.hash}`
        );
      }
    } catch {
      // 极老浏览器或受限环境不支持 URL 构造时，静默跳过，不影响弹窗
    }
  };

  const fromUrl = () => {
    const url = new URL(window.location.href);
    const wanted = url.searchParams.get('sponsor') === '1' || url.hash === '#sponsor';
    if (!wanted) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      opener.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      window.setTimeout(() => {
        // 图片/字体加载后页面会变高，滚动目标可能早已跑出视口；打开前校正一次
        const box = opener.getBoundingClientRect();
        if (box.bottom < 0 || box.top > window.innerHeight) {
          opener.scrollIntoView({ behavior: 'auto', block: 'center' });
        }
        show();
        cleanSponsorUrl();
      }, reduce ? 120 : 500);
    };

    // 等整页资源加载完再定位，避免头图撑高后按钮位置整体下移；
    // 最多等 1.2s，不让卡住的第三方资源拖住弹窗。
    if (document.readyState === 'complete') start();
    else {
      window.addEventListener('load', start, { once: true });
      window.setTimeout(start, 1200);
    }
  };

  fromUrl();
}
