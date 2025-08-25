// Menunggu hingga seluruh konten halaman dimuat
document.addEventListener('DOMContentLoaded', () => {

    // Memilih semua elemen yang memiliki kelas 'content-section'
    const sections = document.querySelectorAll('.content-section');

    // Mengatur opsi untuk Intersection Observer
    // 'threshold: 0.1' berarti fungsi callback akan dijalankan
    // ketika 10% dari elemen terlihat di layar.
    const options = {
        root: null, // 'null' berarti viewport browser menjadi area pengamatan
        threshold: 0.1,
        rootMargin: "0px"
    };

    // Membuat Intersection Observer baru
    // Observer ini akan "mengamati" elemen-elemen dan menjalankan fungsi
    // setiap kali kondisi 'threshold' terpenuhi.
    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            // Jika elemen tidak terlihat di layar, hentikan fungsi
            if (!entry.isIntersecting) {
                return;
            }
            
            // Jika elemen terlihat, tambahkan kelas 'visible'
            // Kelas 'visible' ini akan memicu animasi fade-in dan slide-up di CSS
            entry.target.classList.add('visible');
            
            // Setelah animasi dijalankan sekali, berhenti mengamati elemen tersebut
            // agar animasi tidak berulang setiap kali di-scroll
            observer.unobserve(entry.target);
        });
    }, options);

    // Menerapkan observer ke setiap elemen section
    sections.forEach(section => {
        observer.observe(section);
    });

});
