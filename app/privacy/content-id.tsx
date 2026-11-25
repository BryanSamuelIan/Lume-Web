export default function PrivacyId() {
  return (
    <>
      <div className="last-updated">
        🕒 <strong>Terakhir Diperbarui:</strong> 23 November 2026
      </div>

      <p className="privacy-intro">
        Kebijakan Privasi ini menjelaskan bagaimana pengembang{" "}
        <strong>Lume Style</strong> (&quot;Lume Style&quot;, &quot;kami&quot;,
        atau &quot;kita&quot;) mengumpulkan, menggunakan, menyimpan, dan
        melindungi informasi ketika Anda menggunakan aplikasi Lume Style
        (&quot;Aplikasi&quot;).
      </p>
      <p className="privacy-consent">
        Dengan menggunakan Lume Style, Anda menyetujui praktik yang dijelaskan
        dalam Kebijakan Privasi ini.
      </p>

      <div className="privacy-block animate-on-scroll" id="section-1">
        <h2>
          <span className="sec-num" aria-hidden="true">
            1
          </span>{" "}
          Informasi yang Kami Kumpulkan
        </h2>
        <p>
          Lume Style dirancang untuk dapat digunakan tanpa mengharuskan pengguna
          membuat akun atau memberikan informasi kontak pribadi.
        </p>

        <h3>1.1 Kamera dan Foto</h3>
        <p>
          Lume Style dapat meminta akses ke kamera dan galeri foto perangkat
          Anda untuk menyediakan fitur penataan gaya pribadi.
        </p>
        <p>Akses kamera dan foto Anda digunakan untuk:</p>
        <ul>
          <li>
            Menganalisis undertone warna kulit wajah Anda dengan pencahayaan
            yang sesuai untuk menentukan musim warna pribadi Anda.
          </li>
          <li>
            Mengestimasi bentuk tubuh dan proporsi torso Anda melalui panduan
            foto tampak depan dan samping.
          </li>
          <li>
            Memungkinkan Anda melampirkan foto referensi pakaian saat
            merencanakan suatu acara.
          </li>
          <li>
            Menampilkan pratinjau visual pakaian pada panggung avatar Anda.
          </li>
        </ul>
        <p>
          Analisis warna kulit dan estimasi proporsi tubuh dijalankan langsung
          di perangkat Anda. Lume Style <strong>tidak</strong> menggunakan foto
          Anda untuk mengidentifikasi Anda secara pribadi.
        </p>

        <h3>1.2 Ukuran Tubuh dan Preferensi Gaya</h3>
        <p>
          Untuk memberikan rekomendasi outfit yang sesuai, Anda dapat memasukkan
          atau menyesuaikan ukuran tubuh (seperti tinggi badan, lingkar dada,
          pinggang, dan pinggul) serta detail acara (seperti nama acara,
          tanggal, dresscode, dan kesan gaya yang diinginkan).
        </p>
        <p>
          Informasi ini disimpan secara lokal di perangkat Anda agar Aplikasi
          dapat menyusun dan menampilkan rekomendasi gaya yang relevan.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-2">
        <h2>
          <span className="sec-num" aria-hidden="true">
            2
          </span>{" "}
          Bagaimana Kami Menggunakan Informasi
        </h2>
        <p>
          Informasi yang diproses oleh Lume Style hanya digunakan untuk
          menyediakan dan menjaga fungsi penataan gaya di dalam Aplikasi.
        </p>
        <p>Secara khusus, informasi digunakan untuk:</p>
        <ul>
          <li>Menentukan palet musim warna pribadi Anda dari 12 musim warna.</li>
          <li>Mengklasifikasikan bentuk tubuh dan proporsi keseimbangan torso.</li>
          <li>
            Menghasilkan kurasi rekomendasi outfit beserta penjelasan aturan
            gayanya untuk acara Anda.
          </li>
          <li>Menyimpan tampilan outfit favorit Anda ke dalam Library.</li>
          <li>
            Memungkinkan Anda mencari pakaian serupa secara online ketika Anda
            memilih untuk menggunakan fitur belanja visual.
          </li>
        </ul>
        <div className="policy-note">
          <p>
            Lume Style tidak menjual informasi Anda dan tidak menggunakannya
            untuk iklan yang ditargetkan.
          </p>
        </div>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-3">
        <h2>
          <span className="sec-num" aria-hidden="true">
            3
          </span>{" "}
          Izin Galeri Foto
        </h2>
        <p>
          Lume Style meminta akses ke Galeri Foto hanya ketika Anda memilih foto
          yang sudah ada (untuk pemindaian profil atau foto referensi acara)
          atau ketika Anda memilih untuk menyimpan gambar potongan pakaian ke
          perangkat Anda.
        </p>
        <p>
          Lume Style hanya mengakses foto spesifik yang Anda pilih dan tidak
          pernah memindai atau mengunggah isi galeri foto Anda di latar
          belakang.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-4">
        <h2>
          <span className="sec-num" aria-hidden="true">
            4
          </span>{" "}
          Pemrosesan AI dan Rekomendasi Gaya
        </h2>
        <p>
          Lume Style menggunakan framework AI native milik Apple serta
          pemrosesan di perangkat untuk menganalisis gaya pakaian referensi,
          menyusun alasan kecocokan outfit, dan menampilkan visualisasi avatar:
        </p>
        <ul>
          <li>
            <strong>Apple Private Cloud Compute (PCC):</strong> Pada perangkat
            yang didukung, Lume Style menggunakan Apple Private Cloud Compute
            untuk menganalisis foto referensi pakaian dan menyusun teks
            rekomendasi gaya. Berdasarkan arsitektur Private Cloud Compute milik
            Apple, permintaan dikirim melalui koneksi terenkripsi ke server
            khusus Apple silicon semata-mata untuk memproses permintaan Anda dan
            tidak disimpan setelah hasil dikirimkan kembali ke perangkat.
            Setelah data dikirimkan ke infrastruktur Apple, keamanan dan
            pemrosesan data tersebut tunduk pada standar keamanan serta
            kebijakan privasi Apple yang berlaku.
          </li>
          <li>
            <strong>Apple Image Playground (On-Device):</strong> Visualisasi
            avatar outfit yang dibuat melalui framework Image Playground
            diproses secara lokal di perangkat Anda oleh iOS dan hanya disimpan
            di perangkat Anda.
          </li>
          <li>
            <strong>Model AI On-Device:</strong> Apabila Lume Style mengunduh
            file model AI yang diperlukan untuk pemrosesan lokal di perangkat,
            tidak ada data pribadi atau foto pengguna yang dikirimkan selama
            pengunduhan tersebut, dan file model tersebut dikecualikan dari
            cadangan iCloud.
          </li>
        </ul>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-5">
        <h2>
          <span className="sec-num" aria-hidden="true">
            5
          </span>{" "}
          Pencarian Visual Google Lens
        </h2>
        <p>
          Saat melihat rekomendasi outfit, Anda dapat mengetuk item pakaian pada
          bagian <strong>Shop this outfit</strong> untuk mencari pakaian serupa
          secara online menggunakan <strong>Google Lens</strong>.
        </p>
        <p>
          Sebelum gambar dikirimkan ke Google Lens, Lume Style akan meminta
          persetujuan Anda terlebih dahulu di dalam Aplikasi. Hanya jika Anda
          menyetujuinya, gambar potongan pakaian tersebut dikirimkan ke Google
          Lens untuk menampilkan hasil pencarian. Setelah dialihkan ke Google
          Lens, pencarian visual tersebut tunduk pada ketentuan dan kebijakan
          privasi Google yang berlaku.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-6">
        <h2>
          <span className="sec-num" aria-hidden="true">
            6
          </span>{" "}
          Penyimpanan Data Lokal
        </h2>
        <p>
          Lume Style menyimpan profil, ukuran tubuh, foto profil, jadwal acara,
          dan koleksi tampilan Library Anda secara lokal di perangkat
          menggunakan teknologi penyimpanan lokal Apple.
        </p>
        <p>
          Lume Style tidak mengoperasikan basis data pengguna eksternal untuk
          mengumpulkan atau menyimpan data lemari pakaian pribadi Anda.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-7">
        <h2>
          <span className="sec-num" aria-hidden="true">
            7
          </span>{" "}
          Informasi yang Tidak Kami Kumpulkan
        </h2>
        <p>
          Lume Style tidak mengharuskan pengguna membuat akun dan tidak secara
          sengaja mengumpulkan informasi pribadi seperti:
        </p>
        <ul>
          <li>Nama</li>
          <li>Alamat email</li>
          <li>Nomor telepon</li>
          <li>Kata sandi</li>
          <li>Alamat rumah atau lokasi GPS</li>
          <li>Informasi pembayaran atau keuangan</li>
          <li>Pengidentifikasi iklan atau data pelacakan lintas aplikasi</li>
        </ul>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-8">
        <h2>
          <span className="sec-num" aria-hidden="true">
            8
          </span>{" "}
          Pembagian dan Keamanan Data
        </h2>
        <p>
          Lume Style tidak menjual, menyewakan, atau memperdagangkan informasi
          pengguna.
        </p>
        <p>
          Lume Style tidak membagikan foto profil, ukuran tubuh, atau data acara
          Anda kepada pengiklan maupun broker data. Informasi hanya diproses di
          luar perangkat ketika diperlukan untuk menjalankan fitur yang Anda
          minta, seperti pemrosesan Apple Private Cloud Compute atau pencarian
          Google Lens yang telah Anda setujui.
        </p>
        <p>
          Kami mengambil langkah-langkah yang wajar untuk melindungi informasi
          yang digunakan oleh Lume Style. Namun, tidak ada metode penyimpanan
          elektronik atau transmisi jaringan yang dapat dijamin sepenuhnya aman.
          Ketika fitur aplikasi menggunakan infrastruktur Apple Private Cloud
          Compute atau Google Lens, keamanan data yang dikirimkan ke layanan
          tersebut tunduk pada langkah-langkah keamanan dan kebijakan privasi
          masing-masing pihak (Apple dan Google).
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-9">
        <h2>
          <span className="sec-num" aria-hidden="true">
            9
          </span>{" "}
          Penyimpanan dan Penghapusan Data
        </h2>
        <p>
          Karena seluruh profil, foto, jadwal acara, dan koleksi tampilan
          tersimpan secara lokal di perangkat Anda, data tersebut tetap berada
          di perangkat Anda sampai Anda mengubah atau menghapusnya di dalam
          Aplikasi, mengulangi pemindaian profil, atau menghapus Aplikasi dari
          perangkat Anda.
        </p>
        <p>
          Menghapus Aplikasi Lume Style dari perangkat Anda akan menghapus
          seluruh data profil, acara, dan tampilan yang tersimpan secara lokal.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-10">
        <h2>
          <span className="sec-num" aria-hidden="true">
            10
          </span>{" "}
          Privasi Anak
        </h2>
        <p>
          Lume Style ditujukan untuk pengguna berusia{" "}
          <strong>18 tahun ke atas</strong>.
        </p>
        <p>
          Lume Style tidak secara sengaja meminta atau mengumpulkan informasi
          pribadi dari anak-anak. Jika Anda yakin bahwa seorang anak telah
          memberikan informasi pribadi kepada kami, silakan hubungi kami melalui
          informasi kontak di bawah.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-11">
        <h2>
          <span className="sec-num" aria-hidden="true">
            11
          </span>{" "}
          Pilihan Privasi Anda
        </h2>
        <p>
          Anda dapat memilih untuk memberikan atau mencabut izin akses Kamera
          dan Galeri Foto kapan saja melalui Pengaturan iOS di perangkat Anda.
        </p>
        <p>
          Anda juga dapat menolak pengunggahan pencarian visual ke Google Lens,
          mengubah ukuran tubuh secara manual, menghapus acara, atau menghapus
          Aplikasi dari perangkat Anda kapan saja.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-12">
        <h2>
          <span className="sec-num" aria-hidden="true">
            12
          </span>{" "}
          Perubahan pada Kebijakan Privasi
        </h2>
        <p>
          Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu untuk
          mencerminkan perubahan pada Lume Style, fitur-fiturnya, atau
          persyaratan yang berlaku.
        </p>
        <p>
          Jika kami melakukan perubahan, kami akan memperbarui tanggal{" "}
          <strong>&quot;Terakhir Diperbarui&quot;</strong> di bagian atas
          Kebijakan Privasi ini.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-13">
        <h2>
          <span className="sec-num" aria-hidden="true">
            13
          </span>{" "}
          Hubungi Kami
        </h2>
        <p>
          Jika Anda memiliki pertanyaan, kekhawatiran, atau permintaan mengenai
          Kebijakan Privasi ini atau praktik privasi Lume Style, silakan hubungi
          pengembang Lume Style melalui:
        </p>

        <div className="contact-card">
          <h3>Lume Style Developers</h3>
          <p>
            Email:{" "}
            <a href="mailto:bryansamuelangka@gmail.com">
              bryansamuelangka@gmail.com
            </a>
          </p>
          <p>Kami berupaya merespons semua pertanyaan sesegera mungkin.</p>
        </div>
      </div>

      <div className="closing-statement">
        <strong>
          Dengan menggunakan Lume Style, Anda menyatakan bahwa Anda telah
          membaca dan memahami Kebijakan Privasi ini.
        </strong>
      </div>
    </>
  );
}
