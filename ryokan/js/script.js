// =============================================================
// jQuery モーダルの開閉
// =============================================================
// 開く
$(".js-modal-open").on("click", function (e) {
  e.preventDefault();
  $("#js-booking-modal")[0].showModal();
});

// 閉じる
$(".js-modal-close").on("click", function (e) {
  e.preventDefault();
  $("#js-booking-modal")[0].close();
});

const modal = document.querySelector("#js-booking-modal");

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.close();
  }
});


// -------------------------------------------------------------
// flatpickr
// -------------------------------------------------------------
const datePicker = document.querySelector('#js-datepicker');
const bookingModal = document.querySelector("#js-booking-modal")

if (datePicker && bookingModal) {
  flatpickr('#js-datepicker', {
    locale: 'ja', //日本語表示
    dateFormat: 'Y/m/d(D)', //Y西暦4桁,m月(2桁),d日(2桁),(D)曜日(短縮)
    minDate: "today", //現在日より前の日は選択できない
    mode: "range", //複数日時選択できる
    appendTo: bookingModal, //dialog要素内にカレンダーを描画(トップレイヤー対策)
  });
}




// -------------------------------------------------------------
// スクロールしたら白背景ヘッダー表示
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".l-header");
  if (!header) return;

  if (!document.body.classList.contains("top-page")) {
    return;
  }

  const trigger = 200;

  const toggleHeader = () => {
    header.classList.toggle("is-fixed", window.scrollY > trigger);
  };

  window.addEventListener("scroll", toggleHeader, { passive: true });
  toggleHeader();
});

// -------------------------------------------------------------
// KV画像切替
// -------------------------------------------------------------
const slides = document.querySelectorAll('.p-kv__img');
let index = 0;

function zoom(slide) {
  slide.animate(
    [
      { transform: 'scale(1)' },
      { transform: 'scale(1.1)' }
    ],
    {
      duration: 7000,
      easing: 'linear',
      fill: 'forwards'
    }
  );
}

function fadeIn(slide){
  slide.animate(
    { opacity: [0, 1] },
    { duration: 1200, fill: 'forwards' }
  );
}

function fadeOut(slide){
  slide.animate(
    { opacity: [1, 0] },
    { duration: 1200, fill: 'forwards' }
  );
}

window.addEventListener('load', function(){
  if (slides.length === 0) return;

  fadeIn(slides[index]);
  zoom(slides[index]);

  setInterval(function(){
    const current = slides[index];
    index = (index + 1) % slides.length;
    const next = slides[index];
    fadeIn(next);
    zoom(next);
    fadeOut(current);
  }, 6000);

});

// -------------------------------------------------------------
// ドロワーメニュー開閉
// -------------------------------------------------------------
const drawerIcon = document.querySelector("#js-drawer-button");
const drawerContent = document.querySelector("#js-drawer-content");

if (drawerIcon && drawerContent) {
  drawerIcon.addEventListener("click", (e) => {
    e.preventDefault()
    drawerIcon.classList.toggle("is-checked");
    drawerContent.classList.toggle("is-checked");
  });
};

// =============================================================
// SPリンクをクリックしたらドロワーを閉じる
// =============================================================
document.querySelectorAll('#js-drawer-content a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", (e) => {
    document.querySelector("#js-drawer-button").classList.remove("is-checked");
    document.querySelector("#js-drawer-content").classList.remove("is-checked");
  });
});


// -------------------------------------------------------------
// フェードインアニメーション AOS.js
// -------------------------------------------------------------
if (window.AOS) {
  AOS.init({
    once: true, //1回だけ実行
    anchorPlacement: 'top-center',
    easing: 'ease-out-cubic'
  });
}


// -------------------------------------------------------------
// タブ
// -------------------------------------------------------------
(() => {
  if (!document.querySelector('.p-news__tab-list')) return;

  const tabLinks = document.querySelectorAll('.p-news__tab-list a');
  const tabItems = document.querySelectorAll('.p-news__tab-item');
  const areas = document.querySelectorAll('.p-news__area');

  function activateTab(hash, { updateUrl = false } = {}) {
    if (!hash) return;
    const activeArea = document.querySelector(hash);
    const activeLink = document.querySelector(`.p-news__tab-list a[href="${hash}"]`);
    if (!activeArea || !activeLink) return;

    tabItems.forEach(item => item.classList.remove('active'));
    activeLink.parentElement.classList.add('active');

    areas.forEach(area => {
      area.setAttribute('hidden', true);
      area.classList.remove('is-active');
    });

    activeArea.removeAttribute('hidden');
    activeArea.classList.add('is-active');

    if (updateUrl) history.pushState(null, '', hash);
  }

  tabLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      activateTab(link.getAttribute('href'), { updateUrl: true });
    });
  });

  window.addEventListener('load', () => {
    activateTab(location.hash || '#sales');
  });

  window.addEventListener('hashchange', () => {
    activateTab(location.hash || '#sales');
  });
})();


// -------------------------------------------------------------
// swiper
// -------------------------------------------------------------
if (typeof Swiper !== "undefined" && document.querySelector(".swiper")) {
  const swiper = new Swiper('.swiper', {

    loop: true,
    slidesPerView: 1,
    spaceBetween: 80,

    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 64,
      },

      1024: {
        slidesPerView: 3,
        spaceBetween: 94,
      }
    },

    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

    scrollbar: {
      el: '.swiper-scrollbar',
    },
  });
}
