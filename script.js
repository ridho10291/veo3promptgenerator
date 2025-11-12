document.getElementById('generatePrompt').addEventListener('click', function() {
    const judulScane = document.getElementById('judulScane').value;
    const deskripsiKarakterInti = document.getElementById('deskripsiKarakterInti').value;
    const detailSuaraKarakter = document.getElementById('detailSuaraKarakter').value;
    const aksiKarakter = document.getElementById('aksiKarakter').value;
    const ekspresiKarakter = document.getElementById('ekspresiKarakter').value;
    const latarTempatWaktu = document.getElementById('latarTempatWaktu').value;
    const detailVisualTambahan = document.getElementById('detailVisualTambahan').value;
    const gerakanKamera = document.getElementById('gerakanKamera').value;
    const suasanaKeseluruhan = document.getElementById('suasanaKeseluruhan').value;
    const suaraLingkunganAmbience = document.getElementById('suaraLingkunganAmbience').value;
    const dialogKarakter = document.getElementById('dialogKarakter').value;
    const negativePrompt = document.getElementById('negativePrompt').value;

    let prompt = ``;

    if (judulScane) prompt += `Judul Scane: ${judulScane}\n`;
    if (deskripsiKarakterInti) prompt += `Deskripsi Karakter Inti: ${deskripsiKarakterInti}\n`;
    if (detailSuaraKarakter) prompt += `Detail Suara Karakter: ${detailSuaraKarakter}\n`;
    if (aksiKarakter) prompt += `Aksi Karakter: ${aksiKarakter}\n`;
    if (ekspresiKarakter) prompt += `Ekspresi Karakter: ${ekspresiKarakter}\n`;
    if (latarTempatWaktu) prompt += `Latar Tempat & Waktu: ${latarTempatWaktu}\n`;
    if (detailVisualTambahan) prompt += `Detail Visual Tambahan: ${detailVisualTambahan}\n`;
    
    prompt += `Gerakan Kamera: ${gerakanKamera}\n`; // Gerakan Kamera always has a value

    if (suasanaKeseluruhan) prompt += `Suasana Keseluruhan: ${suasanaKeseluruhan}\n`;
    if (suaraLingkunganAmbience) prompt += `Suara Lingkungan/Ambience: ${suaraLingkunganAmbience}\n`;
    if (dialogKarakter) prompt += `Dialog Karakter: ${dialogKarakter}\n`;
    
    // Negative Prompt is always included
    prompt += `Negative Prompt: ${negativePrompt}`;

    document.getElementById('resultPrompt').innerText = prompt;
});
