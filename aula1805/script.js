// Caminho da pasta onde estão os arquivos do modelo treinado
const URL = "./my_model/";
let model;
let webcam;
let labelContainer;
let maxPredictions;
// Função chamada quando o usuário clica no botão "Iniciar Câmera"
async function init() {
    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";
    // Carrega o modelo treinado no Teachable Machine
    model = await tmImage.load(modelURL, metadataURL);
    // Obtém a quantidade total de classes do modelo
    maxPredictions = model.getTotalClasses();
    // Configura a webcam
    const flip = true;
    webcam = new tmImage.Webcam(300, 300, flip);
    // Solicita permissão para acessar a câmera
    await webcam.setup();
    // Inicia a webcam
    await webcam.play();
    // Inicia o loop de reconhecimento
    window.requestAnimationFrame(loop);
    // Exibe a imagem da webcam na tela
    const webcamContainer = document.getElementById("webcam-container");
    webcamContainer.innerHTML = "";
    webcamContainer.appendChild(webcam.canvas);
    // Cria os espaços onde serão exibidos os resultados
    labelContainer = document.getElementById("label-container");
    labelContainer.innerHTML = "";
    for (let i = 0; i < maxPredictions; i++) {
        const resultado = document.createElement("div");
        resultado.classList.add("classe-resultado");
        labelContainer.appendChild(resultado);
    }
}
// Atualiza a imagem da webcam continuamente
async function loop() {
    webcam.update();
    await predict();
    window.requestAnimationFrame(loop);
}
// Faz a predição com base na imagem capturada pela webcam
async function predict() {
    const prediction = await model.predict(webcam.canvas);
    for (let i = 0; i < maxPredictions; i++) {
        const nomeClasse = prediction[i].className;
        const probabilidade = prediction[i].probability.toFixed(2);
        labelContainer.childNodes[i].innerHTML =
        `${nomeClasse}: ${probabilidade}`;

    }
}