function unescapeUnicode(text) {
    return decodeURIComponent(JSON.parse(`"${text.replaceAll('"', '\\"')}"`))
}

function pad(dayOrMonth) {
    if (dayOrMonth > 9) return dayOrMonth;
    else return `0${dayOrMonth}`
}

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
    const trainingProgress = $('#training-progress');
    const trainingStatus = $('#training-status');
    const hisyeoValidationStatus = $('<div id="hisyeo-validation-status"></div>');
    hisyeoInput.after(hisyeoValidationStatus);


    const socket = new WebSocket(`ws://localhost:3000`);

    socket.onmessage = (event) => {
        const epochCapture = event.data.match(/Epoch (\d+) \/ (\d+)/)
        if (epochCapture) {
            const percentage = (Number(epochCapture[1]) / Number(epochCapture[2])) * 100
            trainingProgress.html(`<div class="progress-bar" role="progressbar" style="width: ${percentage}%" aria-valuenow="${epochCapture[1]}" aria-valuemin="0" aria-valuemax="${epochCapture[2]}">${epochCapture[1]}</div>`)
        }
        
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
                models.forEach((model, i, arr) => {
                    modelSelect.append(`<option value="${model}" ${arr.length - 1 == i ? 'selected' : ''}>${model}</option>`);
                });
                const d = new Date()
                const [yyyy, mm, dd] = [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())]
                const newVersion = Number(models.at(-1).match(/v(\d+)/)?.[1]) + 1
                modelNameInput.val(`${yyyy}${mm}${dd}-v${newVersion}`)
            }
        });
    }

    fetchModels();

    hisyeoInput.on('keyup', () => {
        const text = hisyeoInput.val();
        if (text) {
            $.ajax({
                url: '/api/validate-hisyeo',
                method: 'POST',
                contentType: 'application/json',
                data: JSON.stringify({ text }),
                success: (data) => {
                    if (!text.trim().length) {
                        hisyeoInput.removeClass('is-valid');
                        hisyeoInput.addClass('is-invalid');
                        hisyeoValidationStatus.html([
                            '<p class="text-danger">Must provide at least one Hîsyêô word.</p>',
                            ...data.errors.map(e => `<p class="text-danger">${unescapeUnicode(e.msg)}</p>`)
                        ].join(''));
                    } else if (!['.', '?'].includes(text.at(-1))) {
                        hisyeoInput.removeClass('is-valid');
                        hisyeoInput.addClass('is-invalid');
                        hisyeoValidationStatus.html([
                            '<p class="text-danger">Must provide sentence final punctuation.</p>',
                            ...data.errors.map(e => `<p class="text-danger">${unescapeUnicode(e.msg)}</p>`)
                        ].join(''));
                    } else if (data.isValid) {
                        hisyeoInput.removeClass('is-invalid');
                        hisyeoInput.addClass('is-valid');
                        hisyeoValidationStatus.empty();
                    } else {
                        hisyeoInput.removeClass('is-valid');
                        hisyeoInput.addClass('is-invalid');
                        hisyeoValidationStatus.html(data.errors.map(e => `<p class="text-danger">${e.msg}</p>`).join(''));
                    }
                }
            });
        }
    });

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
                    hisyeoInput.removeClass('is-valid is-invalid');
                    hisyeoValidationStatus.empty();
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

    let validTranslations = [];

    $('#upload-csv-button').click(() => {
        const file = $('#csv-file-input')[0].files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const content = e.target.result;
                $.ajax({
                    url: '/api/validate-csv',
                    method: 'POST',
                    contentType: 'application/json',
                    data: JSON.stringify({ csv: content }),
                    success: (data) => {
                        validTranslations = data.filter(item => item.isValid);
                        const invalidTranslations = data.filter(item => !item.isValid);

                        let modalBody = '<div class="alert alert-success"><strong>Valid Translations:</strong></div>';
                        modalBody += '<ul>';
                        validTranslations.forEach(item => {
                            modalBody += `<li>${item.english} -> ${item.hisyeo}</li>`;
                        });
                        modalBody += '</ul>';

                        if (invalidTranslations.length > 0) {
                            modalBody += '<div class="alert alert-danger mt-3"><strong>Invalid Translations:</strong></div>';
                            modalBody += '<ul>';
                            invalidTranslations.forEach(item => {
                                modalBody += `<li>${item.english} -> ${item.hisyeo}</li>`;
                            });
                            modalBody += '</ul>';
                        }

                        $('#validation-modal-body').html(modalBody);
                        $('#validation-modal').modal('show');
                    }
                });
            };
            reader.readAsText(file);
        }
    });

    $('#confirm-append-button').click(() => {
        if (validTranslations.length > 0) {
            $.ajax({
                url: '/api/append-csv',
                method: 'POST',
                contentType: 'application/json',
                data: JSON.stringify({ translations: validTranslations }),
                success: () => {
                    alert('Translations appended successfully!');
                    $('#validation-modal').modal('hide');
                },
                error: (err) => {
                    alert('Error appending translations: ' + err.responseText);
                }
            });
        }
    });
});
