# TaskFlow

Node.js ve Express ile yazılmış basit bir görev takip API'si. Görev eklenir, listelenir, güncellenir ve silinir. Veriler `data/tasks.json` dosyasında tutulur.

**GitHub:** https://github.com/dmirfurk/taskflow

## Kurulum

```bash
git clone https://github.com/dmirfurk/taskflow.git
cd taskflow
npm install
npm run dev
```

Sunucu `http://localhost:3000` adresinde açılır.

## Uçlar

| Metot | Uç | İş |
| --- | --- | --- |
| GET | `/api/tasks` | Görevleri listele (`?status=`, `?priority=` ile filtrelenebilir) |
| GET | `/api/tasks/:id` | Görev detayı |
| POST | `/api/tasks` | Görev ekle |
| PUT | `/api/tasks/:id` | Görevi güncelle |
| DELETE | `/api/tasks/:id` | Görevi sil |
| GET | `/api/tasks/search?keyword=` | Başlıkta ve açıklamada ara |
| GET | `/api/tasks/assignee/:name` | Bir çalışanın görevleri |
| GET | `/api/reports/completed` | Tamamlanan görev sayısı |
| GET | `/api/reports/pending` | Bekleyen görev sayısı |
| GET | `/api/reports/summary` | Genel özet |

Örnek görev:

```json
{
  "title": "README'yi güncelle",
  "description": "Kurulum adımlarını ekle",
  "status": "todo",
  "priority": "low",
  "assignee": "ayse"
}
```

`status`: `todo`, `in-progress`, `completed` · `priority`: `low`, `medium`, `high`

## Middleware

- **logger:** her isteği konsola ve `logs/requests.log` dosyasına yazar.
  Örnek: `[2026-12-09T07:24:08.520Z] GET /api/tasks 200 - 1ms`
- **validateTask:** görev eklerken ve güncellerken başlığı, açıklamayı, durumu, önceliği ve atanan kişiyi kontrol eder. Hata varsa `400` döner.

## Test

Bütün uçlar Postman ile test edildi. Senaryolar için [docs/test-senaryolari.md](docs/test-senaryolari.md) dosyasına bak.

## Ekran görüntüleri

| Görev ekle | Görevleri listele |
| --- | --- |
| ![](docs/screenshots/01-gorev-ekle.png) | ![](docs/screenshots/02-gorevleri-listele.png) |
| **Görev detayı** | **Görevi güncelle** |
| ![](docs/screenshots/03-gorev-detayi.png) | ![](docs/screenshots/04-gorev-guncelle.png) |
| **Görevi sil** | **Hatalı istek (400)** |
| ![](docs/screenshots/05-gorev-sil.png) | ![](docs/screenshots/06-hatali-istek.png) |
| **Özet rapor** | |
| ![](docs/screenshots/07-rapor-ozet.png) | |

## Klasör yapısı

```
src/
  server.js              sunucu
  db.js                  tasks.json okuma/yazma
  routes/tasks.js        görev uçları
  routes/reports.js      rapor uçları
  middlewares/logger.js
  middlewares/validateTask.js
data/tasks.json
logs/
docs/
```
