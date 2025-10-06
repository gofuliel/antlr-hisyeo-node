const fs = require('fs');
const readline = require('readline');
const antlr4 = require('antlr4/index');
const { HisyeoLexer } = require('./grammar/HisyeoLexer');
const { HisyeoParser } = require('./grammar/HisyeoParser');
const { CodeCompletionCore } = require('antlr4-c3');
const { ErrorListener } = require('antlr4/error');
const { ParseCancellationException } = require('antlr4/error/Errors');

class ThrowingErrorListener extends ErrorListener {
  static INSTANCE = new ThrowingErrorListener()

  syntaxError(recognizer, offendingSymbol, line, charPositionInLine, msg, e) {
    let error = new ParseCancellationException(`line ${line}:${charPositionInLine} ${msg}`)
    error.symbol = msg.match(/token recognition error at: '([A-Za-zÔÊÎÛôêîû]+)'/)?.[1]
    throw error
  }
}

const completer = (line) => {
    const chars = new antlr4.InputStream(line);
    const lexer = new HisyeoLexer(chars);
    lexer.removeErrorListeners()
    lexer.addErrorListener(ThrowingErrorListener.INSTANCE)

    const tokens = new antlr4.CommonTokenStream(lexer);

    const parser = new HisyeoParser(tokens);
    parser.removeErrorListeners()
    parser.addErrorListener(ThrowingErrorListener.INSTANCE)

    const lastWordPart = line.slice(line.lastIndexOf(' ') + 1);
    let hits = []

    try {
      const tree = parser.sentence()
    
      let tokenIndex = tokens.tokens.findIndex(t => t.start < line.length && t.stop + 1 > line.length);
      if (tokenIndex === -1) {
        tokenIndex = tokens.tokens.length - 1;
      }
    
      const core = new CodeCompletionCore(tree);
      const candidates = core.collectCandidates(tokenIndex);
      
      const completions = [];
      for (const [tokenId, _] of candidates.tokens) {
          const literalName = HisyeoLexer.literalNames[tokenId];
          if (typeof literalName === 'string') {
              const word = literalName.replace(/'/g, '');
              completions.push(word);
          }
      }
      
      
      hits = completions.filter((c) => c.startsWith(lastWordPart));

      return [hits, lastWordPart];

    } catch(e) {
      hits = parser.literalNames.filter(n => n?.replace("'", '')?.startsWith(e.symbol))?.map(n => n.replaceAll("'", ''))
      return [hits, lastWordPart]
    }
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  completer: completer
});

const translationsCsvPath = 'translations.csv';

function parseSentence(input) {
  const chars = new antlr4.InputStream(input);
  const lexer = new HisyeoLexer(chars);
  const tokens = new antlr4.CommonTokenStream(lexer);
  const parser = new HisyeoParser(tokens);
  parser.buildParseTrees = true;
  const tree = parser.sentences();
  const treeString = tree.toStringTree(parser.ruleNames);
  return { tree, treeString };
}

function getTerminalNodes(node, terminals = []) {
    if (!node.children || node.children.length === 0) {
        if(node.symbol) {
            terminals.push(node.symbol.text);
        }
        return terminals;
    }

    for (const child of node.children) {
        getTerminalNodes(child, terminals);
    }
    return terminals;
}

function main() {
  rl.question('Enter a sentence in Hisyeo (or type "quit" to exit): ', (rawHisyeoSentence) => {
    if (rawHisyeoSentence.toLowerCase() === 'quit') {
      rl.close();
      return;
    }

    const hisyeoSentence = rawHisyeoSentence.replace(/\s+/g, ' ').trim();

    try {
      const { tree, treeString } = parseSentence(hisyeoSentence);
      
      const inputWords = new Set(hisyeoSentence.split(/[ ,.]+/).filter(w => w.length > 0));
      const treeWords = new Set(getTerminalNodes(tree));

      const missingWords = [...inputWords].filter(word => !treeWords.has(word));

      if (missingWords.length > 0) {
          console.error(`Validation Error: The following words were not found in the parse tree: ${missingWords.join(', ')}`);
          main();
          return;
      }

      console.log('Sentence is valid.');
      console.log('Parse Tree:', treeString);

      rl.question('Enter the English translation: ', (englishTranslation) => {
        const csvLine = `"${hisyeoSentence}","${treeString}","${englishTranslation}"
`;
        fs.appendFileSync(translationsCsvPath, csvLine);
        console.log('Translation saved.');
        main();
      });
    } catch (error) {
      console.error('Error parsing sentence:', error);
      main();
    }
  });
}

console.log('Starting translation data collection tool...');

// Add header to CSV if it doesn't exist
if (!fs.existsSync(translationsCsvPath)) {
  fs.writeFileSync(translationsCsvPath, '"hisyeo","parse_tree","english"\n');
}

main();
