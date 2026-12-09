# TaskFlow Test Senaryoları

Testler Postman ile yapıldı. Önce `npm run dev` ile sunucu açılır, sonra istekler sırayla gönderilir.

| # | Senaryo | İstek | Beklenen |
| --- | --- | --- | --- |
| 1 | Görev ekle | `POST /api/tasks` | `201`, yeni görev döner |
| 2 | Görevleri listele | `GET /api/tasks` | `200`, görev listesi |
| 3 | Görev detayı | `GET /api/tasks/6` | `200`, eklenen görev |
| 4 | Görevi güncelle | `PUT /api/tasks/6` ile `{"status":"completed"}` | `200`, durum değişti |
| 5 | Görevi sil | `DELETE /api/tasks/6` | `200`, "Görev silindi" |
| 6 | Silinen görevi iste | `GET /api/tasks/6` | `404` |
| 7 | Başlıksız görev | `POST /api/tasks` ile `{"priority":"high"}` | `400`, "title zorunlu" |
| 8 | Geçersiz değerler | `POST /api/tasks` ile `{"title":"ab","priority":"acil"}` | `400`, hata listesi |
| 9 | Duruma göre filtre | `GET /api/tasks?status=completed` | `200`, sadece tamamlananlar |
| 10 | Arama | `GET /api/tasks/search?keyword=api` | `200`, eşleşen görevler |
| 11 | Çalışanın görevleri | `GET /api/tasks/assignee/musa` | `200`, sadece musa'nın görevleri |
| 12 | Raporlar | `GET /api/reports/summary` | `200`, görev sayıları |

Her istekten sonra konsolda ve `logs/requests.log` dosyasında bir satır log görünür.

Ekran görüntüleri `docs/screenshots/` klasöründe.
