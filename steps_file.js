// in this file you can append custom step methods to 'I' object
let I;
const { actor } = require('codeceptjs');

module.exports = function () {
 return actor({

  // Custom step to try closing the cookies pop-up.
  // This now uses a standard try/catch block for more robust error handling.
  async acceptCookies() {
   // Menggunakan 'try/catch' untuk mencoba klik tombol
   // agar tes tidak gagal jika pop-up tidak muncul.
   try {
    // Klik tombol 'Accept all'
    await this.wait(6);
    await this.click('Alle auswählen');
    console.log('Cookies pop-up accepted.');
   } catch (e) {
    // Log pesan jika tombol tidak ditemukan, tetapi jangan gagal
    console.log('Cookies pop-up not found, continuing test...');
   }
  },

 });
};