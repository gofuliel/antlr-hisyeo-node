$(document).ready(() => {
    const addTranslationButton = $('#add-translation-button');
    const englishInput = $('#english-input');
    const hisyeoInput = $('#hisyeo-input');
    const modelSelect = $('#model-select');
    const translateButton = $('#translate-button');
    const textToTranslate = $('#text-to-translate');
    const translationOutput = $('#translation-output');
    const trainModelButton = $('#train-model-button');
    const modelNameInput = $('#model-name');
    const epochsInput = $('#epochs');
    const learningRateInput = $('#learning-rate');
    const trainingStatus = $('#training-status');

    const socket = new WebSocket(`ws://${window.location.host}`);

    socket.onmessage = (event) => {
        trainingStatus.append(`<p>${event.data}</p>`);
        trainingStatus.scrollTop(trainingStatus[0].scrollHeight);
    };

    // Fetch models
    function fetchModels() {
        $.ajax({
            url: '/api/models',
            method: 'GET',
            success: (models) => {
                modelSelect.empty();
                models.forEach(model => {
                    modelSelect.append(`<option value="${model}">${model}</option>`);
                });
            }
        });
    }

    fetchModels();

    addTranslationButton.click(() => {
        const english = englishInput.val();
        const hisyeo = hisyeoInput.val();

        if (english && hisyeo) {
            $.ajax({
                url: '/api/translations',
                method: 'POST',
                contentType: 'application/json',
                data: JSON.stringify({ english, hisyeo }),
                success: () => {
                    alert('Translation added successfully!');
                    englishInput.val('');
                    hisyeoInput.val('');
                },
                error: (err) => {
                    alert('Error adding translation: ' + err.responseText);
                }
            });
        }
    });

    translateButton.click(() => {
        const sentence = textToTranslate.val();
        const model = modelSelect.val();

        if (sentence && model) {
            $.ajax({
                url: '/api/translate',
                method: 'POST',
                contentType: 'application/json',
                data: JSON.stringify({ sentence, model }),
                success: (data) => {
                    translationOutput.text(data.translation);
                },
                error: (err) => {
                    translationOutput.text('Error: ' + err.responseText);
                }
            });
        }
    });

    trainModelButton.click(() => {
        const modelName = modelNameInput.val();
        const epochs = epochsInput.val();
        const learningRate = learningRateInput.val();

        if (modelName) {
            trainingStatus.empty();
            $.ajax({
                url: '/api/models',
                method: 'POST',
                contentType: 'application/json',
                data: JSON.stringify({ modelName, epochs, learningRate }),
                success: (data) => {
                    trainingStatus.append(`<p><b>${data}</b></p>`);
                    fetchModels();
                },
                error: (err) => {
                    trainingStatus.append(`<p><b>Error starting training: ${err.responseText}</b></p>`);
                }
            });
        }
    });
});