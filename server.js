import express from 'express';
import bodyParser from 'body-parser';
import fs from 'fs';

import { createObjectCsvWriter } from 'csv-writer';
import { input, layers, model as _model, tensor, tensor2d, topk as _topk, mod } from '@tensorflow/tfjs-node-gpu';
import { spawn } from 'child_process';
import ws, { WebSocketServer } from 'ws';
import antlr4 from 'antlr4';
import HisyeoLexer from './grammar/HisyeoLexer.js';
import HisyeoParser from './grammar/HisyeoParser.js';
import { parse } from 'csv-parse/sync';
import path from 'path';

const app = express();
const port = 3000;

// WebSocket server
const wss = new WebSocketServer({ noServer: true });

const server = app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
    loadModels();
});

server.on('upgrade', (request, socket, head) => {
    wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
    });
});

wss.on('connection', ws => {
    console.log('Client connected to WebSocket');
});

app.use(express.static('public'));
app.use(bodyParser.json({ limit: '50mb' }));

// Translation logic from translate-english.js
let encoder, decoder, metadata;

async function loadModels(preferredModel) {
    const modelFolder = path.join('.', 'models')
    console.log('readDirSync():', fs.readdirSync(modelFolder))
    const modelName = preferredModel ?? fs.readdirSync(modelFolder)
        .filter(filename => filename.endsWith('model-metadata.json'))
        .at(-1)
        .split('-model-metadata')
        .at(0)


    const modelPath = path.join(modelFolder, `${modelName}-model-weights.json`);
    const metadataPath = path.join(modelFolder, `${modelName}-model-metadata.json`);

    if (!fs.existsSync || !fs.existsSync(metadataPath)) {
        console.error(`Model files not found for ${modelName}`);
        return;
    }

    metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf-8'));
    const { hisyeoVocab, englishVocab, maxLen, maxEnglishLen } = metadata;

    const weightData = JSON.parse(fs.readFileSync(modelPath, 'utf-8'));

    const embeddingDim = 32;
    const units = 64;

    function createEncoderModel() {
        const encoderInput = input({shape: [maxEnglishLen], name: 'encoder_input'});
        const encoderEmbedding = layers.embedding({inputDim: englishVocab.vocabSize, outputDim: embeddingDim, name: 'encoder_embedding'}).apply(encoderInput);
        const encoder = layers.lstm({units, returnState: true, name: 'encoder_lstm'});
        const [_, stateH, stateC] = encoder.apply(encoderEmbedding);
        const encoderStates = [stateH, stateC];

        return _model({inputs: encoderInput, outputs: encoderStates});
    }

    function createDecoderModel() {
        const decoderInput = input({shape: [1], name: 'decoder_input'});
        const decoderStateInputH = input({shape: [units], name: 'decoder_state_h'});
        const decoderStateInputC = input({shape: [units], name: 'decoder_state_c'});
        const encoderStates = [decoderStateInputH, decoderStateInputC];

        const decoderEmbedding = layers.embedding({inputDim: hisyeoVocab.vocabSize, outputDim: embeddingDim, name: 'decoder_embedding'});
        const embeddedDecoderInput = decoderEmbedding.apply(decoderInput);

        const decoderLstm = layers.lstm({units, returnSequences: true, returnState: true, name: 'decoder_lstm'});
        const [decoderOutputs, stateH, stateC] = decoderLstm.apply(embeddedDecoderInput, {initialState: encoderStates});

        const translationDense = layers.dense({units: hisyeoVocab.vocabSize, activation: 'softmax', name: 'translation_output'});
        const translationOutput = translationDense.apply(decoderOutputs);

        const parseTreeDense = layers.dense({units: metadata.parseTreeVocab.vocabSize, activation: 'softmax', name: 'parse_tree_output'});
        const parseTreeOutput = parseTreeDense.apply(decoderOutputs);

        return _model({inputs: [decoderInput, decoderStateInputH, decoderStateInputC], outputs: [translationOutput, parseTreeOutput, stateH, stateC]});
    }

    encoder = createEncoderModel();
    decoder = createDecoderModel();

    for (const layer of encoder.layers) {
        if (weightData[layer.name]) {
            layer.setWeights(weightData[layer.name].map(w => tensor(w.data, w.shape)));
        }
    }

    for (const layer of decoder.layers) {
        if (weightData[layer.name]) {
            layer.setWeights(weightData[layer.name].map(w => tensor(w.data, w.shape)));
        }
    }

    console.log(`Encoder and Decoder models for ${modelName} loaded successfully.`);
}

function sentencesToSequences(sentences, wordToIndex, maxLen) {
    const sequences = sentences.map(sentence => {
        let sequence = sentence.split(' ').map(word => wordToIndex[word] || 0);
        return [wordToIndex['<start>'], ...sequence, wordToIndex['<end>']];
    });

    const paddedSequences = padSequences(sequences, maxLen);
    return tensor2d(paddedSequences, [paddedSequences.length, maxLen]);
}

function padSequences(sequences, maxLen, padding = 'post', truncating = 'post', value = 0) {
    return sequences.map(seq => {
        let newSeq = [...seq];
        if (newSeq.length > maxLen) {
            if (truncating === 'pre') {
                newSeq.splice(0, newSeq.length - maxLen);
            } else {
                newSeq.splice(maxLen, newSeq.length - maxLen);
            }
        }

        if (newSeq.length < maxLen) {
            const pad = [];
            for (let i = 0; i < maxLen - newSeq.length; ++i) {
                pad.push(value);
            }
            if (padding === 'pre') {
                newSeq = pad.concat(newSeq);
            } else {
                newSeq = newSeq.concat(pad);
            }
        }

        return newSeq;
    });
}


function getValidNextTokens(partialSentence) {
    const chars = new antlr4.InputStream(partialSentence);
    const lexer = new HisyeoLexer(chars);
    const tokens = new antlr4.CommonTokenStream(lexer);
    const parser = new HisyeoParser(tokens);
    
    const atn = parser.atn;
    let state = atn.states[0];
    
    for (const token of tokens.tokens) {
        if (token.type === antlr4.Token.EOF) {
            break;
        }
        const transition = state.transitions.find(t => t.matches(token.type, 0, 1));
        if (transition) {
            state = transition.target;
        } else {
            return new Set();
        }
    }

    const validTokens = new antlr4.IntervalSet();
    for (const transition of state.transitions) {
        if (transition.label) {
            validTokens.addSet(transition.label);
        }
    }

    const validTokenIds = new Set();
    if (validTokens.intervals) {
        for (const interval of validTokens.intervals) {
            for (let i = interval.start; i <= interval.stop; i++) {
                validTokenIds.add(i);
            }
        }
    }
    return validTokenIds;
}

async function translate(sentence, beamWidth = 3) {
    const { hisyeoVocab, englishVocab, maxLen, maxEnglishLen } = metadata;
    let englishSequence = sentencesToSequences([sentence], englishVocab.wordToIndex, maxEnglishLen);

    let initialStates = encoder.predict(englishSequence);
    
    let beams = [{
        sequence: [hisyeoVocab.wordToIndex['<start>']],
        score: 0.0,
        states: initialStates
    }];

    for (let i = 0; i < maxLen; i++) {
        let allCandidates = [];
        for (const beam of beams) {
            const lastToken = beam.sequence[beam.sequence.length - 1];
            if (lastToken === hisyeoVocab.wordToIndex['<end>'] || lastToken === hisyeoVocab.wordToIndex['<pad>']) {
                allCandidates.push(beam);
                continue;
            }

            const targetSeq = tensor2d([[lastToken]]);
            const [translationOutput, , h, c] = decoder.predict([targetSeq, ...beam.states]);
            const output = translationOutput;
            
            const partialSentence = beam.sequence.slice(1).map(idx => hisyeoVocab.indexToWord[idx]).join(' ');
            const validNextTokens = getValidNextTokens(partialSentence);
            const outputData = output.dataSync();
            console.log('output shape:', output.shape);
            console.log('output data:', outputData);
            // console.log('filteredProbs:', filteredProbs);

            let filteredProbs = [];
            for (let j = 0; j < outputData.length; j++) {
                if (validNextTokens.has(j)) {
                    filteredProbs.push({prob: outputData[j], index: j});
                }
            }

            if (filteredProbs.length === 0) {
                const predictedTokenIndex = output.argMax(-1).dataSync()[0];
                filteredProbs.push({prob: 1.0, index: predictedTokenIndex});
            }

            for (const prob of filteredProbs) {
                const newCandidate = {
                    sequence: [...beam.sequence, prob.index],
                    score: beam.score - Math.log(prob.prob),
                    states: [h, c]
                };
                allCandidates.push(newCandidate);
            }
        }

        allCandidates.sort((a, b) => a.score - b.score);
        beams = allCandidates.slice(0, beamWidth);

        if (beams.every(beam => beam.sequence[beam.sequence.length - 1] === hisyeoVocab.wordToIndex['<end>'])) {
            break;
        }
    }

    const bestBeam = beams[0];
    const result = bestBeam.sequence.slice(1, -1).map(idx => hisyeoVocab.indexToWord[idx]).join(' ');
    return result;
}

// API Endpoints

const csvWriter = createObjectCsvWriter({
    path: 'translations.csv',
    header: [
        { id: 'hisyeo', title: 'hisyeo' },
        { id: 'parse_tree', title: 'parse_tree' },
        { id: 'english', title: 'english' },
    ],
    append: true,
});

app.post('/api/translations', (req, res) => {
    const { english, hisyeo } = req.body;

    if (!english || !hisyeo) {
        return res.status(400).send('Both English and Hisyeo translations are required.');
    }

    const chars = new antlr4.InputStream(hisyeo);
    const lexer = new HisyeoLexer(chars);
    const tokens = new antlr4.CommonTokenStream(lexer);
    const parser = new HisyeoParser(tokens);
    const tree = parser.sentences();
    const parse_tree = tree.toStringTree(parser.ruleNames);

    const records = [{ english, hisyeo, parse_tree }];

    csvWriter.writeRecords(records)
        .then(() => {
            res.status(201).send('Translation added successfully.');
        })
        .catch((err) => {
            console.error(err);
            res.status(500).send('Error adding translation.');
        });
});

app.post('/api/translate', async (req, res) => {
    console.log('Translating...')
    const { sentence, model } = req.body;

    if (!sentence) {
        return res.status(400).send('Sentence is required.');
    }

    try {
        console.log(`Loading model '${model}'`)
        await loadModels(model);
        console.log(`Translating sentence '${sentence}'`)
        const translation = await translate(sentence);
        console.log(`Returning translation '${translation}'`)
        res.json({ translation });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error translating sentence.');
    }
});

app.get('/api/models', (req, res) => {
    fs.readdir('models', (err, files) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error reading models.');
        }

        const models = files
            .filter(file => file.endsWith('-model-metadata.json'))
            .map(file => file.replace('-model-metadata.json', ''));
        
        res.json(models);
    });
});

app.post('/api/models', (req, res) => {
    const { modelName, epochs, learningRate } = req.body;

    if (!modelName) {
        return res.status(400).send('Model name is required.');
    }

    const trainProcess = spawn('node', ['train.js', '--modelName', modelName, '--epochs', epochs, '--learningRate', learningRate]);

    trainProcess.stdout.on('data', (data) => {
        wss.clients.forEach(client => {
            if (client.readyState === ws.OPEN) {
                client.send(data.toString());
            }
        });
    });

    trainProcess.stderr.on('data', (data) => {
        wss.clients.forEach(client => {
            if (client.readyState === ws.OPEN) {
                client.send(data.toString());
            }
        });
    });

    trainProcess.on('close', (code) => {
        wss.clients.forEach(client => {
            if (client.readyState === ws.OPEN) {
                client.send(`Training process for ${modelName} started.`);
            }
        });
        res.status(200).send(`Training process for ${modelName} finished with code ${code}.`);
    });
});

class ErrorListener extends antlr4.error.ErrorListener {
    constructor() {
        super();
        this.errors = [];
    }

    syntaxError(recognizer, offendingSymbol, line, column, msg, e) {
        this.errors.push({ line, column, msg });
    }
}

app.post('/api/validate-csv', (req, res) => {
    const { csv } = req.body;
    const records = parse(csv, { columns: false, skip_empty_lines: true });

    const validationResults = records.map(record => {
        const [ Hisyeo, English ] = record;
        const chars = new antlr4.InputStream(Hisyeo);
        const lexer = new HisyeoLexer(chars);
        const tokens = new antlr4.CommonTokenStream(lexer);
        const parser = new HisyeoParser(tokens);
        const errorListener = new ErrorListener();
        parser.removeErrorListeners();
        parser.addErrorListener(errorListener);
        lexer.removeErrorListeners();
        lexer.addErrorListener(errorListener);
        parser.sentences();

        return {
            english: English,
            hisyeo: Hisyeo,
            isValid: errorListener.errors.length === 0
        };
    });

    res.json(validationResults);
});

app.post('/api/append-csv', (req, res) => {
    const { translations } = req.body;

    const records = translations.map(translation => {
        const { english, hisyeo } = translation;
        const chars = new antlr4.InputStream(hisyeo);
        const lexer = new HisyeoLexer(chars);
        const tokens = new antlr4.CommonTokenStream(lexer);
        const parser = new HisyeoParser(tokens);
        const tree = parser.sentences();
        const parse_tree = tree.toStringTree(parser.ruleNames);

        return { english, hisyeo, parse_tree };
    });

    csvWriter.writeRecords(records)
        .then(() => {
            res.status(201).send('Translations appended successfully.');
        })
        .catch((err) => {
            console.error(err);
            res.status(500).send('Error appending translations.');
        });
});