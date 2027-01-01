// Anlaşmalı otel = sayfasındaki gizli "hotel_email" alanı dolu olan otel.
// Anlaşmalı otellerde rezervasyon formu çalışır; diğerlerinde formun yerine uyarı kutusu ve WhatsApp butonu çıkar.
// Yeni anlaşma: otelin sayfalarına (kök, tr, en) hotel_email alanını ekleyin, aşağıdaki PARTNERS listesine de yazın.
// Otelin adresi henüz yoksa alana info@tourquaz.com yazılır; talep bize gelir.
(function () {
    var PARTNERS = [
        ['galata-greenland', 'Galata Greenland'],
        ['elemin-hotel', 'El Emin Istanbul'],
        ['hidden-hills-istanbul', 'Hidden Hills'],
        ['istanbul-airport-express-hotel', 'Istanbul Airport Express'],
        ['yotel-air-city-entrance', 'YOTELAIR City Entrance'],
        ['yotel-air-istanbul-airport', 'YOTELAIR Istanbul Airport'],
        ['elysian-airport-Hotel', 'Elysian Airport'],
        ['the-great%20-airport-hotel', 'The Great Airport']
    ];
    // Anlaşmalı otellerin hepsi İstanbul'da; başka şehirlerin sayfalarında önerilmez.
    var OTHER_CITY = /london|heathrow|gatwick|westminster|manchester|izmir|bornova|guzelyali|ankara|cankaya|bursa/i;

    var emailInput = document.getElementById('hotel_email');
    if (emailInput && emailInput.value.trim()) return;

    var waLink = document.querySelector('a.hb-wa-btn');
    if (!waLink) return;

    var en = location.pathname.indexOf('/en/') === 0;
    var base = en ? '/en/' : location.pathname.indexOf('/tr/') === 0 ? '/tr/' : '/';

    function buildNotice() {
        var box = document.createElement('div');
        box.className = 'hb-notice';
        box.style.cssText = 'background:#fffbeb;border:1px solid #fcd34d;border-radius:12px;padding:16px;margin-bottom:20px;font-size:14px;line-height:1.55;color:#78350f;';
        var html = '<strong style="display:block;margin-bottom:4px;">' +
            (en ? 'Online hourly booking is currently not available for this hotel.' : 'Bu otelde online saatlik rezervasyon şu an yapılamıyor.') + '</strong>' +
            (en ? 'Ask us on WhatsApp and we will check availability for you or suggest another hotel.' : 'WhatsApp’tan yazın; müsaitliği sizin için soralım veya size başka bir otel önerelim.');
        if (!OTHER_CITY.test(location.pathname)) {
            html += '<strong style="display:block;margin:12px 0 6px;">' + (en ? 'Hotels you can book now:' : 'Hemen rezervasyon yapabileceğiniz oteller:') + '</strong>' +
                '<div style="display:flex;flex-wrap:wrap;gap:6px;">' + PARTNERS.map(function (p) {
                    return '<a href="' + base + p[0] + '.html" style="background:#fff;border:1px solid #fcd34d;border-radius:20px;padding:5px 11px;font-size:13px;color:#78350f;text-decoration:none;">' + p[1] + '</a>';
                }).join('') + '</div>';
        }
        box.innerHTML = html;
        box.insertBefore(buildButton(), box.querySelectorAll('strong')[1] || null);
        return box;
    }

    function buildButton() {
        var button = document.createElement('a');
        button.href = waLink.href;
        button.target = '_blank';
        button.rel = 'noopener';
        button.textContent = en ? 'Ask on WhatsApp' : 'WhatsApp’tan Sorun';
        button.style.cssText = 'display:block;margin-top:12px;padding:12px;border-radius:30px;background:#128c4a;color:#fff;font-size:15px;font-weight:600;text-align:center;text-decoration:none;';
        return button;
    }

    function hide(element) {
        if (element) element.style.setProperty('display', 'none', 'important');
    }


    var form = document.getElementById('hotelPlanForm');
    var closedItem = document.querySelector('.tq-booking-form-widget, main .col-lg-5 a[href*="wa.me"]');
    if (!form && !closedItem) return;

    var notice = buildNotice();
    if (form) {
        // Rezervasyon yapılamadığı için tarih, saat, süre ve oda seçimi gösterilmez (sayfadaki kodlar forma eriştiği için silinmez, gizlenir)
        // Bazı sayfalarda özet ve "Rezervasyon Yap" butonu formun dışına taşıyor; bu yüzden rezervasyon sütununun tamamı gizlenir
        var column = form.closest('.tp-booking-sidebar-wrap') || form.parentNode;
        Array.prototype.forEach.call(column.children, hide);
        column.insertBefore(notice, column.firstChild);
        hide(document.querySelector('.mobile-fixed-bottom'));
    } else {
        // Formu olmayan sayfalarda eski "kapalı" panelin yerine uyarı gelir
        var panel = closedItem.parentNode;
        panel.textContent = '';
        panel.appendChild(notice);
    }

    // Dar ekranda sağ sütun sayfanın altına iner; uyarı görünsün diye sütunların üstüne alınır
    var row = notice.closest('.row');
    if (row && window.matchMedia('(max-width: 991px)').matches) {
        var oldPanel = notice.parentNode;
        row.parentNode.insertBefore(notice, row);
        hide(oldPanel);
    }
})();
