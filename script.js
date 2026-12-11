document.addEventListener("DOMContentLoaded", function () {
    const heartButton = document.getElementById("heartButton");
    const countText = document.getElementById("count");
    const challengeMessage = document.getElementById("challengeMessage");
    const nextButton = document.getElementById("nextButton");
    const nextPageButton = document.getElementById("nextPageButton");
    const replyButton = document.getElementById("replyButton");
    const replyArea = document.getElementById("replyArea");
    const sendButton = document.getElementById("sendButton");
    const replyText = document.getElementById("replyText");

    // GANTI NOMOR INI DENGAN NOMOR WHATSAPP KAMU
    // Gunakan kode negara 62, tanpa tanda + atau angka 0 di depan.
    const nomorWhatsApp = "628XXXXXXXXXX";

    let jumlahKlik = 0;
    const targetKlik = 25;

    function showPage(number) {
        document.querySelectorAll(".page").forEach(function (page) {
            page.classList.remove("active");
        });

        document.getElementById("page" + number).classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    heartButton.addEventListener("click", function () {
        if (jumlahKlik >= targetKlik) return;

        jumlahKlik++;
        countText.textContent = jumlahKlik;

        if (jumlahKlik < targetKlik) {
            challengeMessage.textContent = "Sedikit lagi, semangat! ❤️";
        }

        if (jumlahKlik === targetKlik) {
            challengeMessage.textContent = "Yeayyy! Kamu berhasil! 🥳";
            heartButton.textContent = "💖";
            heartButton.disabled = true;
            nextButton.classList.remove("hidden");
        }
    });

    nextButton.addEventListener("click", function () {
        showPage(2);
    });

    nextPageButton.addEventListener("click", function () {
        showPage(3);
    });

    replyButton.addEventListener("click", function () {
        replyArea.classList.toggle("hidden");

        replyButton.textContent =
            replyArea.classList.contains("hidden") ? "Balas" : "Tutup";
    });

    sendButton.addEventListener("click", function () {
        const pesan = replyText.value.trim();

        if (pesan === "") {
            alert("Tulis balasan terlebih dahulu ya! ❤️");
            return;
        }

        if (nomorWhatsApp === "083199315827") {
            alert("Masukkan nomor WhatsApp kamu terlebih dahulu di script.js!");
            return;
        }

        const pesanLengkap =
            "Hai! Ini balasan dari website kamu 💗\n\n" + pesan;

        const linkWhatsApp =
            "https://wa.me/" + nomorWhatsApp +
            "?text=" + encodeURIComponent(pesanLengkap);

        window.open(linkWhatsApp, "_blank");
    });
});