# TaskFlow API Dokümantasyonu

Adres: `http://localhost:3000/api`

## Görev alanları

| Alan | Açıklama |
| --- | --- |
| `id` | Sunucu verir |
| `title` | Zorunlu, en az 3 karakter |
| `description` | İsteğe bağlı, en fazla 500 karakter |
| `status` | `todo` (varsayılan), `in-progress`, `completed` |
| `priority` | `low`, `medium` (varsayılan), `high` |
| `assignee` | Görevin atandığı kişi, en az 2 karakter. Boş bırakılabilir (`null`) |
| `createdAt` | Sunucu verir |

## Görevler

### GET /api/tasks

Bütün görevleri döner. Filtre örnekleri: `?status=completed`, `?priority=high`

### GET /api/tasks/:id

Tek görevi döner. Görev yoksa `404`:

```json
{ "error": "Görev bulunamadı" }
```

### POST /api/tasks

İstek:

```json
{ "title": "Postman testlerini yaz", "priority": "high", "assignee": "musa" }
```

Cevap `201`:

```json
{
  "id": 6,
  "title": "Postman testlerini yaz",
  "description": "",
  "status": "todo",
  "priority": "high",
  "assignee": "musa",
  "createdAt": "2026-12-09T08:00:00.000Z"
}
```

Hatalı veri gelirse `400`:

```json
{ "errors": ["title en az 3 karakter olmalı", "priority low, medium ya da high olmalı"] }
```

### PUT /api/tasks/:id

Sadece gönderilen alanlar değişir. Örnek: `{ "status": "completed" }`. Güncel görevi döner.

### DELETE /api/tasks/:id

```json
{ "message": "Görev silindi" }
```

### GET /api/tasks/search?keyword=api

Başlığında ya da açıklamasında kelime geçen görevleri döner. `keyword` yoksa `400`.

### GET /api/tasks/assignee/:name

Bir çalışana atanmış görevleri döner. Örnek: `/api/tasks/assignee/musa`

## Raporlar

| Uç | Cevap |
| --- | --- |
| `GET /api/reports/completed` | `{ "completed": 1 }` |
| `GET /api/reports/pending` | `{ "pending": 4 }` |
| `GET /api/reports/summary` | `{ "total": 5, "todo": 2, "inProgress": 2, "completed": 1, "highPriority": 2 }` |
