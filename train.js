import tf from '@tensorflow/tfjs';
tf.env().set('PROD', true);
import '@tensorflow/tfjs-node-gpu';
import fs from 'fs';
import yargs from 'yargs';
import { parse } from 'csv-parse/sync';
import path from 'path';

const argv = yargs(process.argv.slice(2)).options({
    modelName: { type: 'string', default: 'en-hisyeo', alias: 'm' },
    epochs: { type: 'number', default: 100, alias: 'e' },
    learningRate: { type: 'number', default: 0.001, alias: 'lr' },
}).argv;

const translationsCsvPath = 'translations.csv';

function buildVocabulary(sentences) {
  const vocab = new Set();
  sentences.forEach(sentence => {
    sentence.split(' ').forEach(word => {
      vocab.add(word);
    });
  });
  const wordToIndex = {};
  const indexToWord = {};
  // Add special tokens
  wordToIndex['<pad>'] = 0;
  indexToWord[0] = '<pad>';
  wordToIndex['<start>'] = 1;
  indexToWord[1] = '<start>';
  wordToIndex['<end>'] = 2;
  indexToWord[2] = '<end>';
  
  let index = 3;
  for (const word of vocab) {
    wordToIndex[word] = index;
    indexToWord[index] = word;
    index++;
  }
  return { wordToIndex, indexToWord, vocabSize: Object.keys(wordToIndex).length };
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

function sentencesToSequences(sentences, wordToIndex, maxLen) {
    const sequences = sentences.map(sentence => {
        let sequence = sentence.split(' ').map(word => wordToIndex[word] || 0);
        return [wordToIndex['<start>'], ...sequence, wordToIndex['<end>']];
    });

    const paddedSequences = padSequences(sequences, maxLen);
    return tf.tensor2d(paddedSequences, [paddedSequences.length, maxLen]);
}

async function main() {
  if (!fs.existsSync(translationsCsvPath)) {
    console.log("No translations.csv file found. Please add some data using 'node index.js'");
    return;
  }

  const data = fs.readFileSync(translationsCsvPath, { encoding: 'utf-8' });
  const records = parse(data, { columns: true, skip_empty_lines: true });

  
  const parseTreeSentences = records.map(record => record.parse_tree.replace(/\(|\)/g, '').trim());
  const hisyeoSentences = records.map(record => record.hisyeo);
  const englishSentences = records.map(record => record.english);

  if (hisyeoSentences.length < 2) {
    console.log("Not enough data to train. Please add at least 2 translations using 'node index.js'");
    return;
  }

  const hisyeoVocab = buildVocabulary(hisyeoSentences);
  const englishVocab = buildVocabulary(englishSentences);
  const parseTreeVocab = buildVocabulary(parseTreeSentences);

  const maxHisyeoLen = Math.max(...hisyeoSentences.map(s => s.split(' ').length)) + 2;
  const maxEnglishLen = Math.max(...englishSentences.map(s => s.split(' ').length)) + 2;
  const maxParseTreeLen = Math.max(...parseTreeSentences.map(s => s.split(' ').length)) + 2;
  const maxLen = Math.max(maxHisyeoLen, maxParseTreeLen);

  const hisyeoSequences = sentencesToSequences(hisyeoSentences, hisyeoVocab.wordToIndex, maxLen);
  const englishSequences = sentencesToSequences(englishSentences, englishVocab.wordToIndex, maxEnglishLen);
  const parseTreeSequences = sentencesToSequences(parseTreeSentences, parseTreeVocab.wordToIndex, maxLen);

  const embeddingDim = 32;
  const units = 64;
  const batchSize = 1;

  const encoderInput = tf.input({shape: [maxEnglishLen], name: 'encoder_input'});
  const encoderEmbedding = tf.layers.embedding({inputDim: englishVocab.vocabSize, outputDim: embeddingDim, name: 'encoder_embedding'}).apply(encoderInput);
  const encoder = tf.layers.lstm({units, returnState: true, name: 'encoder_lstm'});
  const [_, stateH, stateC] = encoder.apply(encoderEmbedding);
  const encoderStates = [stateH, stateC];

  const decoderInput = tf.input({shape: [maxLen - 1], name: 'decoder_input'});
  const decoderEmbedding = tf.layers.embedding({inputDim: hisyeoVocab.vocabSize, outputDim: embeddingDim, name: 'decoder_embedding'}).apply(decoderInput);
  const decoderLstm = tf.layers.lstm({units, returnSequences: true, name: 'decoder_lstm'});
  const decoderOutput = decoderLstm.apply(decoderEmbedding, {initialState: encoderStates});
  
  const translationDense = tf.layers.dense({units: hisyeoVocab.vocabSize, activation: 'softmax', name: 'translation_output'});
  const translationOutput = translationDense.apply(decoderOutput);

  const parseTreeDense = tf.layers.dense({units: parseTreeVocab.vocabSize, activation: 'softmax', name: 'parse_tree_output'});
  const parseTreeOutput = parseTreeDense.apply(decoderOutput);

  const model = tf.model({inputs: [encoderInput, decoderInput], outputs: [translationOutput, parseTreeOutput]});
  model.compile({
      optimizer: tf.train.adam(argv.learningRate), 
      loss: {'translation_output': 'sparseCategoricalCrossentropy', 'parse_tree_output': 'sparseCategoricalCrossentropy'},
      lossWeights: {'translation_output': 1.0, 'parse_tree_output': 0.2}
    });
  model.summary();

  const decoderInputData = hisyeoSequences.slice([0, 0], [hisyeoSequences.shape[0], hisyeoSequences.shape[1] - 1]);
  let decoderTargetData = hisyeoSequences.slice([0, 1], [hisyeoSequences.shape[0], hisyeoSequences.shape[1] - 1]);
  decoderTargetData = decoderTargetData.reshape([...decoderTargetData.shape, 1]);

  let parseTreeTargetData = parseTreeSequences.slice([0, 1], [parseTreeSequences.shape[0], parseTreeSequences.shape[1] - 1]);
  parseTreeTargetData = parseTreeTargetData.reshape([...parseTreeTargetData.shape, 1]);

  console.log(`Training ${argv.modelName} model...`);
  await model.fit([englishSequences, decoderInputData], [decoderTargetData, parseTreeTargetData], {
    batchSize,
    epochs: argv.epochs,
    callbacks: {
      onEpochEnd: (epoch, logs) => {
        console.log(`Epoch ${epoch + 1}/${argv.epochs}: loss = ${logs.loss.toFixed(4)}`);
      }
    }
  });

  console.log("Training complete.");

  const weightData = {};
  for(const layer of model.layers) {
      const weights = layer.getWeights();
      if (weights.length > 0) {
          weightData[layer.name] = await Promise.all(weights.map(async (w) => {
              const data = await w.data();
              return {
                  data: Array.from(data),
                  shape: w.shape
              };
          }));
      }
  }

  fs.writeFileSync(path.join('.', 'models', `${argv.modelName}-model-weights.json`), JSON.stringify(weightData));
  console.log(`Model weights saved to ${argv.modelName}-model-weights.json`);

  const metadata = {
      hisyeoVocab,
      englishVocab,
      parseTreeVocab,
      maxLen,
      maxEnglishLen
  };
  fs.writeFileSync(path.join('.', 'models', `${argv.modelName}-model-metadata.json`), JSON.stringify(metadata));
  console.log(`Model metadata saved to ${argv.modelName}-model-metadata.json`);
}

main();
