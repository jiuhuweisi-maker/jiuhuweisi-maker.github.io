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
  const closeBtn = modal.querySelector<HTMLElement>('.tip-modal__close');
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
    if (card) card.scrollTop = 0;
    // 等一帧，确保 display 生效后焦点落在关闭按钮上
    window.requestAnimationFrame(() => closeBtn?.focus({ preventScroll: true }));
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
}
