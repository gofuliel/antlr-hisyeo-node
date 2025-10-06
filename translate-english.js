const tf = require('@tensorflow/tfjs');
const fs = require('fs');
const { HisyeoLexer } = require('./grammar/HisyeoLexer');
const { HisyeoParser } = require('./grammar/HisyeoParser');
const antlr4 = require('antlr4/index');
const { ATN } = require('antlr4/atn/ATN');
const { IntervalSet } = require('antlr4/IntervalSet');

const metadata = JSON.parse(fs.readFileSync('en-hisyeo-model-metadata.json', 'utf-8'));
const { hisyeoVocab, englishVocab, maxHisyeoLen, maxEnglishLen } = metadata;

const embeddingDim = 32;
const units = 64;

function createEncoderModel() {
    const encoderInput = tf.input({shape: [maxEnglishLen], name: 'encoder_input'});
    const encoderEmbedding = tf.layers.embedding({inputDim: englishVocab.vocabSize, outputDim: embeddingDim, name: 'encoder_embedding'}).apply(encoderInput);
    const encoder = tf.layers.lstm({units, returnState: true, name: 'encoder_lstm'});
    const [_, stateH, stateC] = encoder.apply(encoderEmbedding);
    const encoderStates = [stateH, stateC];

    return tf.model({inputs: encoderInput, outputs: encoderStates});
}

function createDecoderModel() {
    const decoderInput = tf.input({shape: [1], name: 'decoder_input'});
    const decoderStateInputH = tf.input({shape: [units], name: 'decoder_state_h'});
    const decoderStateInputC = tf.input({shape: [units], name: 'decoder_state_c'});
    const encoderStates = [decoderStateInputH, decoderStateInputC];

    const decoderEmbedding = tf.layers.embedding({inputDim: hisyeoVocab.vocabSize, outputDim: embeddingDim, name: 'decoder_embedding'});
    const embeddedDecoderInput = decoderEmbedding.apply(decoderInput);

    const decoderLstm = tf.layers.lstm({units, returnSequences: true, returnState: true, name: 'decoder_lstm'});
    const [decoderOutputs, stateH, stateC] = decoderLstm.apply(embeddedDecoderInput, {initialState: encoderStates});

    const decoderDense = tf.layers.dense({units: hisyeoVocab.vocabSize, activation: 'softmax', name: 'decoder_dense'});
    const output = decoderDense.apply(decoderOutputs);

    return tf.model({inputs: [decoderInput, decoderStateInputH, decoderStateInputC], outputs: [output, stateH, stateC]});
}

async function loadModels() {
    const weightData = JSON.parse(fs.readFileSync('en-hisyeo-model-weights.json', 'utf-8'));
    
    const encoder = createEncoderModel();
    const decoder = createDecoderModel();

    for (const layer of encoder.layers) {
        if (weightData[layer.name]) {
            layer.setWeights(weightData[layer.name].map(w => tf.tensor(w.data, w.shape)));
        }
    }

    for (const layer of decoder.layers) {
        if (weightData[layer.name]) {
            layer.setWeights(weightData[layer.name].map(w => tf.tensor(w.data, w.shape)));
        }
    }

    console.log("Encoder and Decoder models loaded successfully.");
    return { encoder, decoder };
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

    const validTokens = new IntervalSet();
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


function sentencesToSequences(sentences, wordToIndex, maxLen) {
    const sequences = sentences.map(sentence => {
        let sequence = sentence.split(' ').map(word => wordToIndex[word] || 0);
        return [wordToIndex['<start>'], ...sequence, wordToIndex['<end>']];
    });

    const paddedSequences = padSequences(sequences, maxLen);
    return tf.tensor2d(paddedSequences, [paddedSequences.length, maxLen]);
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

async function translate(sentence, encoder, decoder, beamWidth = 3) {
    let englishSequence = sentencesToSequences([sentence], englishVocab.wordToIndex, maxEnglishLen);

    let initialStates = encoder.predict(englishSequence);
    
    let beams = [{
        sequence: [hisyeoVocab.wordToIndex['<start>']],
        score: 0.0,
        states: initialStates
    }];

    for (let i = 0; i < maxHisyeoLen; i++) {
        let allCandidates = [];
        for (const beam of beams) {
            const lastToken = beam.sequence[beam.sequence.length - 1];
            if (lastToken === hisyeoVocab.wordToIndex['<end>'] || lastToken === hisyeoVocab.wordToIndex['<pad>']) {
                allCandidates.push(beam);
                continue;
            }

            const targetSeq = tf.tensor2d([[lastToken]]);
            const [output, h, c] = decoder.predict([targetSeq, ...beam.states]);
            
            const partialSentence = beam.sequence.slice(1).map(idx => hisyeoVocab.indexToWord[idx]).join(' ');
            const validNextTokens = getValidNextTokens(partialSentence);
            const outputData = output.dataSync();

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


async function main() {
    const { encoder, decoder } = await loadModels();
    
    const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });

    readline.question('Enter a sentence in English to translate: ', async (sentence) => {
        const translation = await translate(sentence, encoder, decoder);
        console.log('Hisyeo Translation:', translation);
        readline.close();
    });
}

main();