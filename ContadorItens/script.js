var video = document.getElementById("video");
var canvas = document.getElementById("canvas");
var btn = document.getElementById("capture");
var resultado = document.getElementById("resultado");
var ctx = canvas.getContext("2d");
// Ativa câmera
navigator.mediaDevices.getUserMedia({ video: true })
    .then(function (stream) {
    video.srcObject = stream;
})
    .catch(function (err) {
    alert("Erro ao acessar câmera");
});
btn.addEventListener("click", function () {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);
    var qtd = contarObjetos();
    resultado.innerText = "\uD83D\uDD29 Parafusos detectados: ".concat(qtd);
});
// CONTAGEM SIMPLIFICADA (por contraste)
function contarObjetos() {
    var imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    var data = imageData.data;
    var pontosEscuros = 0;
    for (var i = 0; i < data.length; i += 4) {
        var r = data[i];
        var g = data[i + 1];
        var b = data[i + 2];
        var brilho = (r + g + b) / 3;
        if (brilho < 80) {
            pontosEscuros++;
        }
    }
    // Ajuste empírico (depende da imagem)
    return Math.floor(pontosEscuros / 1500);
}
