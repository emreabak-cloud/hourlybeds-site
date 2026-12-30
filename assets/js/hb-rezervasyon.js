// Anlaşmalı otel = sayfasındaki gizli "hotel_email" alanı dolu olan otel.
// Anlaşmalı otellerde rezervasyon formu çalışır; diğerlerinde butonlar WhatsApp'a gider.
// Yeni anlaşma: otelin sayfalarına (kök, tr, en) hotel_email alanını ekleyin, bu dosya değişmez.
// Otelin adresi henüz yoksa alana info@tourquaz.com yazılır; talep bize gelir.
(function () {
    var emailInput = document.getElementById('hotel_email');
    if (emailInput && emailInput.value.trim()) return;

    var waLink = document.querySelector('a.hb-wa-btn');
    if (!waLink) return;

    var en = document.documentElement.lang.toLowerCase().indexOf('en') === 0 || location.pathname.indexOf('/en/') === 0;

    function openWhatsApp() {
        var date = document.getElementById('hotel-date');
        var time = document.querySelector('input[name="hotel_time"]:checked');
        var duration = document.querySelector('input[name="hotel_duration"]:checked');
        var room = document.querySelector('input[name="hotel_room_type"]:checked');
        var url = new URL(waLink.href);
        var lines = [url.searchParams.get('text')];

        if (date && date.value) lines.push((en ? 'Date: ' : 'Tarih: ') + date.value);
        if (time) lines.push((en ? 'Check-in: ' : 'Giriş saati: ') + time.value);
        if (duration) lines.push((en ? 'Stay: ' : 'Süre: ') + parseInt(duration.value, 10) + (en ? ' hours' : ' saat'));
        if (room) lines.push((en ? 'Room: ' : 'Oda: ') + room.value);

        window.open(url.origin + url.pathname + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    }

    window.redirectToHub = openWhatsApp;
    window.handleGitButtonClick = openWhatsApp;

    document.querySelectorAll('button[onclick="redirectToHub()"]').forEach(function (button) {
        button.textContent = en ? 'Book via WhatsApp' : 'WhatsApp ile Rezervasyon';
    });
})();
