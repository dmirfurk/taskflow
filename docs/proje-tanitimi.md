# TaskFlow: Proje Tanıtımı

## Amaç

Bir yazılım ekibinin görevlerini takip edebileceği basit bir REST API yazmak. Eğitimde gördüğümüz Express, routing, middleware ve CRUD konularını bir arada kullanmak.

## Senaryo

Ekip lideri yeni bir görev ekler ve bir çalışana atar. Çalışan işe başlayınca görevin durumunu `in-progress`, bitirince `completed` yapar. Lider, rapor uçlarından kaç işin bittiğini ve kaç işin beklediğini görür.

## Neler var

- Görev ekleme, listeleme, detay, güncelleme ve silme
- Duruma, önceliğe ve kişiye göre filtreleme, arama
- Tamamlanan ve bekleyen görev raporları
- Logger ve validation middleware'leri
- Veriler `data/tasks.json` dosyasında saklanır

## Kullanılanlar

Node.js, Express, Postman
