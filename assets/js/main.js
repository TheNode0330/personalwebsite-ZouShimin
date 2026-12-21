document.documentElement.classList.add('js');

(() => {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const navLinks = nav ? nav.querySelectorAll('a') : [];

  if (menuToggle && nav) {
    const setMenu = (open) => {
      body.classList.toggle('menu-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? '关闭' : '菜单';
    };
    menuToggle.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
    navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenu(false);
    });
  }

  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  const photoBlock = document.querySelector('.offscreen');
  if (photoBlock && 'IntersectionObserver' in window) {
    const photoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-inview', entry.isIntersecting);
      });
    }, { threshold: 0.22 });
    photoObserver.observe(photoBlock);
  } else if (photoBlock) {
    photoBlock.classList.add('is-inview');
  }

  const lifeBlock = document.querySelector('[data-life-images]');
  const isEditing = new URLSearchParams(location.search).get('edit') === '1';
  if (lifeBlock && !isEditing) {
    const lifeImages = JSON.parse(lifeBlock.dataset.lifeImages || '[]');
    const lifeImage = lifeBlock.querySelector('img');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lifeImages.length > 1 && lifeImage && !reduceMotion) {
      let lifeIndex = 0;
      window.setInterval(() => {
        lifeIndex = (lifeIndex + 1) % lifeImages.length;
        const next = lifeImages[lifeIndex];
        lifeImage.style.opacity = '0';
        window.setTimeout(() => {
          lifeImage.src = next.src;
          lifeImage.alt = next.alt;
          if (next.position) lifeImage.style.objectPosition = next.position;
          const show = () => { lifeImage.style.opacity = ''; };
          if (lifeImage.decode) lifeImage.decode().then(show).catch(show);
          else show();
        }, 420);
      }, 5200);
    }
  }

  const lightbox = document.querySelector('#photo-lightbox');
  if (lightbox) {
    const lightboxImage = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxCounter = lightbox.querySelector('.lightbox-counter');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    const lightboxPrev = lightbox.querySelector('.lightbox-prev');
    const lightboxNext = lightbox.querySelector('.lightbox-next');
    const triggers = Array.from(document.querySelectorAll('[data-lightbox]'));
    const groups = new Map();
    triggers.forEach((el) => {
      const key = el.dataset.lightbox;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({
        src: el.dataset.src,
        caption: el.dataset.caption || '',
        el,
      });
    });
    let currentItems = [];
    let currentIndex = 0;
    const renderLightbox = () => {
      const item = currentItems[currentIndex];
      if (!item) return;
      lightboxImage.src = item.src;
      lightboxImage.alt = item.caption;
      lightboxCaption.textContent = item.caption;
      lightboxCounter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(currentItems.length).padStart(2, '0')}`;
    };
    const stepLightbox = (direction) => {
      if (!currentItems.length) return;
      currentIndex = (currentIndex + direction + currentItems.length) % currentItems.length;
      renderLightbox();
    };
    const openLightbox = (trigger) => {
      const items = groups.get(trigger.dataset.lightbox) || [];
      currentIndex = items.findIndex((item) => item.el === trigger);
      if (currentIndex < 0) return;
      currentItems = items;
      renderLightbox();
      if (!lightbox.open) lightbox.showModal();
      document.body.classList.add('lightbox-open');
    };
    const closeLightbox = () => {
      if (lightbox.open) lightbox.close();
      document.body.classList.remove('lightbox-open');
    };
    triggers.forEach((trigger) => trigger.addEventListener('click', () => openLightbox(trigger)));
    document.querySelectorAll('[data-open-gallery]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const items = groups.get(trigger.dataset.openGallery) || [];
        if (!items.length) return;
        currentItems = items;
        currentIndex = Math.min(Number(trigger.dataset.galleryIndex || 0), items.length - 1);
        renderLightbox();
        if (!lightbox.open) lightbox.showModal();
        document.body.classList.add('lightbox-open');
      });
    });
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => stepLightbox(-1));
    lightboxNext.addEventListener('click', () => stepLightbox(1));
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener('close', () => document.body.classList.remove('lightbox-open'));
    document.addEventListener('keydown', (event) => {
      if (!lightbox.open) return;
      if (event.key === 'ArrowLeft') stepLightbox(-1);
      if (event.key === 'ArrowRight') stepLightbox(1);
    });
  }

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  const editLink = document.querySelector('.edit-link');
  if (editLink && !['127.0.0.1', 'localhost'].includes(location.hostname)) {
    editLink.remove();
  }

  const editMode = new URLSearchParams(location.search).get('edit') === '1';
  if (editMode) {
    const siteVersion = document.querySelector('meta[name="site-version"]')?.content || '';
    document.body.contentEditable = 'true';
    document.body.spellcheck = false;

    const toolbar = document.createElement('div');
    toolbar.className = 'edit-toolbar';
    toolbar.contentEditable = 'false';
    toolbar.innerHTML = '<span class="edit-mode-label">编辑模式</span><button type="button" class="edit-save">保存修改</button><button type="button" class="edit-exit">退出编辑</button><span class="edit-status">直接点击文字修改</span>';
    document.body.appendChild(toolbar);

    const status = toolbar.querySelector('.edit-status');
    const markOffline = () => {
      status.textContent = '未连接编辑服务，无法保存';
      status.style.color = 'var(--red)';
    };
    fetch('/api/health', { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('no editor');
      })
      .catch(markOffline);

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (link && !event.target.closest('.edit-toolbar')) event.preventDefault();
    }, true);

    const exitEdit = () => {
      const url = new URL(location.href);
      url.searchParams.delete('edit');
      location.href = url.pathname + (url.search || '') + url.hash;
    };
    toolbar.querySelector('.edit-exit').addEventListener('click', exitEdit);

    toolbar.querySelector('.edit-save').addEventListener('click', async () => {
      const button = toolbar.querySelector('.edit-save');
      button.disabled = true;
      status.textContent = '保存中…';
      try {
        const clone = document.documentElement.cloneNode(true);
        clone.querySelectorAll('.edit-toolbar').forEach((el) => el.remove());
        const cloneBody = clone.querySelector('body');
        cloneBody.removeAttribute('contenteditable');
        cloneBody.removeAttribute('spellcheck');
        cloneBody.classList.remove('menu-open');
        clone.querySelectorAll('.is-scrolled, .is-visible, .is-inview').forEach((el) => {
          el.classList.remove('is-scrolled', 'is-visible', 'is-inview');
        });
        clone.querySelectorAll('[contenteditable]').forEach((el) => el.removeAttribute('contenteditable'));
        const progress = clone.querySelector('.scroll-progress');
        if (progress) progress.removeAttribute('style');
        const html = '<!doctype html>\n' + clone.outerHTML;
        const response = await fetch('/api/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ path: location.pathname, html, version: siteVersion }),
        });
        if (response.status === 409) throw new Error('stale-page');
        if (!response.ok) throw new Error(await response.text());
        status.textContent = '已保存，刷新页面可检查';
      } catch (error) {
        if (error.message === 'stale-page') {
          status.textContent = '页面已更新，请刷新后再编辑';
        } else if (location.protocol === 'file:') {
          status.textContent = '当前是本地文件，无法保存；请从 127.0.0.1:8787/editor.html 进入';
        } else {
          status.textContent = '保存失败：请确认已用编辑服务打开本页';
        }
        console.error(error);
      } finally {
        button.disabled = false;
      }
    });

    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault();
        toolbar.querySelector('.edit-save').click();
      }
      if (event.key === 'Escape') exitEdit();
    });
  }
})();
