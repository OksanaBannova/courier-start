(() => {
  const id = Number(window.SITE_CONFIG?.metrikaId);
  if (!Number.isSafeInteger(id) || id <= 0) return;
  const key = 'courier-start-analytics-v1';
  let enabled = false;
  const read = () => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = value => { try { localStorage.setItem(key, value); } catch {} };
  function start() {
    if (enabled) return;
    enabled = true;
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    const script = document.createElement('script');
    script.src = 'https://mc.yandex.ru/metrika/tag.js'; script.async = true;
    document.head.append(script);
    window.ym(id, 'init', {clickmap:false, trackLinks:false, accurateTrackBounce:true, webvisor:false});
  }
  window.siteAnalyticsAllowed = () => enabled;
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'analytics-title');
  dialog.innerHTML = '<h2 id="analytics-title">Статистика посещений</h2><p>С вашего разрешения Яндекс Метрика будет собирать технические сведения о посещении: просмотренные страницы, данные браузера и устройства, идентификаторы cookie и переходы по кнопкам регистрации. Вебвизор и запись действий в полях не используются. Выбор можно изменить внизу сайта.</p><p><a href="https://yandex.ru/support/metrica/ru/code/data-collected" target="_blank" rel="noopener noreferrer">Какие данные собирает Метрика</a> · <a href="https://yandex.ru/legal/confidential/" target="_blank" rel="noopener noreferrer">Политика Яндекса</a></p><div class="analytics-actions"><button type="button" data-choice="yes">Разрешить статистику</button><button type="button" data-choice="no">Без статистики</button></div>';
  document.body.append(dialog);
  const settings = document.createElement('button');settings.type='button';settings.textContent='Настройки статистики';settings.className='analytics-settings';document.querySelector('footer').append(settings);
  settings.addEventListener('click',()=>dialog.showModal());
  dialog.querySelectorAll('[data-choice]').forEach(button=>button.addEventListener('click',()=>{const yes=button.dataset.choice==='yes';save(yes?'yes':'no');dialog.close();if(yes)start();else if(enabled)location.reload();}));
  dialog.addEventListener('cancel',()=>save('no'));
  if(read()==='yes')start();else if(read()!=='no')dialog.showModal();
})();
