import Link from "next/link";

export const metadata = { title: "KVKK Aydınlatma Metni — Lune Dream" };

export default function KVKKPage() {
  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-16">
      <article className="max-w-2xl w-full">
        <Link href="/" className="text-sm mb-8 block" style={{ color: "var(--text-secondary)" }}>← Geri</Link>
        <h1 className="text-3xl font-bold mb-6">KVKK Aydınlatma Metni</h1>
        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>Son güncelleme: 15 Mart 2026</p>

        <div className="space-y-6 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>
          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">1. Veri Sorumlusu</h2>
            <p>Lune Dream uygulaması olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) kapsamında veri sorumlusu sıfatıyla kişisel verilerinizi işlemekteyiz.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">2. İşlenen Kişisel Veriler</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Anonim kimlik tanımlayıcısı (e-posta veya kişisel bilgi gerekmez)</li>
              <li>Uyku alışkanlıkları ve anket yanıtları</li>
              <li>Rüya günlüğü metin içerikleri</li>
              <li>Uygulama kullanım verileri</li>
              <li>Cihaz bildirim tokeni (isteğe bağlı)</li>
              <li>Dil tercihi</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">3. Verilerin İşlenme Amaçları</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Kişiselleştirilmiş uyku koçluğu ve AI analiz hizmeti sunmak</li>
              <li>Rüya yorumlama hizmeti sağlamak</li>
              <li>Uyku ilerlemenizi takip etmek</li>
              <li>Bildirim göndermek (izin verildiğinde)</li>
              <li>Uygulama deneyimini iyileştirmek</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">4. Verilerin Aktarıldığı Taraflar</h2>
            <p>Verileriniz aşağıdaki üçüncü taraf hizmet sağlayıcılarla paylaşılabilir:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Google Firebase:</strong> Kimlik doğrulama, veritabanı ve depolama</li>
              <li><strong>Google Gemini AI:</strong> Rüya analizi ve uyku koçluğu</li>
              <li><strong>Expo:</strong> Uygulama dağıtımı ve bildirimler</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">5. Veri Saklama Süresi</h2>
            <p>Verileriniz uygulamayı kullandığınız süre boyunca saklanır. Hesabınızın silinmesini istediğinizde tüm verileriniz kalıcı olarak silinir.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">6. Haklarınız (KVKK Madde 11)</h2>
            <p>KVKK kapsamında aşağıdaki haklara sahipsiniz:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
              <li>İşlenmişse bilgi talep etme</li>
              <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
              <li>Aktarıldığı üçüncü kişileri bilme</li>
              <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme</li>
              <li>Silinmesini veya yok edilmesini isteme</li>
              <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">7. İletişim</h2>
            <p>KVKK kapsamındaki talepleriniz için: <a href="mailto:support@lunedream.com">support@lunedream.com</a></p>
          </section>
        </div>
      </article>
    </div>
  );
}
