# Ahmet'in Harfleriyle Bağış Hesaplayıcı
## Proje Hakkında
Bu proje, verilen bir kelime listesi içindeki kelimelerde "A", "H", "M", "E", "T" harflerinin (büyük/küçük harf duyarsız) toplam sayısını hesaplar. Ardından, bulunan her bir harf için 1000 TL üzerinden bir bağış miktarı belirler.
## Nasıl Çalıştırılır?
Bu bağış hesaplayıcıyı kullanmak oldukça basittir:
1. Bu projeyi bilgisayarınıza indirin veya kopyalayın.
2. tutarHesapla.js (veya ana JavaScript dosyanızın adı) dosyasını tercih ettiğiniz bir kod düzenleyici (örneğin, VS Code) ile açın.
3. tutarHesapla() fonksiyonuna, analiz etmek istediğiniz kelimelerin bir listesini (dizi olarak) argüman olarak verin.
    ```
    JavaScript
    // Örnek bir kelime listesi
    const kelimeListesi = [
    'Merhaba',
    'Dunya',
    'ahmet',
    'Bilgisayar',
    'Hafta'
    ];

    // Fonksiyonu çağırın ve bağış tutarını konsola yazdırın
    const toplamBagis = tutarHesapla(kelimeListesi);
    console.log("Hesaplanan Bağış Tutarı:", toplamBagis + " TL");
    ```
4. Kodu çalıştırmak için:
    * Node.js ile: Bilgisayarınızda Node.js yüklüyse, dosyanın olduğu klasörde komut istemcisini (CMD veya Terminal) açın ve node tutarHesapla.js yazıp Enter'a basın.
    * Hesaplanan toplam bağış miktarı konsola yazdırılacaktır.

## Örnek Çıktı
Yukarıdaki kelimeListesi ile çalıştırıldığında, "Ahmet" ismindeki harflerin sayısına göre (Merhaba'daki A, Dünya'daki A, ahmet'teki A, H, M, E, T, Bilgisayar'daki A, Hafta'daki H, A) aşağıdaki gibi bir çıktı alırsınız:
    ```
    Hesaplanan Bağış Tutarı: 9000 TL
    ```
## Kazanımlar
Bu proje aşağıdaki JavaScript konularının pratik kullanımını göstermektedir:
* Fonksiyon Tanımlama ve Kullanımı: Belirli bir görevi yerine getiren tekrar kullanılabilir kod blokları oluşturma.
* Döngüler (for): Diziler ve stringler üzerinde tekrar eden işlemleri yapma.
* String Metotları: Metinleri küçük harfe çevirme (toLowerCase()) ve belirli bir konumdaki karakteri alma (charAt()).
* Koşullu İfadeler (if-else if): Belirli koşullara göre farklı işlemler yapma.
* Değişkenler: Sayısal değerleri depolama ve toplama.