(function prepareDuoduoRuntime() {
  if (!('serviceWorker' in navigator)) {
    window.__duoduoSWReady = Promise.resolve(false);
    return;
  }

  const messages = [
    [0, '首次打开正在准备计算引擎…'],
    [3500, '正在下载并校验计算内核（首次约需10秒）…'],
    [8000, '正在启动投资测算公式…'],
    [14000, '即将完成，请保持网络连接…']
  ];
  for (const [delay, text] of messages) {
    setTimeout(() => {
      const node = document.querySelector('.boot-text');
      if (node && node.textContent.includes('计算')) node.textContent = text;
    }, delay);
  }

  window.__duoduoSWReady = navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).then(registration => { registration.update().catch(() => {}); return registration; }).catch(() => null)
    .then(registration => registration ? navigator.serviceWorker.ready : false)
    .then(registration => registration ? new Promise((resolve, reject) => {
      if (navigator.serviceWorker.controller) return resolve(true);
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        resolve(true);
      };
      navigator.serviceWorker.addEventListener('controllerchange', done, { once: true });
      const timer = setTimeout(() => {
        if (!navigator.serviceWorker.controller) {
          settled = true;
          resolve(false);
        }
      }, 20000);
      const clear = () => { clearTimeout(timer); resolve(true); };
      if (navigator.serviceWorker.controller) clear();
    }) : false).catch(() => false);
})();
