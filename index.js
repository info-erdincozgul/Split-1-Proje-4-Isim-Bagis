function tutarHesapla(liste) {
  let kelimeSayisi = 0;
  let bagis;
  for (let i = 0; i < liste.length; i++) {
    let kelime = liste[i];
    for (let ii = 0; ii < liste[i].length; ii++) {
      if (kelime.toLowerCase().charAt(ii) === 'a') {
        kelimeSayisi = kelimeSayisi + 1;
      } else if (kelime.toLowerCase().charAt(ii) === 'h') {
        kelimeSayisi = kelimeSayisi + 1;
      } else if (kelime.toLowerCase().charAt(ii) === 'm') {
        kelimeSayisi = kelimeSayisi + 1;
      } else if (kelime.toLowerCase().charAt(ii) === 'e') {
        kelimeSayisi = kelimeSayisi + 1;
      } else if (kelime.toLowerCase().charAt(ii) === 't') {
        kelimeSayisi = kelimeSayisi + 1;
      }
    }
  }
  bagis = kelimeSayisi * 1000;
  return bagis;
}

//     const kelimeListesi = [
//     'Merhaba',
//     'Dunya',
//     'ahmet',
//     'Bilgisayar',
//     'Hafta'
//     ];

//
//     const toplamBagis = tutarHesapla(kelimeListesi);
//     console.log("Hesaplanan Bağış Tutarı:", toplamBagis + " TL");