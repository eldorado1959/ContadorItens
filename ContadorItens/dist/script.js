"use strict";
const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const btn = document.getElementById("capture");
const resultado = document.getElementById("resultado");
if (!video || !canvas || !btn || !resultado) {
    throw new Error("Elementos HTML não encontrados");
}
const ctx = canvas.getContext("2d");
if (!ctx) {
    throw new Error("Não foi possível obter o contexto do canvas");
}
// Ativa câmera
if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert("Navegador não suporta acesso à câmera");
}
else {
    navigator.mediaDevices
        .getUserMedia({ video: true })
        .then((stream) => {
        video.srcObject = stream;
    })
        .catch(() => {
        alert("Erro ao acessar câmera");
    });
}
btn.addEventListener("click", () => {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);
    const qtd = contarObjetos(ctx, canvas);
    resultado.innerText = `🔩 Parafusos detectados: ${qtd}`;
});
// CONTAGEM SIMPLIFICADA (por contraste)
function contarObjetos(ctx, canvas) {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    let pontosEscuros = 0;
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const brilho = (r + g + b) / 3;
        if (brilho < 80) {
            pontosEscuros++;
        }
    }
    // Ajuste empírico
    return Math.floor(pontosEscuros / 1500);
}
