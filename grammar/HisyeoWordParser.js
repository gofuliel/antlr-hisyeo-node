// Generated from C:\Users\madca\IdeaProjects\antlr-hisyeo\grammar\HisyeoWordParser.g4 by ANTLR 4.7.2
// jshint ignore: start
var antlr4 = require('antlr4/index');
var HisyeoWordParserListener = require('./HisyeoWordParserListener').HisyeoWordParserListener;
var HisyeoWordParserVisitor = require('./HisyeoWordParserVisitor').HisyeoWordParserVisitor;

var grammarFileName = "HisyeoWordParser.g4";


var serializedATN = ["\u0003\u608b\ua72a\u8133\ub9ed\u417c\u3be7\u7786\u5964",
    "\u0003\u0371\u001b\u0004\u0002\t\u0002\u0004\u0003\t\u0003\u0004\u0004",
    "\t\u0004\u0004\u0005\t\u0005\u0004\u0006\t\u0006\u0004\u0007\t\u0007",
    "\u0003\u0002\u0003\u0002\u0003\u0003\u0003\u0003\u0003\u0004\u0003\u0004",
    "\u0003\u0005\u0003\u0005\u0003\u0006\u0003\u0006\u0003\u0007\u0003\u0007",
    "\u0003\u0007\u0002\u0002\b\u0002\u0004\u0006\b\n\f\u0002\b\b\u0002\u00b1",
    "\u00b1\u015f\u015f\u0218\u0218\u027c\u027c\u0338\u0338\u033a\u033a\u000e",
    "\u0002\u0017\u0017  ..ff\u0158\u0158\u01f5\u01f5\u021c\u021c\u02eb\u02eb",
    "\u02f8\u02f8\u0300\u0300\u0303\u0303\u030f\u030fz\u0002\b\t\u000b\u000b",
    "\u000f\u000f\u001b\u001b\u001f\u001f!#&&55JJPPRR\\\\ggppss\u0081\u0081",
    "\u0087\u0087\u008e\u008f\u0092\u0092\u009c\u009e\u00b2\u00b2\u00b6\u00b6",
    "\u00b9\u00ba\u00c1\u00c2\u00c8\u00c8\u00d5\u00d5\u00de\u00de\u00f3\u00f3",
    "\u00f5\u00f5\u00f9\u00f9\u00fc\u00fc\u00fe\u00fe\u0114\u0114\u0116\u0116",
    "\u011b\u011b\u011d\u011d\u012a\u012a\u0139\u013a\u013e\u013f\u0147\u0147",
    "\u0149\u0149\u0155\u0155\u0157\u0157\u0161\u0161\u0165\u0165\u0167\u0167",
    "\u0169\u016b\u016e\u016f\u0174\u0175\u0177\u0177\u0179\u0179\u0182\u0182",
    "\u0184\u0184\u0186\u0186\u0188\u0188\u0191\u0191\u0197\u0197\u019f\u019f",
    "\u01a5\u01a5\u01b2\u01b2\u01b8\u01b8\u01bb\u01bd\u01cb\u01cb\u01cf\u01cf",
    "\u01d9\u01d9\u01dd\u01dd\u01e2\u01e2\u01e4\u01e7\u01ed\u01ed\u01f0\u01f0",
    "\u01f3\u01f3\u01f7\u01f7\u01fb\u01fc\u0205\u0207\u0211\u0211\u0221\u0221",
    "\u0228\u0228\u022b\u022b\u022e\u022f\u0241\u0241\u0243\u0244\u0249\u0249",
    "\u024b\u024d\u0251\u0251\u025b\u025b\u0263\u0263\u0265\u0265\u0275\u0275",
    "\u0278\u0278\u0286\u0286\u028e\u028e\u0290\u0290\u0294\u0295\u0299\u0299",
    "\u029b\u029b\u02a3\u02a4\u02aa\u02aa\u02ac\u02ac\u02b8\u02b8\u02ba\u02ba",
    "\u02d2\u02d2\u02e2\u02e2\u02e4\u02e4\u02fd\u02fd\u0307\u0307\u0313\u0313",
    "\u0318\u0318\u031a\u031a\u031d\u031f\u0323\u0323\u0328\u0329\u0334\u0334",
    "\u033d\u033d\u0346\u0347\u0351\u0351\u0354\u0354\u035f\u035f\u0369\u0369",
    "\u036f\u036f\u0371\u0371\u00d4\u0002\n\n\r\u000e\u0011\u0011\u0013\u0014",
    "\u0018\u0019$%\'),,//99;;==@@CEIIKKMMOOQQTUXX[[^^``cceeikoowy{{}}\u007f",
    "\u0080\u0083\u0083\u0088\u0089\u008b\u008d\u0091\u0091\u0094\u0095\u0097",
    "\u0097\u0099\u0099\u009f\u009f\u00a2\u00a3\u00a5\u00a7\u00a9\u00aa\u00b7",
    "\u00b8\u00bb\u00bb\u00bf\u00bf\u00c4\u00c5\u00cc\u00ce\u00d2\u00d2\u00d4",
    "\u00d4\u00d7\u00d8\u00df\u00e1\u00e4\u00e6\u00e8\u00ef\u00f1\u00f2\u00f6",
    "\u00f6\u00f8\u00f8\u0101\u0101\u0106\u0106\u0109\u010b\u010d\u0110\u0113",
    "\u0113\u0115\u0115\u0117\u0117\u011c\u011c\u011e\u0123\u0127\u0127\u0129",
    "\u0129\u012b\u012b\u0135\u0138\u013d\u013d\u0140\u0140\u0142\u0143\u0145",
    "\u0145\u014d\u014d\u0151\u0151\u0154\u0154\u015a\u015b\u015d\u015d\u0162",
    "\u0164\u0168\u0168\u016c\u016c\u0171\u0171\u0178\u0178\u017a\u017a\u017d",
    "\u0180\u018b\u018d\u018f\u0190\u0195\u0196\u0198\u019a\u019c\u019c\u019e",
    "\u019e\u01a2\u01a4\u01a7\u01ab\u01ad\u01ad\u01b1\u01b1\u01b3\u01b3\u01b6",
    "\u01b7\u01ba\u01ba\u01c2\u01c2\u01c5\u01c5\u01c8\u01c8\u01cc\u01cd\u01d0",
    "\u01d0\u01d3\u01d3\u01d5\u01d7\u01db\u01dc\u01de\u01de\u01e0\u01e1\u01ea",
    "\u01ea\u01ec\u01ec\u01ee\u01ef\u01f4\u01f4\u01f6\u01f6\u01f8\u01f8\u01fa",
    "\u01fa\u0200\u0201\u0203\u0203\u0209\u020c\u020f\u0210\u0213\u0216\u021b",
    "\u021b\u021d\u021d\u0220\u0220\u0222\u0222\u0224\u0224\u0226\u0227\u022a",
    "\u022a\u022c\u022d\u0230\u0230\u0232\u0233\u0236\u0238\u0242\u0242\u0245",
    "\u0246\u0248\u0248\u024e\u024e\u0250\u0250\u0252\u0252\u0254\u0255\u0259",
    "\u0259\u0261\u0261\u0264\u0264\u0267\u0267\u026d\u026d\u0270\u0273\u0276",
    "\u0276\u027b\u027b\u027e\u027f\u0281\u0281\u0283\u0283\u0287\u0288\u028b",
    "\u028b\u0293\u0293\u0297\u0297\u029c\u029f\u02a1\u02a1\u02a5\u02a5\u02a7",
    "\u02a8\u02ab\u02ab\u02b0\u02b0\u02b2\u02b3\u02b5\u02b6\u02bf\u02bf\u02c2",
    "\u02c2\u02c4\u02c5\u02c7\u02c8\u02ca\u02cc\u02d1\u02d1\u02d3\u02d3\u02d5",
    "\u02d6\u02d8\u02d8\u02db\u02db\u02de\u02de\u02e3\u02e3\u02e5\u02e8\u02ea",
    "\u02ea\u02ec\u02ed\u02ef\u02f1\u02fa\u02fa\u02fe\u02ff\u0305\u0306\u0309",
    "\u0309\u030b\u030b\u030d\u030e\u0312\u0312\u0315\u0317\u0319\u0319\u031c",
    "\u031c\u0320\u0321\u0324\u0324\u0326\u0326\u032b\u0330\u0333\u0333\u0335",
    "\u0336\u0339\u0339\u033b\u033b\u033f\u0341\u034c\u034c\u034e\u0350\u0352",
    "\u0353\u0355\u0355\u0358\u0358\u035b\u035b\u035d\u035e\u0362\u0362\u0364",
    "\u0364\u0366\u0366\u0368\u0368\u036b\u036c\u0370\u0370\u00c2\u0002\f",
    "\f\u0010\u0010\u0012\u0012\u0016\u0016\u001a\u001a\u001d\u001e*+01>",
    ">ABFGLLNNSSYZ]]__abddlnqqtvzz~~\u0082\u0082\u0084\u0086\u0090\u0090",
    "\u0093\u0093\u0096\u0096\u0098\u0098\u009a\u009b\u00a0\u00a1\u00a4\u00a4",
    "\u00a8\u00a8\u00ab\u00ab\u00ad\u00b0\u00b4\u00b5\u00bc\u00be\u00c0\u00c0",
    "\u00c3\u00c3\u00c6\u00c7\u00ca\u00cb\u00cf\u00d1\u00d3\u00d3\u00d9\u00db",
    "\u00dd\u00dd\u00e3\u00e3\u00e7\u00e7\u00f0\u00f0\u00f4\u00f4\u00f7\u00f7",
    "\u00fa\u00fb\u00fd\u00fd\u00ff\u0100\u0102\u0104\u0107\u0108\u010c\u010c",
    "\u0111\u0112\u0119\u011a\u0125\u0126\u0128\u0128\u012c\u012c\u012e\u012f",
    "\u0132\u0132\u0134\u0134\u013b\u013c\u0141\u0141\u0144\u0144\u0146\u0146",
    "\u0148\u0148\u014a\u014c\u014e\u0150\u0152\u0153\u0159\u0159\u015c\u015c",
    "\u015e\u015e\u0160\u0160\u0166\u0166\u016d\u016d\u0170\u0170\u0172\u0173",
    "\u0176\u0176\u017b\u017c\u0181\u0181\u0183\u0183\u0185\u0185\u0187\u0187",
    "\u0189\u018a\u018e\u018e\u0193\u0194\u019b\u019b\u019d\u019d\u01a1\u01a1",
    "\u01a6\u01a6\u01ac\u01ac\u01ae\u01b0\u01b4\u01b5\u01be\u01be\u01c0\u01c1",
    "\u01c4\u01c4\u01c6\u01c7\u01c9\u01c9\u01ce\u01ce\u01d1\u01d2\u01d4\u01d4",
    "\u01d8\u01d8\u01da\u01da\u01e3\u01e3\u01e8\u01e9\u01eb\u01eb\u01f9\u01f9",
    "\u01fd\u01fd\u01ff\u01ff\u0204\u0204\u0208\u0208\u020d\u020e\u0212\u0212",
    "\u0219\u021a\u021f\u021f\u0223\u0223\u0225\u0225\u0229\u0229\u0234\u0235",
    "\u0239\u023d\u023f\u0240\u0247\u0247\u024a\u024a\u024f\u024f\u0257\u0258",
    "\u025a\u025a\u025d\u025d\u025f\u0260\u0262\u0262\u0266\u0266\u0268\u026c",
    "\u026e\u026e\u0274\u0274\u0279\u027a\u027d\u027d\u0282\u0282\u0284\u0285",
    "\u0289\u028a\u028c\u028d\u028f\u028f\u0291\u0292\u0298\u0298\u029a\u029a",
    "\u02a0\u02a0\u02a2\u02a2\u02a6\u02a6\u02a9\u02a9\u02ad\u02af\u02b4\u02b4",
    "\u02b7\u02b7\u02b9\u02b9\u02bb\u02be\u02c1\u02c1\u02c6\u02c6\u02c9\u02c9",
    "\u02cd\u02d0\u02d4\u02d4\u02d9\u02da\u02dc\u02dc\u02df\u02e1\u02ee\u02ee",
    "\u02f2\u02f7\u02fb\u02fb\u0301\u0302\u0304\u0304\u0308\u0308\u030a\u030a",
    "\u030c\u030c\u0310\u0311\u0314\u0314\u031b\u031b\u0322\u0322\u0325\u0325",
    "\u0327\u0327\u032a\u032a\u0331\u0332\u033c\u033c\u033e\u033e\u0342\u0344",
    "\u0349\u034b\u034d\u034d\u0356\u0357\u0359\u0359\u035c\u035c\u0360\u0360",
    "\u0363\u0363\u0365\u0365\u036d\u036e\u0007\u0002::rr\u025e\u025e\u0345",
    "\u0345\u0361\u0361\u0002\u0014\u0002\u000e\u0003\u0002\u0002\u0002\u0004",
    "\u0010\u0003\u0002\u0002\u0002\u0006\u0012\u0003\u0002\u0002\u0002\b",
    "\u0014\u0003\u0002\u0002\u0002\n\u0016\u0003\u0002\u0002\u0002\f\u0018",
    "\u0003\u0002\u0002\u0002\u000e\u000f\t\u0002\u0002\u0002\u000f\u0003",
    "\u0003\u0002\u0002\u0002\u0010\u0011\t\u0003\u0002\u0002\u0011\u0005",
    "\u0003\u0002\u0002\u0002\u0012\u0013\t\u0004\u0002\u0002\u0013\u0007",
    "\u0003\u0002\u0002\u0002\u0014\u0015\t\u0005\u0002\u0002\u0015\t\u0003",
    "\u0002\u0002\u0002\u0016\u0017\t\u0006\u0002\u0002\u0017\u000b\u0003",
    "\u0002\u0002\u0002\u0018\u0019\t\u0007\u0002\u0002\u0019\r\u0003\u0002",
    "\u0002\u0002\u0002"].join("");


var atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

var decisionsToDFA = atn.decisionToState.map( function(ds, index) { return new antlr4.dfa.DFA(ds, index); });

var sharedContextCache = new antlr4.PredictionContextCache();

var literalNames = [ null, null, null, "','", null, "'.'", "'o\u00FBt\u00F4'", 
                     "'ok\u00FBlo'", "'o\u00FBd\u00EE'", "'ok\u00F4t'", 
                     "'oks\u00EE\u00F4s'", "'oklumun'", "'oks\u00FBn'", 
                     "'ogolol'", "'ogog\u00EA'", "'oc\u00FBo'", "'ot\u00F4s'", 
                     "'okoxu'", "'ostok'", "'odigon'", "'osyen'", "'oz\u00FBul'", 
                     "'obok\u00EE'", "'ob\u00F4'", "'obunyun'", "'ob\u00FBl\u00FB'", 
                     "'ofek'", "'of\u00EEn\u00EA'", "'om\u00FBlto'", "'onk\u00FBol'", 
                     "'on\u00F4'", "'onkonu'", "'onc\u00EAmon'", "'ondo'", 
                     "'ong\u00F4l\u00F4'", "'\u00F4h\u00EAl'", "'\u00F4\u00EEtun'", 
                     "'onwon\u00EE'", "'\u00F4ts\u00F4tot'", "'onf\u00EEb\u00EE'", 
                     "'\u00F4s\u00F4l\u00EA'", "'olt\u00FB'", "'\u00F4st\u00EE'", 
                     "'oldis'", "'\u00F4fo'", "'\u00F4z\u00EEl'", "'\u00F4don'", 
                     "'\u00F4bok'", "'\u00F4n\u00EE'", "'et'", "'eson'", 
                     "'\u00F4nt\u00F4n'", "'\u00F4nsu'", "'eswen'", "'\u00F4l\u00EA'", 
                     "'eloi'", "'en'", "'elek\u00EA'", "'\u00EAo'", "'\u00EAts\u00F4'", 
                     "'elent\u00EAt'", "'elf\u00FB'", "'\u00EAb\u00F4l'", 
                     "'\u00EAm\u00EA'", "'\u00EAfun'", "'itihos'", "'\u00EAnbukun'", 
                     "'\u00EAnk\u00F4m\u00F4n'", "'\u00EAl\u00EAo'", "'isbulyol'", 
                     "'\u00EAto'", "'\u00EEc\u00EEw\u00FB'", "'\u00EEcwon'", 
                     "'istihol'", "'iwot\u00EA'", "'\u00EEs\u00EAns\u00F4'", 
                     "'infult\u00EEn'", "'\u00EEsb\u00F4nxu'", "'\u00EEsk\u00F4'", 
                     "'\u00EEx\u00F4l\u00F4'", "'\u00EEmon'", "'\u00EEb\u00FBd\u00FB'", 
                     "'\u00EEs\u00EEb\u00F4'", "'\u00EEb\u00FBw\u00EA'", 
                     "'ilik'", "'\u00EEn'", "'\u00EEbol\u00EA'", "'uklo'", 
                     "'us\u00FBndul'", "'\u00EEnbol\u00EE'", "'usk\u00EEfo'", 
                     "'ub\u00F4lni'", "'\u00EEl\u00EA'", "'\u00EElx\u00EEzuk'", 
                     "'umo'", "'ub\u00EAnus'", "'uf\u00FBl\u00EEt'", "'undof\u00F4l'", 
                     "'unbol'", "'uyo'", "'uly\u00F4'", "'unon'", "'\u00FB'", 
                     "'unb\u00FB'", "'\u00FBs\u00EAn'", "'\u00FBc\u00FBm\u00EE'", 
                     "'\u00FBsowo'", "'\u00FBtok'", "'\u00FBmom\u00EE'", 
                     "'\u00FBsmon'", "'\u00FBsl\u00EAk'", "'\u00FBn\u00EEd\u00FB'", 
                     "'\u00FBn'", "'\u00FBnhilun'", "'\u00FBnco\u00EE'", 
                     "'\u00FBlk\u00EAf\u00EE'", "'\u00FBlg\u00FBk\u00EEn'", 
                     "'\u00FBlonf\u00FB'", "'\u00FBl\u00F4gun'", "'\u00FBnf\u00FBn\u00F4'", 
                     "'hok\u00EEk\u00EE'", "'\u00FBlzo'", "'ho\u00EE'", 
                     "'hok\u00F4l\u00EE'", "'hok\u00FBxi'", "'hoso\u00FBn'", 
                     "'hoxob\u00EA'", "'hob\u00EEy\u00F4'", "'hom\u00FBs'", 
                     "'hondon'", "'ho\u00F4s'", "'hos\u00EEn'", "'hond\u00F4t'", 
                     "'hofo'", "'h\u00F4ktun'", "'h\u00F4fez\u00EE'", "'h\u00F4n'", 
                     "'h\u00F4nc\u00F4\u00FB'", "'h\u00F4l\u00FBk'", "'h\u00F4lmo'", 
                     "'h\u00F4d\u00F4k\u00FB'", "'h\u00EAf\u00EEn'", "'henond\u00EA'", 
                     "'h\u00F4nyo'", "'helgo'", "'h\u00EAlxun'", "'h\u00EAn\u00EAl\u00F4'", 
                     "'hitsu'", "'h\u00EEtn\u00F4d\u00EAt'", "'h\u00EEsmo'", 
                     "'h\u00EEzon'", "'hunz\u00EEd\u00FB'", "'hul\u00FBk\u00F4'", 
                     "'h\u00FBunhu'", "'h\u00FBk\u00EA'", "'h\u00FBkun'", 
                     "'h\u00FBsku'", "'h\u00FBstun'", "'h\u00FBdul'", "'h\u00FBnsik'", 
                     "'h\u00FBzon'", "'h\u00FBns\u00FBon'", "'h\u00EEy\u00F4l\u00EE'", 
                     "'h\u00FBwuncul'", "'h\u00FBwu'", "'h\u00EEsk\u00FBnco'", 
                     "'hiklihos'", "'h\u00FBlod\u00EAk'", "'h\u00FBl\u00FB'", 
                     "'kocko'", "'kon'", "'kotilmok'", "'kob\u00FBt'", "'kotonhon'", 
                     "'konxo'", "'ko'", "'kontol'", "'k\u00F4\u00EE'", "'konbokbo'", 
                     "'konwo'", "'k\u00F4to'", "'kolowu'", "'k\u00F4kok\u00FB'", 
                     "'k\u00F4s'", "'k\u00F4son'", "'k\u00F4tf\u00FBsu'", 
                     "'k\u00F4xent\u00EA'", "'k\u00F4t\u00EEk\u00F4l'", 
                     "'k\u00F4n\u00EAn'", "'k\u00F4m\u00FB'", "'k\u00F4dus'", 
                     "'k\u00F4ndod\u00FB'", "'k\u00F4nt\u00EAsto'", "'k\u00F4ndons\u00EA'", 
                     "'k\u00F4lm\u00FBdul'", "'k\u00F4sm\u00F4'", "'k\u00F4ny\u00EAc'", 
                     "'k\u00F4nbo'", "'kelo'", "'ke'", "'k\u00EAsk\u00EEn'", 
                     "'k\u00EAx\u00EEk'", "'k\u00EAl\u00F4s'", "'k\u00EE\u00FBng\u00F4'", 
                     "'kistos\u00EA'", "'k\u00EEk\u00F4l\u00F4'", "'k\u00EE\u00F4s\u00F4'", 
                     "'kiluk\u00FB'", "'k\u00EEsk\u00F4'", "'k\u00EEn\u00F4x\u00EE'", 
                     "'k\u00EEno'", "'k\u00EEso'", "'k\u00EEns\u00EA'", 
                     "'ku\u00FBnm\u00EA'", "'k\u00EEnyosel'", "'k\u00EEnlik'", 
                     "'k\u00EEldo'", "'k\u00EEy\u00F4'", "'kut'", "'kutin'", 
                     "'kud\u00FBdo'", "'kukwon'", "'k\u00FBon'", "'k\u00FB\u00F4cyo'", 
                     "'k\u00FBu'", "'k\u00FBonl\u00F4n'", "'k\u00FBkmut'", 
                     "'k\u00FBsow\u00EE'", "'k\u00FBnont\u00EE'", "'k\u00FBzo\u00FB'", 
                     "'k\u00FBdu'", "'k\u00FBmun'", "'k\u00FB\u00F4xi'", 
                     "'k\u00FBnh\u00EEun'", "'k\u00FBnc\u00EEen'", "'k\u00FBng\u00EEyo'", 
                     "'k\u00FBnb\u00EE'", "'k\u00FBld\u00FB'", "'gos\u00EEl'", 
                     "'gos'", "'k\u00FBl\u00FBnun'", "'gom\u00EE'", "'k\u00FBy\u00F4'", 
                     "'gon\u00EEso'", "'gonbu'", "'gonz\u00EEl'", "'gongox\u00EE'", 
                     "'golo'", "'golfon'", "'golbin\u00FBs'", "'golun'", 
                     "'g\u00F4'", "'g\u00F4c\u00EEdon'", "'g\u00F4nyumon'", 
                     "'g\u00F4wo'", "'g\u00F4yu'", "'gemolen'", "'g\u00F4l\u00FBo'", 
                     "'gelmis'", "'gitno'", "'g\u00EAk\u00F4'", "'g\u00EE\u00F4n'", 
                     "'g\u00EEk'", "'g\u00EEto'", "'gubuyo'", "'g\u00EEsg\u00FBl'", 
                     "'gufis'", "'g\u00FB\u00EAy\u00FB'", "'g\u00FBexo'", 
                     "'gundol\u00EA'", "'g\u00FBdol\u00F4'", "'g\u00FBso'", 
                     "'g\u00FBnokol'", "'g\u00FBm\u00EE'", "'g\u00FBwolo'", 
                     "'g\u00FBfox\u00EA'", "'g\u00FBf\u00EE\u00F4'", "'g\u00FBl\u00FB'", 
                     "'to\u00FB'", "'g\u00FBlob\u00EE'", "'totsi'", "'to\u00FByen'", 
                     "'tohil\u00F4k'", "'tosw\u00EEl'", "'toliyo'", "'tow\u00EA'", 
                     "'tonbokcut'", "'tol\u00EAn'", "'tol\u00EEko'", "'tolx\u00EAto'", 
                     "'t\u00F4'", "'t\u00F4c\u00EEt'", "'t\u00F4nco\u00EE'", 
                     "'t\u00F4m\u00F4s'", "'t\u00F4lk\u00EE'", "'t\u00F4x\u00FBtsi'", 
                     "'tenk\u00EEn'", "'tet\u00EAk'", "'tigoyo'", "'tel\u00F4'", 
                     "'tif\u00FBlci'", "'t\u00F4nk\u00F4'", "'t\u00EE\u00FB'", 
                     "'til'", "'t\u00EEk\u00FB'", "'tukwos'", "'t\u00EEk\u00EAl'", 
                     "'t\u00EEx\u00F4'", "'tub\u00F4'", "'t\u00EEton'", 
                     "'t\u00EEm\u00EEok'", "'tuluti'", "'t\u00FBek'", "'tulkolyun'", 
                     "'t\u00FBt'", "'t\u00FBnd\u00FB'", "'t\u00FBu'", "'t\u00FBlokon'", 
                     "'t\u00FBl\u00F4no'", "'cok'", "'comen'", "'cokwoli'", 
                     "'cokyen'", "'con\u00F4\u00EE'", "'cosn\u00EE'", "'conw\u00EAbo'", 
                     "'colot'", "'c\u00F4\u00FBfon'", "'conzodo'", "'c\u00F4t'", 
                     "'c\u00F4\u00FBnton'", "'c\u00F4cko'", "'c\u00F4m\u00EAl'", 
                     "'c\u00F4nk\u00F4k'", "'centik'", "'c\u00EA\u00F4'", 
                     "'cenc\u00EE'", "'c\u00EAnb\u00F4'", "'c\u00EAn'", 
                     "'cix\u00EEn'", "'cih\u00F4\u00FB'", "'cif\u00FB'", 
                     "'ciz\u00EE'", "'cifulo'", "'cino'", "'cing\u00EE'", 
                     "'cin\u00F4bu'", "'ciw\u00EEnd\u00EE'", "'c\u00EEes'", 
                     "'c\u00EE'", "'c\u00EEenx\u00EEn'", "'c\u00EEhun'", 
                     "'c\u00EEk\u00EEn\u00EEl'", "'c\u00EEbon'", "'c\u00EEg\u00EElsu'", 
                     "'c\u00EEts\u00EA'", "'c\u00EEnzon'", "'c\u00EEnl\u00EE'", 
                     "'cusk\u00EEd\u00F4'", "'cukto'", "'cunl\u00EE\u00FB'", 
                     "'cunc\u00EEon'", "'c\u00FBonwun'", "'cuny\u00FB'", 
                     "'cutn\u00EA'", "'culono'", "'c\u00FBt\u00EE'", "'c\u00FB\u00EE'", 
                     "'c\u00FBb\u00FB'", "'c\u00FBx\u00EEen'", "'c\u00FBdo'", 
                     "'c\u00FBfo'", "'c\u00FBnf\u00FB'", "'c\u00FBngo'", 
                     "'c\u00FBnd\u00F4l'", "'c\u00FBlosun'", "'sokof\u00FB'", 
                     "'soho\u00FB'", "'sokol'", "'c\u00FBlc\u00EE'", "'sotn\u00EEn'", 
                     "'c\u00FBl\u00FBl'", "'soden'", "'sodolun'", "'socok'", 
                     "'sodil\u00FB'", "'sob\u00F4l\u00EA'", "'sob\u00FBn\u00EE'", 
                     "'sobis'", "'sonkon'", "'somo'", "'sof\u00EEn'", "'sont\u00EE'", 
                     "'sol\u00EElo'", "'solw\u00F4c'", "'s\u00F4t\u00FBn'", 
                     "'s\u00F4ns\u00FBs'", "'s\u00F4ho\u00FBk'", "'s\u00F4bo'", 
                     "'s\u00F4l\u00FB'", "'ses'", "'s\u00F4ndon\u00F4s'", 
                     "'s\u00F4lt\u00FBstik'", "'senwic'", "'s\u00EAk\u00EE'", 
                     "'sel\u00F4h\u00F4'", "'s\u00EAdu'", "'s\u00EAmoi'", 
                     "'s\u00EAk\u00EEton'", "'s\u00EAlb\u00F4'", "'siskin'", 
                     "'s\u00EAnz\u00F4'", "'s\u00EAl'", "'sityo'", "'s\u00EE'", 
                     "'s\u00EEokb\u00EE'", "'s\u00EE\u00EAt\u00F4'", "'sins\u00EE'", 
                     "'s\u00EEkot'", "'s\u00EE\u00FBfo'", "'s\u00EEn\u00EAx\u00EEs'", 
                     "'s\u00EEntokmo'", "'s\u00EEk\u00EEn'", "'suhot'", 
                     "'sukyunik'", "'sufo\u00FBn'", "'sumon'", "'sund\u00EEbot'", 
                     "'sunb\u00FBlno'", "'sunyotn\u00EE'", "'s\u00FB\u00EEt'", 
                     "'s\u00FBt\u00FB\u00F4'", "'s\u00FB\u00F4xic'", "'s\u00FBs\u00F4n'", 
                     "'xo\u00EEnbo'", "'s\u00FBb\u00F4l'", "'xohofec'", 
                     "'s\u00FBnb\u00EEd\u00FB'", "'s\u00FBko'", "'s\u00FBn'", 
                     "'xof\u00F4'", "'xok\u00FBl\u00FB'", "'xobo'", "'xont\u00FBn'", 
                     "'xob\u00EAk'", "'xok\u00F4n'", "'xonluk'", "'x\u00F4bo\u00EE'", 
                     "'x\u00F4m\u00FBtl\u00F4'", "'xe'", "'xowos\u00EA'", 
                     "'xolu'", "'xec\u00EEnoc'", "'xolx\u00EEl\u00EE'", 
                     "'xem\u00EAtsen'", "'x\u00F4n'", "'x\u00EAt\u00EE'", 
                     "'xef\u00EEzec'", "'xing\u00F4'", "'xifon'", "'x\u00EAnt\u00EEl'", 
                     "'x\u00EE\u00FBf\u00FB'", "'x\u00EE\u00FBlo'", "'x\u00EEk\u00F4'", 
                     "'x\u00EEd\u00EAtl\u00EE'", "'x\u00EExulko'", "'x\u00EEs\u00FB'", 
                     "'x\u00EEmol'", "'x\u00EEnc\u00FBon'", "'x\u00EEmu'", 
                     "'xulmindo'", "'x\u00EEwon'", "'x\u00EEy\u00F4c\u00FB'", 
                     "'x\u00FBto'", "'x\u00FBk'", "'x\u00FBsten'", "'do\u00EE'", 
                     "'x\u00FBnyu'", "'x\u00FBxok'", "'do\u00EEnb\u00EE'", 
                     "'doho'", "'doh\u00EEl'", "'do\u00EEc\u00EAl'", "'dokdogo'", 
                     "'dod\u00F4\u00FB'", "'dokn\u00FB'", "'dondun'", "'d\u00F4kcon'", 
                     "'d\u00F4n\u00FBs'", "'dod\u00EA'", "'d\u00F4cu\u00EE'", 
                     "'d\u00F4stoc'", "'d\u00F4n\u00FBxin'", "'deku'", "'d\u00EAko'", 
                     "'d\u00EAs'", "'d\u00EAn'", "'d\u00EE'", "'dibo'", 
                     "'d\u00EEzel'", "'d\u00EAto\u00EE'", "'d\u00EAn\u00EAm\u00EAk'", 
                     "'d\u00EEnc\u00EE'", "'d\u00EEd\u00F4z\u00FB'", "'d\u00EEnzo\u00FB'", 
                     "'d\u00EEyond\u00EA'", "'du\u00FBhon'", "'d\u00EEl\u00EA'", 
                     "'dus'", "'dukw\u00EAlit'", "'dumoko'", "'duw\u00F4n\u00EE'", 
                     "'d\u00FB\u00EE'", "'d\u00FBunc\u00EEt'", "'d\u00FBsul'", 
                     "'d\u00FBbono'", "'d\u00FBstu'", "'d\u00FBngo'", "'d\u00FBndon'", 
                     "'zoso'", "'zomo'", "'zoston'", "'zom\u00EE'", "'zon\u00FBb\u00EE'", 
                     "'zom\u00FBn\u00EE'", "'zonwul'", "'zowo'", "'zoh\u00EEt'", 
                     "'z\u00F4\u00EE'", "'zolon\u00EE'", "'z\u00F4h\u00FBn'", 
                     "'zol\u00EE'", "'z\u00F4goc'", "'z\u00F4t\u00EAst\u00F4'", 
                     "'ze'", "'zelen'", "'z\u00EAns\u00EE'", "'z\u00EAsto'", 
                     "'zik'", "'zizime'", "'ziy\u00F4n'", "'z\u00EEg\u00EEl'", 
                     "'zinkon'", "'z\u00EEco\u00FB'", "'z\u00EEx\u00EEt\u00FB'", 
                     "'z\u00EEngu'", "'z\u00EEz\u00EEyo'", "'z\u00EEwit'", 
                     "'zuko'", "'zusbot'", "'zuwob\u00FB'", "'z\u00EElyo\u00EEs'", 
                     "'z\u00FBng\u00F4'", "'z\u00FBt\u00F4'", "'z\u00FBnt\u00FBlu'", 
                     "'z\u00FBhu'", "'z\u00FByi'", "'bo\u00EEf\u00F4n'", 
                     "'z\u00FBnlo'", "'boit'", "'boholon'", "'bog\u00F4'", 
                     "'botuk'", "'bod\u00EE'", "'bostof\u00EEs'", "'box\u00F4'", 
                     "'bob\u00F4un'", "'bono'", "'botyoto'", "'bon\u00F4xo'", 
                     "'bol\u00EEmot'", "'bong\u00F4s\u00EE'", "'bole'", 
                     "'boyok'", "'bomoge'", "'b\u00F4k\u00F4foc'", "'bolce'", 
                     "'b\u00F4kl\u00F4n'", "'b\u00F4sol'", "'b\u00F4nti'", 
                     "'b\u00F4kb\u00FBn'", "'bolut\u00EA'", "'b\u00F4lf\u00EAl\u00EA'", 
                     "'bet\u00EEdo'", "'bel\u00EEs\u00EEs'", "'besol'", 
                     "'bel\u00EAxu'", "'b\u00EA\u00FBdo'", "'b\u00EA\u00EEku'", 
                     "'b\u00EAsu'", "'b\u00EAl\u00EAt\u00EA'", "'b\u00EAsn\u00EAhot'", 
                     "'bind\u00FB'", "'bi'", "'binl\u00EA\u00F4'", "'bit\u00FBn'", 
                     "'b\u00EEol\u00EE'", "'bil\u00EEt'", "'b\u00EEkont\u00EA'", 
                     "'b\u00EE\u00F4mu'", "'b\u00EEc\u00FBon'", "'b\u00EEek'", 
                     "'b\u00EEt'", "'b\u00EEs\u00FB'", "'b\u00EEn\u00EA'", 
                     "'b\u00EEb\u00F4k'", "'b\u00EEnh\u00FBn'", "'b\u00EEnton'", 
                     "'buk\u00FB'", "'bucono'", "'busw\u00EAlin'", "'buswen'", 
                     "'bunxin'", "'buyencok'", "'bundu'", "'b\u00FBgot'", 
                     "'b\u00FB\u00EEh\u00EE'", "'b\u00FBsin'", "'b\u00FBsl\u00FB'", 
                     "'b\u00FBdogo'", "'b\u00FBd\u00EEk\u00F4'", "'b\u00FBz\u00F4k'", 
                     "'b\u00FBm\u00EE'", "'b\u00FBnt\u00FBt'", "'b\u00FBnd\u00FBk\u00EE'", 
                     "'fo\u00FBt'", "'b\u00FBlo'", "'fohoso'", "'b\u00FBl\u00FBs\u00EE'", 
                     "'fos'", "'b\u00EAmon'", "'b\u00EEl\u00FBs'", "'but'", 
                     "'fonolon'", "'foxo'", "'fonmot'", "'fonx\u00EEn'", 
                     "'folo'", "'foko'", "'f\u00F4hon'", "'f\u00F4g\u00EEc\u00EEn'", 
                     "'f\u00F4doloc'", "'f\u00F4ln\u00EE'", "'fonf\u00FBk'", 
                     "'f\u00F4lun'", "'fecko'", "'fikwun'", "'f\u00EAlkon\u00F4'", 
                     "'f\u00EAlc\u00EEn'", "'fen\u00FBo'", "'fildonbun'", 
                     "'f\u00EEectu'", "'fisun'", "'f\u00EEt\u00EEk\u00F4s'", 
                     "'fiy\u00FBx\u00EEt'", "'f\u00EEm\u00F4sy\u00F4s'", 
                     "'f\u00EEcwo'", "'f\u00EElo'", "'f\u00EEz\u00EE'", 
                     "'fu\u00EE'", "'f\u00EEy\u00EAn'", "'fun'", "'funs\u00FBt'", 
                     "'fulk\u00F4\u00EE'", "'funl\u00EEt'", "'f\u00FBts\u00FBn'", 
                     "'f\u00FBongok'", "'f\u00FBk\u00FBxi'", "'f\u00FBus'", 
                     "'f\u00FBx\u00FBb\u00EEn'", "'f\u00FBnb\u00EAtsi'", 
                     "'f\u00FBnl\u00F4k'", "'f\u00EEk\u00EE'", "'mokon'", 
                     "'f\u00FBnb\u00F4'", "'mot\u00FBo'", "'mosk\u00FBl'", 
                     "'mocko'", "'mozulis'", "'moz\u00EEk\u00F4'", "'motsi'", 
                     "'moz\u00FBn'", "'monodo'", "'momok\u00EE'", "'moxo'", 
                     "'mont\u00FBksol'", "'mong\u00F4'", "'m\u00F4\u00EE'", 
                     "'m\u00F4k\u00F4fo'", "'m\u00F4t\u00F4'", "'m\u00F4kwon'", 
                     "'m\u00F4towo'", "'m\u00F4t\u00EEf\u00F4'", "'m\u00F4c\u00EEbo'", 
                     "'m\u00F4tsil\u00EA'", "'m\u00F4f\u00EE'", "'m\u00F4n\u00EEso'", 
                     "'mef\u00FBs'", "'m\u00EAtl\u00EE\u00F4s'", "'m\u00EAd\u00FBson'", 
                     "'m\u00F4nbili'", "'m\u00EAny\u00FBu'", "'m\u00EAn\u00FBs'", 
                     "'mixofo'", "'m\u00EAloc'", "'misli'", "'minyoto'", 
                     "'miny\u00F4'", "'m\u00EEo\u00FB'", "'m\u00EEkdol'", 
                     "'m\u00EE\u00EAbil'", "'m\u00EEtet\u00EAn'", "'m\u00EEtmo'", 
                     "'m\u00EEc\u00EEn'", "'m\u00EEencok'", "'m\u00EEle'", 
                     "'m\u00EEh\u00FBon'", "'mu\u00EEl\u00F4'", "'m\u00EEstu'", 
                     "'mun\u00EE'", "'munyufo'", "'mutyu'", "'m\u00FBun'", 
                     "'m\u00FB\u00EAs\u00EE'", "'m\u00FBk\u00F4nun'", "'m\u00FBt'", 
                     "'m\u00FBhoyon'", "'m\u00FBkno'", "'m\u00FBstok\u00EEn'", 
                     "'m\u00FBx\u00EE'", "'m\u00FBf\u00EA\u00FB'", "'no\u00EE'", 
                     "'no\u00F4'", "'m\u00FBl\u00FB'", "'nokdo'", "'m\u00FBnc\u00FB'", 
                     "'m\u00FBncot\u00EE'", "'no\u00FBku'", "'noc\u00EEdo'", 
                     "'noz\u00EE'", "'non'", "'nom\u00FB'", "'nos\u00F4'", 
                     "'nonk\u00FB'", "'nodu'", "'noyo'", "'nonto'", "'ne\u00EEgin'", 
                     "'n\u00F4'", "'n\u00F4kso'", "'n\u00F4\u00EElu'", "'nec'", 
                     "'nex\u00EA'", "'nebu'", "'nendol'", "'n\u00EAx\u00F4d\u00EE'", 
                     "'n\u00EA\u00F4s'", "'n\u00EAl\u00F4'", "'ni'", "'n\u00EAnko'", 
                     "'nicu'", "'nikf\u00FBl'", "'nisw\u00EE'", "'niwos'", 
                     "'nix\u00EEn'", "'nilol'", "'n\u00EEo'", "'n\u00EE\u00F4k'", 
                     "'n\u00EEecni'", "'n\u00EEm\u00FB'", "'nubuso'", "'nucoto'", 
                     "'nukul\u00F4'", "'n\u00EElt\u00FBgu'", "'nungo'", 
                     "'num\u00FBno'", "'nulto'", "'nul\u00FBhu'", "'woh\u00EE'", 
                     "'n\u00FByo'", "'wok\u00FBt'", "'n\u00FBs'", "'nulun'", 
                     "'wod\u00EEno'", "'wokto'", "'wofok'", "'wonk\u00FBk'", 
                     "'wob\u00EE'", "'woy\u00FB'", "'woloko'", "'wedo'", 
                     "'wowo\u00EA'", "'w\u00EA\u00EElun'", "'welt\u00F4'", 
                     "'w\u00F4lik'", "'w\u00EAko'", "'w\u00EAtod\u00FB'", 
                     "'w\u00EAk\u00EAso'", "'w\u00EAx\u00F4n'", "'wikse'", 
                     "'win\u00EEt'", "'w\u00EAt\u00FB'", "'wixon\u00FB'", 
                     "'w\u00EEx\u00EAs'", "'w\u00EEbolo'", "'w\u00EEl\u00EE'", 
                     "'w\u00EAloi'", "'wu\u00EEts\u00EE'", "'wuktom\u00FB'", 
                     "'wuto'", "'wutun'", "'w\u00EEk'", "'w\u00EEl\u00FBwo'", 
                     "'wulus'", "'w\u00FB\u00F4t'", "'losol'", "'lohot'", 
                     "'loz\u00EEd\u00F4'", "'lobot\u00F4l'", "'longi'", 
                     "'loz\u00F4'", "'lon'", "'l\u00F4\u00EEc\u00F4k'", 
                     "'lono'", "'l\u00F4tfen'", "'lol\u00FB'", "'londuluk'", 
                     "'l\u00F4z\u00EEc'", "'l\u00F4c'", "'l\u00F4nkin'", 
                     "'leknek'", "'lexetko'", "'leg\u00EAf\u00FB'", "'l\u00EAf\u00F4tol'", 
                     "'l\u00EEonx\u00EEn'", "'l\u00EAkin'", "'l\u00EEun'", 
                     "'l\u00EE\u00FBb\u00EEt'", "'li'", "'l\u00EE\u00FBl\u00EA'", 
                     "'l\u00EEs'", "'l\u00EEt\u00F4'", "'l\u00EEb\u00FB'", 
                     "'l\u00EEtiwe'", "'l\u00EEsto'", "'luh\u00FB'", "'l\u00EEm\u00EEen'", 
                     "'lufono'", "'l\u00EEsmu'", "'l\u00FB\u00EEc\u00FB'", 
                     "'lunsol'", "'l\u00FBok'", "'l\u00FBko'", "'l\u00FBcik'", 
                     "'l\u00FBcku'", "'yo\u00FBmok'", "'yo\u00FBt\u00EE'", 
                     "'yok\u00FBnt\u00EEk'", "'l\u00FBnt\u00EE'", "'yosk\u00EEnyo'", 
                     "'yog\u00F4'", "'yosten'", "'yob\u00EA'", "'yodo'", 
                     "'yof\u00FBk'", "'y\u00F4\u00FBl\u00EE'", "'yold\u00FBn'", 
                     "'yonl\u00FBs'", "'y\u00F4\u00FBx\u00EEn'", "'y\u00F4k'", 
                     "'y\u00F4cno'", "'y\u00F4n'", "'y\u00EA'", "'y\u00F4n\u00EA'", 
                     "'yiny\u00FBnc\u00EE'", "'yins\u00FBk'", "'yumon'", 
                     "'yund\u00F4\u00FB'", "'y\u00FBkwo\u00EE'", "'y\u00FBnl\u00F4n'" ];

var symbolicNames = [ null, "WS", "ProperNoun", "Comma", "Colon", "Period", 
                      "Outo", "Okulo", "Oudi", "Okot", "Oksios", "Oklumun", 
                      "Oksun", "Ogolol", "Ogoge", "Ocuo", "Otos", "Okoxu", 
                      "Ostok", "Odigon", "Osyen", "Ozuul", "Oboki", "Obo", 
                      "Obunyun", "Obulu", "Ofek", "Ofine", "Omulto", "Onkuol", 
                      "Ono", "Onkonu", "Oncemon", "Ondo", "Ongolo", "Ohel", 
                      "Oitun", "Onwoni", "Otsotot", "Onfibi", "Osole", "Oltu", 
                      "Osti", "Oldis", "Ofo", "Ozil", "Odon", "Obok", "Oni", 
                      "Et", "Eson", "Onton", "Onsu", "Eswen", "Ole", "Eloi", 
                      "En", "Eleke", "Eo", "Etso", "Elentet", "Elfu", "Ebol", 
                      "Eme", "Efun", "Itihos", "Enbukun", "Enkomon", "Eleo", 
                      "Isbulyol", "Eto", "Iciwu", "Icwon", "Istihol", "Iwote", 
                      "Isenso", "Infultin", "Isbonxu", "Isko", "Ixolo", 
                      "Imon", "Ibudu", "Isibo", "Ibuwe", "Ilik", "In", "Ibole", 
                      "Uklo", "Usundul", "Inboli", "Uskifo", "Ubolni", "Ile", 
                      "Ilxizuk", "Umo", "Ubenus", "Ufulit", "Undofol", "Unbol", 
                      "Uyo", "Ulyo", "Unon", "U", "Unbu", "Usen", "Ucumi", 
                      "Usowo", "Utok", "Umomi", "Usmon", "Uslek", "Unidu", 
                      "Un", "Unhilun", "Uncoi", "Ulkefi", "Ulgukin", "Ulonfu", 
                      "Ulogun", "Unfuno", "Hokiki", "Ulzo", "Hoi", "Hokoli", 
                      "Hokuxi", "Hosoun", "Hoxobe", "Hobiyo", "Homus", "Hondon", 
                      "Hoos", "Hosin", "Hondot", "Hofo", "Hoktun", "Hofezi", 
                      "Hon", "Honcou", "Holuk", "Holmo", "Hodoku", "Hefin", 
                      "Henonde", "Honyo", "Helgo", "Helxun", "Henelo", "Hitsu", 
                      "Hitnodet", "Hismo", "Hizon", "Hunzidu", "Huluko", 
                      "Huunhu", "Huke", "Hukun", "Husku", "Hustun", "Hudul", 
                      "Hunsik", "Huzon", "Hunsuon", "Hiyoli", "Huwuncul", 
                      "Huwu", "Hiskunco", "Hiklihos", "Hulodek", "Hulu", 
                      "Kocko", "Kon", "Kotilmok", "Kobut", "Kotonhon", "Konxo", 
                      "Ko", "Kontol", "Koi", "Konbokbo", "Konwo", "Koto", 
                      "Kolowu", "Kokoku", "Kos", "Koson", "Kotfusu", "Koxente", 
                      "Kotikol", "Konen", "Komu", "Kodus", "Kondodu", "Kontesto", 
                      "Kondonse", "Kolmudul", "Kosmo", "Konyec", "Konbo", 
                      "Kelo", "Ke", "Keskin", "Kexik", "Kelos", "Kiungo", 
                      "Kistose", "Kikolo", "Kioso", "Kiluku", "Kisko", "Kinoxi", 
                      "Kino", "Kiso", "Kinse", "Kuunme", "Kinyosel", "Kinlik", 
                      "Kildo", "Kiyo", "Kut", "Kutin", "Kududo", "Kukwon", 
                      "Kuon", "Kuocyo", "Kuu", "Kuonlon", "Kukmut", "Kusowi", 
                      "Kunonti", "Kuzou", "Kudu", "Kumun", "Kuoxi", "Kunhiun", 
                      "Kuncien", "Kungiyo", "Kunbi", "Kuldu", "Gosil", "Gos", 
                      "Kulunun", "Gomi", "Kuyo", "Goniso", "Gonbu", "Gonzil", 
                      "Gongoxi", "Golo", "Golfon", "Golbinus", "Golun", 
                      "Go", "Gocidon", "Gonyumon", "Gowo", "Goyu", "Gemolen", 
                      "Goluo", "Gelmis", "Gitno", "Geko", "Gion", "Gik", 
                      "Gito", "Gubuyo", "Gisgul", "Gufis", "Gueyu", "Guexo", 
                      "Gundole", "Gudolo", "Guso", "Gunokol", "Gumi", "Guwolo", 
                      "Gufoxe", "Gufio", "Gulu", "Tou", "Gulobi", "Totsi", 
                      "Touyen", "Tohilok", "Toswil", "Toliyo", "Towe", "Tonbokcut", 
                      "Tolen", "Toliko", "Tolxeto", "To", "Tocit", "Toncoi", 
                      "Tomos", "Tolki", "Toxutsi", "Tenkin", "Tetek", "Tigoyo", 
                      "Telo", "Tifulci", "Tonko", "Tiu", "Til", "Tiku", 
                      "Tukwos", "Tikel", "Tixo", "Tubo", "Titon", "Timiok", 
                      "Tuluti", "Tuek", "Tulkolyun", "Tut", "Tundu", "Tuu", 
                      "Tulokon", "Tulono", "Cok", "Comen", "Cokwoli", "Cokyen", 
                      "Conoi", "Cosni", "Conwebo", "Colot", "Coufon", "Conzodo", 
                      "Cot", "Counton", "Cocko", "Comel", "Conkok", "Centik", 
                      "Ceo", "Cenci", "Cenbo", "Cen", "Cixin", "Cihou", 
                      "Cifu", "Cizi", "Cifulo", "Cino", "Cingi", "Cinobu", 
                      "Ciwindi", "Cies", "Ci", "Cienxin", "Cihun", "Cikinil", 
                      "Cibon", "Cigilsu", "Citse", "Cinzon", "Cinli", "Cuskido", 
                      "Cukto", "Cunliu", "Cuncion", "Cuonwun", "Cunyu", 
                      "Cutne", "Culono", "Cuti", "Cui", "Cubu", "Cuxien", 
                      "Cudo", "Cufo", "Cunfu", "Cungo", "Cundol", "Culosun", 
                      "Sokofu", "Sohou", "Sokol", "Culci", "Sotnin", "Culul", 
                      "Soden", "Sodolun", "Socok", "Sodilu", "Sobole", "Sobuni", 
                      "Sobis", "Sonkon", "Somo", "Sofin", "Sonti", "Solilo", 
                      "Solwoc", "Sotun", "Sonsus", "Sohouk", "Sobo", "Solu", 
                      "Ses", "Sondonos", "Soltustik", "Senwic", "Seki", 
                      "Seloho", "Sedu", "Semoi", "Sekiton", "Selbo", "Siskin", 
                      "Senzo", "Sel", "Sityo", "Si", "Siokbi", "Sieto", 
                      "Sinsi", "Sikot", "Siufo", "Sinexis", "Sintokmo", 
                      "Sikin", "Suhot", "Sukyunik", "Sufoun", "Sumon", "Sundibot", 
                      "Sunbulno", "Sunyotni", "Suit", "Sutuo", "Suoxic", 
                      "Suson", "Xoinbo", "Subol", "Xohofec", "Sunbidu", 
                      "Suko", "Sun", "Xofo", "Xokulu", "Xobo", "Xontun", 
                      "Xobek", "Xokon", "Xonluk", "Xoboi", "Xomutlo", "Xe", 
                      "Xowose", "Xolu", "Xecinoc", "Xolxili", "Xemetsen", 
                      "Xon", "Xeti", "Xefizec", "Xingo", "Xifon", "Xentil", 
                      "Xiufu", "Xiulo", "Xiko", "Xidetli", "Xixulko", "Xisu", 
                      "Ximol", "Xincuon", "Ximu", "Xulmindo", "Xiwon", "Xiyocu", 
                      "Xuto", "Xuk", "Xusten", "Doi", "Xunyu", "Xuxok", 
                      "Doinbi", "Doho", "Dohil", "Doicel", "Dokdogo", "Dodou", 
                      "Doknu", "Dondun", "Dokcon", "Donus", "Dode", "Docui", 
                      "Dostoc", "Donuxin", "Deku", "Deko", "Des", "Den", 
                      "Di", "Dibo", "Dizel", "Detoi", "Denemek", "Dinci", 
                      "Didozu", "Dinzou", "Diyonde", "Duuhon", "Dile", "Dus", 
                      "Dukwelit", "Dumoko", "Duwoni", "Dui", "Duuncit", 
                      "Dusul", "Dubono", "Dustu", "Dungo", "Dundon", "Zoso", 
                      "Zomo", "Zoston", "Zomi", "Zonubi", "Zomuni", "Zonwul", 
                      "Zowo", "Zohit", "Zoi", "Zoloni", "Zohun", "Zoli", 
                      "Zogoc", "Zotesto", "Ze", "Zelen", "Zensi", "Zesto", 
                      "Zik", "Zizime", "Ziyon", "Zigil", "Zinkon", "Zicou", 
                      "Zixitu", "Zingu", "Ziziyo", "Ziwit", "Zuko", "Zusbot", 
                      "Zuwobu", "Zilyois", "Zungo", "Zuto", "Zuntulu", "Zuhu", 
                      "Zuyi", "Boifon", "Zunlo", "Boit", "Boholon", "Bogo", 
                      "Botuk", "Bodi", "Bostofis", "Boxo", "Boboun", "Bono", 
                      "Botyoto", "Bonoxo", "Bolimot", "Bongosi", "Bole", 
                      "Boyok", "Bomoge", "Bokofoc", "Bolce", "Boklon", "Bosol", 
                      "Bonti", "Bokbun", "Bolute", "Bolfele", "Betido", 
                      "Belisis", "Besol", "Belexu", "Beudo", "Beiku", "Besu", 
                      "Belete", "Besnehot", "Bindu", "Bi", "Binleo", "Bitun", 
                      "Bioli", "Bilit", "Bikonte", "Biomu", "Bicuon", "Biek", 
                      "Bit", "Bisu", "Bine", "Bibok", "Binhun", "Binton", 
                      "Buku", "Bucono", "Buswelin", "Buswen", "Bunxin", 
                      "Buyencok", "Bundu", "Bugot", "Buihi", "Busin", "Buslu", 
                      "Budogo", "Budiko", "Buzok", "Bumi", "Buntut", "Bunduki", 
                      "Fout", "Bulo", "Fohoso", "Bulusi", "Fos", "Bemon", 
                      "Bilus", "But", "Fonolon", "Foxo", "Fonmot", "Fonxin", 
                      "Folo", "Foko", "Fohon", "Fogicin", "Fodoloc", "Folni", 
                      "Fonfuk", "Folun", "Fecko", "Fikwun", "Felkono", "Felcin", 
                      "Fenuo", "Fildonbun", "Fiectu", "Fisun", "Fitikos", 
                      "Fiyuxit", "Fimosyos", "Ficwo", "Filo", "Fizi", "Fui", 
                      "Fiyen", "Fun", "Funsut", "Fulkoi", "Funlit", "Futsun", 
                      "Fuongok", "Fukuxi", "Fuus", "Fuxubin", "Funbetsi", 
                      "Funlok", "Fiki", "Mokon", "Funbo", "Motuo", "Moskul", 
                      "Mocko", "Mozulis", "Moziko", "Motsi", "Mozun", "Monodo", 
                      "Momoki", "Moxo", "Montuksol", "Mongo", "Moi", "Mokofo", 
                      "Moto", "Mokwon", "Motowo", "Motifo", "Mocibo", "Motsile", 
                      "Mofi", "Moniso", "Mefus", "Metlios", "Meduson", "Monbili", 
                      "Menyuu", "Menus", "Mixofo", "Meloc", "Misli", "Minyoto", 
                      "Minyo", "Miou", "Mikdol", "Miebil", "Miteten", "Mitmo", 
                      "Micin", "Miencok", "Mile", "Mihuon", "Muilo", "Mistu", 
                      "Muni", "Munyufo", "Mutyu", "Muun", "Muesi", "Mukonun", 
                      "Mut", "Muhoyon", "Mukno", "Mustokin", "Muxi", "Mufeu", 
                      "Noi", "Noo", "Mulu", "Nokdo", "Muncu", "Muncoti", 
                      "Nouku", "Nocido", "Nozi", "Non", "Nomu", "Noso", 
                      "Nonku", "Nodu", "Noyo", "Nonto", "Neigin", "No", 
                      "Nokso", "Noilu", "Nec", "Nexe", "Nebu", "Nendol", 
                      "Nexodi", "Neos", "Nelo", "Ni", "Nenko", "Nicu", "Nikful", 
                      "Niswi", "Niwos", "Nixin", "Nilol", "Nio", "Niok", 
                      "Niecni", "Nimu", "Nubuso", "Nucoto", "Nukulo", "Niltugu", 
                      "Nungo", "Numuno", "Nulto", "Nuluhu", "Wohi", "Nuyo", 
                      "Wokut", "Nus", "Nulun", "Wodino", "Wokto", "Wofok", 
                      "Wonkuk", "Wobi", "Woyu", "Woloko", "Wedo", "Wowoe", 
                      "Weilun", "Welto", "Wolik", "Weko", "Wetodu", "Wekeso", 
                      "Wexon", "Wikse", "Winit", "Wetu", "Wixonu", "Wixes", 
                      "Wibolo", "Wili", "Weloi", "Wuitsi", "Wuktomu", "Wuto", 
                      "Wutun", "Wik", "Wiluwo", "Wulus", "Wuot", "Losol", 
                      "Lohot", "Lozido", "Lobotol", "Longi", "Lozo", "Lon", 
                      "Loicok", "Lono", "Lotfen", "Lolu", "Londuluk", "Lozic", 
                      "Loc", "Lonkin", "Leknek", "Lexetko", "Legefu", "Lefotol", 
                      "Lionxin", "Lekin", "Liun", "Liubit", "Li", "Liule", 
                      "Lis", "Lito", "Libu", "Litiwe", "Listo", "Luhu", 
                      "Limien", "Lufono", "Lismu", "Luicu", "Lunsol", "Luok", 
                      "Luko", "Lucik", "Lucku", "Youmok", "Youti", "Yokuntik", 
                      "Lunti", "Yoskinyo", "Yogo", "Yosten", "Yobe", "Yodo", 
                      "Yofuk", "Youli", "Yoldun", "Yonlus", "Youxin", "Yok", 
                      "Yocno", "Yon", "Ye", "Yone", "Yinyunci", "Yinsuk", 
                      "Yumon", "Yundou", "Yukwoi", "Yunlon" ];

var ruleNames =  [ "postposition", "pronoun", "rawVerbs", "rawNouns", "rawModifiers", 
                   "connector" ];

function HisyeoWordParser (input) {
	antlr4.Parser.call(this, input);
    this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
    this.ruleNames = ruleNames;
    this.literalNames = literalNames;
    this.symbolicNames = symbolicNames;
    return this;
}

HisyeoWordParser.prototype = Object.create(antlr4.Parser.prototype);
HisyeoWordParser.prototype.constructor = HisyeoWordParser;

Object.defineProperty(HisyeoWordParser.prototype, "atn", {
	get : function() {
		return atn;
	}
});

HisyeoWordParser.EOF = antlr4.Token.EOF;
HisyeoWordParser.WS = 1;
HisyeoWordParser.ProperNoun = 2;
HisyeoWordParser.Comma = 3;
HisyeoWordParser.Colon = 4;
HisyeoWordParser.Period = 5;
HisyeoWordParser.Outo = 6;
HisyeoWordParser.Okulo = 7;
HisyeoWordParser.Oudi = 8;
HisyeoWordParser.Okot = 9;
HisyeoWordParser.Oksios = 10;
HisyeoWordParser.Oklumun = 11;
HisyeoWordParser.Oksun = 12;
HisyeoWordParser.Ogolol = 13;
HisyeoWordParser.Ogoge = 14;
HisyeoWordParser.Ocuo = 15;
HisyeoWordParser.Otos = 16;
HisyeoWordParser.Okoxu = 17;
HisyeoWordParser.Ostok = 18;
HisyeoWordParser.Odigon = 19;
HisyeoWordParser.Osyen = 20;
HisyeoWordParser.Ozuul = 21;
HisyeoWordParser.Oboki = 22;
HisyeoWordParser.Obo = 23;
HisyeoWordParser.Obunyun = 24;
HisyeoWordParser.Obulu = 25;
HisyeoWordParser.Ofek = 26;
HisyeoWordParser.Ofine = 27;
HisyeoWordParser.Omulto = 28;
HisyeoWordParser.Onkuol = 29;
HisyeoWordParser.Ono = 30;
HisyeoWordParser.Onkonu = 31;
HisyeoWordParser.Oncemon = 32;
HisyeoWordParser.Ondo = 33;
HisyeoWordParser.Ongolo = 34;
HisyeoWordParser.Ohel = 35;
HisyeoWordParser.Oitun = 36;
HisyeoWordParser.Onwoni = 37;
HisyeoWordParser.Otsotot = 38;
HisyeoWordParser.Onfibi = 39;
HisyeoWordParser.Osole = 40;
HisyeoWordParser.Oltu = 41;
HisyeoWordParser.Osti = 42;
HisyeoWordParser.Oldis = 43;
HisyeoWordParser.Ofo = 44;
HisyeoWordParser.Ozil = 45;
HisyeoWordParser.Odon = 46;
HisyeoWordParser.Obok = 47;
HisyeoWordParser.Oni = 48;
HisyeoWordParser.Et = 49;
HisyeoWordParser.Eson = 50;
HisyeoWordParser.Onton = 51;
HisyeoWordParser.Onsu = 52;
HisyeoWordParser.Eswen = 53;
HisyeoWordParser.Ole = 54;
HisyeoWordParser.Eloi = 55;
HisyeoWordParser.En = 56;
HisyeoWordParser.Eleke = 57;
HisyeoWordParser.Eo = 58;
HisyeoWordParser.Etso = 59;
HisyeoWordParser.Elentet = 60;
HisyeoWordParser.Elfu = 61;
HisyeoWordParser.Ebol = 62;
HisyeoWordParser.Eme = 63;
HisyeoWordParser.Efun = 64;
HisyeoWordParser.Itihos = 65;
HisyeoWordParser.Enbukun = 66;
HisyeoWordParser.Enkomon = 67;
HisyeoWordParser.Eleo = 68;
HisyeoWordParser.Isbulyol = 69;
HisyeoWordParser.Eto = 70;
HisyeoWordParser.Iciwu = 71;
HisyeoWordParser.Icwon = 72;
HisyeoWordParser.Istihol = 73;
HisyeoWordParser.Iwote = 74;
HisyeoWordParser.Isenso = 75;
HisyeoWordParser.Infultin = 76;
HisyeoWordParser.Isbonxu = 77;
HisyeoWordParser.Isko = 78;
HisyeoWordParser.Ixolo = 79;
HisyeoWordParser.Imon = 80;
HisyeoWordParser.Ibudu = 81;
HisyeoWordParser.Isibo = 82;
HisyeoWordParser.Ibuwe = 83;
HisyeoWordParser.Ilik = 84;
HisyeoWordParser.In = 85;
HisyeoWordParser.Ibole = 86;
HisyeoWordParser.Uklo = 87;
HisyeoWordParser.Usundul = 88;
HisyeoWordParser.Inboli = 89;
HisyeoWordParser.Uskifo = 90;
HisyeoWordParser.Ubolni = 91;
HisyeoWordParser.Ile = 92;
HisyeoWordParser.Ilxizuk = 93;
HisyeoWordParser.Umo = 94;
HisyeoWordParser.Ubenus = 95;
HisyeoWordParser.Ufulit = 96;
HisyeoWordParser.Undofol = 97;
HisyeoWordParser.Unbol = 98;
HisyeoWordParser.Uyo = 99;
HisyeoWordParser.Ulyo = 100;
HisyeoWordParser.Unon = 101;
HisyeoWordParser.U = 102;
HisyeoWordParser.Unbu = 103;
HisyeoWordParser.Usen = 104;
HisyeoWordParser.Ucumi = 105;
HisyeoWordParser.Usowo = 106;
HisyeoWordParser.Utok = 107;
HisyeoWordParser.Umomi = 108;
HisyeoWordParser.Usmon = 109;
HisyeoWordParser.Uslek = 110;
HisyeoWordParser.Unidu = 111;
HisyeoWordParser.Un = 112;
HisyeoWordParser.Unhilun = 113;
HisyeoWordParser.Uncoi = 114;
HisyeoWordParser.Ulkefi = 115;
HisyeoWordParser.Ulgukin = 116;
HisyeoWordParser.Ulonfu = 117;
HisyeoWordParser.Ulogun = 118;
HisyeoWordParser.Unfuno = 119;
HisyeoWordParser.Hokiki = 120;
HisyeoWordParser.Ulzo = 121;
HisyeoWordParser.Hoi = 122;
HisyeoWordParser.Hokoli = 123;
HisyeoWordParser.Hokuxi = 124;
HisyeoWordParser.Hosoun = 125;
HisyeoWordParser.Hoxobe = 126;
HisyeoWordParser.Hobiyo = 127;
HisyeoWordParser.Homus = 128;
HisyeoWordParser.Hondon = 129;
HisyeoWordParser.Hoos = 130;
HisyeoWordParser.Hosin = 131;
HisyeoWordParser.Hondot = 132;
HisyeoWordParser.Hofo = 133;
HisyeoWordParser.Hoktun = 134;
HisyeoWordParser.Hofezi = 135;
HisyeoWordParser.Hon = 136;
HisyeoWordParser.Honcou = 137;
HisyeoWordParser.Holuk = 138;
HisyeoWordParser.Holmo = 139;
HisyeoWordParser.Hodoku = 140;
HisyeoWordParser.Hefin = 141;
HisyeoWordParser.Henonde = 142;
HisyeoWordParser.Honyo = 143;
HisyeoWordParser.Helgo = 144;
HisyeoWordParser.Helxun = 145;
HisyeoWordParser.Henelo = 146;
HisyeoWordParser.Hitsu = 147;
HisyeoWordParser.Hitnodet = 148;
HisyeoWordParser.Hismo = 149;
HisyeoWordParser.Hizon = 150;
HisyeoWordParser.Hunzidu = 151;
HisyeoWordParser.Huluko = 152;
HisyeoWordParser.Huunhu = 153;
HisyeoWordParser.Huke = 154;
HisyeoWordParser.Hukun = 155;
HisyeoWordParser.Husku = 156;
HisyeoWordParser.Hustun = 157;
HisyeoWordParser.Hudul = 158;
HisyeoWordParser.Hunsik = 159;
HisyeoWordParser.Huzon = 160;
HisyeoWordParser.Hunsuon = 161;
HisyeoWordParser.Hiyoli = 162;
HisyeoWordParser.Huwuncul = 163;
HisyeoWordParser.Huwu = 164;
HisyeoWordParser.Hiskunco = 165;
HisyeoWordParser.Hiklihos = 166;
HisyeoWordParser.Hulodek = 167;
HisyeoWordParser.Hulu = 168;
HisyeoWordParser.Kocko = 169;
HisyeoWordParser.Kon = 170;
HisyeoWordParser.Kotilmok = 171;
HisyeoWordParser.Kobut = 172;
HisyeoWordParser.Kotonhon = 173;
HisyeoWordParser.Konxo = 174;
HisyeoWordParser.Ko = 175;
HisyeoWordParser.Kontol = 176;
HisyeoWordParser.Koi = 177;
HisyeoWordParser.Konbokbo = 178;
HisyeoWordParser.Konwo = 179;
HisyeoWordParser.Koto = 180;
HisyeoWordParser.Kolowu = 181;
HisyeoWordParser.Kokoku = 182;
HisyeoWordParser.Kos = 183;
HisyeoWordParser.Koson = 184;
HisyeoWordParser.Kotfusu = 185;
HisyeoWordParser.Koxente = 186;
HisyeoWordParser.Kotikol = 187;
HisyeoWordParser.Konen = 188;
HisyeoWordParser.Komu = 189;
HisyeoWordParser.Kodus = 190;
HisyeoWordParser.Kondodu = 191;
HisyeoWordParser.Kontesto = 192;
HisyeoWordParser.Kondonse = 193;
HisyeoWordParser.Kolmudul = 194;
HisyeoWordParser.Kosmo = 195;
HisyeoWordParser.Konyec = 196;
HisyeoWordParser.Konbo = 197;
HisyeoWordParser.Kelo = 198;
HisyeoWordParser.Ke = 199;
HisyeoWordParser.Keskin = 200;
HisyeoWordParser.Kexik = 201;
HisyeoWordParser.Kelos = 202;
HisyeoWordParser.Kiungo = 203;
HisyeoWordParser.Kistose = 204;
HisyeoWordParser.Kikolo = 205;
HisyeoWordParser.Kioso = 206;
HisyeoWordParser.Kiluku = 207;
HisyeoWordParser.Kisko = 208;
HisyeoWordParser.Kinoxi = 209;
HisyeoWordParser.Kino = 210;
HisyeoWordParser.Kiso = 211;
HisyeoWordParser.Kinse = 212;
HisyeoWordParser.Kuunme = 213;
HisyeoWordParser.Kinyosel = 214;
HisyeoWordParser.Kinlik = 215;
HisyeoWordParser.Kildo = 216;
HisyeoWordParser.Kiyo = 217;
HisyeoWordParser.Kut = 218;
HisyeoWordParser.Kutin = 219;
HisyeoWordParser.Kududo = 220;
HisyeoWordParser.Kukwon = 221;
HisyeoWordParser.Kuon = 222;
HisyeoWordParser.Kuocyo = 223;
HisyeoWordParser.Kuu = 224;
HisyeoWordParser.Kuonlon = 225;
HisyeoWordParser.Kukmut = 226;
HisyeoWordParser.Kusowi = 227;
HisyeoWordParser.Kunonti = 228;
HisyeoWordParser.Kuzou = 229;
HisyeoWordParser.Kudu = 230;
HisyeoWordParser.Kumun = 231;
HisyeoWordParser.Kuoxi = 232;
HisyeoWordParser.Kunhiun = 233;
HisyeoWordParser.Kuncien = 234;
HisyeoWordParser.Kungiyo = 235;
HisyeoWordParser.Kunbi = 236;
HisyeoWordParser.Kuldu = 237;
HisyeoWordParser.Gosil = 238;
HisyeoWordParser.Gos = 239;
HisyeoWordParser.Kulunun = 240;
HisyeoWordParser.Gomi = 241;
HisyeoWordParser.Kuyo = 242;
HisyeoWordParser.Goniso = 243;
HisyeoWordParser.Gonbu = 244;
HisyeoWordParser.Gonzil = 245;
HisyeoWordParser.Gongoxi = 246;
HisyeoWordParser.Golo = 247;
HisyeoWordParser.Golfon = 248;
HisyeoWordParser.Golbinus = 249;
HisyeoWordParser.Golun = 250;
HisyeoWordParser.Go = 251;
HisyeoWordParser.Gocidon = 252;
HisyeoWordParser.Gonyumon = 253;
HisyeoWordParser.Gowo = 254;
HisyeoWordParser.Goyu = 255;
HisyeoWordParser.Gemolen = 256;
HisyeoWordParser.Goluo = 257;
HisyeoWordParser.Gelmis = 258;
HisyeoWordParser.Gitno = 259;
HisyeoWordParser.Geko = 260;
HisyeoWordParser.Gion = 261;
HisyeoWordParser.Gik = 262;
HisyeoWordParser.Gito = 263;
HisyeoWordParser.Gubuyo = 264;
HisyeoWordParser.Gisgul = 265;
HisyeoWordParser.Gufis = 266;
HisyeoWordParser.Gueyu = 267;
HisyeoWordParser.Guexo = 268;
HisyeoWordParser.Gundole = 269;
HisyeoWordParser.Gudolo = 270;
HisyeoWordParser.Guso = 271;
HisyeoWordParser.Gunokol = 272;
HisyeoWordParser.Gumi = 273;
HisyeoWordParser.Guwolo = 274;
HisyeoWordParser.Gufoxe = 275;
HisyeoWordParser.Gufio = 276;
HisyeoWordParser.Gulu = 277;
HisyeoWordParser.Tou = 278;
HisyeoWordParser.Gulobi = 279;
HisyeoWordParser.Totsi = 280;
HisyeoWordParser.Touyen = 281;
HisyeoWordParser.Tohilok = 282;
HisyeoWordParser.Toswil = 283;
HisyeoWordParser.Toliyo = 284;
HisyeoWordParser.Towe = 285;
HisyeoWordParser.Tonbokcut = 286;
HisyeoWordParser.Tolen = 287;
HisyeoWordParser.Toliko = 288;
HisyeoWordParser.Tolxeto = 289;
HisyeoWordParser.To = 290;
HisyeoWordParser.Tocit = 291;
HisyeoWordParser.Toncoi = 292;
HisyeoWordParser.Tomos = 293;
HisyeoWordParser.Tolki = 294;
HisyeoWordParser.Toxutsi = 295;
HisyeoWordParser.Tenkin = 296;
HisyeoWordParser.Tetek = 297;
HisyeoWordParser.Tigoyo = 298;
HisyeoWordParser.Telo = 299;
HisyeoWordParser.Tifulci = 300;
HisyeoWordParser.Tonko = 301;
HisyeoWordParser.Tiu = 302;
HisyeoWordParser.Til = 303;
HisyeoWordParser.Tiku = 304;
HisyeoWordParser.Tukwos = 305;
HisyeoWordParser.Tikel = 306;
HisyeoWordParser.Tixo = 307;
HisyeoWordParser.Tubo = 308;
HisyeoWordParser.Titon = 309;
HisyeoWordParser.Timiok = 310;
HisyeoWordParser.Tuluti = 311;
HisyeoWordParser.Tuek = 312;
HisyeoWordParser.Tulkolyun = 313;
HisyeoWordParser.Tut = 314;
HisyeoWordParser.Tundu = 315;
HisyeoWordParser.Tuu = 316;
HisyeoWordParser.Tulokon = 317;
HisyeoWordParser.Tulono = 318;
HisyeoWordParser.Cok = 319;
HisyeoWordParser.Comen = 320;
HisyeoWordParser.Cokwoli = 321;
HisyeoWordParser.Cokyen = 322;
HisyeoWordParser.Conoi = 323;
HisyeoWordParser.Cosni = 324;
HisyeoWordParser.Conwebo = 325;
HisyeoWordParser.Colot = 326;
HisyeoWordParser.Coufon = 327;
HisyeoWordParser.Conzodo = 328;
HisyeoWordParser.Cot = 329;
HisyeoWordParser.Counton = 330;
HisyeoWordParser.Cocko = 331;
HisyeoWordParser.Comel = 332;
HisyeoWordParser.Conkok = 333;
HisyeoWordParser.Centik = 334;
HisyeoWordParser.Ceo = 335;
HisyeoWordParser.Cenci = 336;
HisyeoWordParser.Cenbo = 337;
HisyeoWordParser.Cen = 338;
HisyeoWordParser.Cixin = 339;
HisyeoWordParser.Cihou = 340;
HisyeoWordParser.Cifu = 341;
HisyeoWordParser.Cizi = 342;
HisyeoWordParser.Cifulo = 343;
HisyeoWordParser.Cino = 344;
HisyeoWordParser.Cingi = 345;
HisyeoWordParser.Cinobu = 346;
HisyeoWordParser.Ciwindi = 347;
HisyeoWordParser.Cies = 348;
HisyeoWordParser.Ci = 349;
HisyeoWordParser.Cienxin = 350;
HisyeoWordParser.Cihun = 351;
HisyeoWordParser.Cikinil = 352;
HisyeoWordParser.Cibon = 353;
HisyeoWordParser.Cigilsu = 354;
HisyeoWordParser.Citse = 355;
HisyeoWordParser.Cinzon = 356;
HisyeoWordParser.Cinli = 357;
HisyeoWordParser.Cuskido = 358;
HisyeoWordParser.Cukto = 359;
HisyeoWordParser.Cunliu = 360;
HisyeoWordParser.Cuncion = 361;
HisyeoWordParser.Cuonwun = 362;
HisyeoWordParser.Cunyu = 363;
HisyeoWordParser.Cutne = 364;
HisyeoWordParser.Culono = 365;
HisyeoWordParser.Cuti = 366;
HisyeoWordParser.Cui = 367;
HisyeoWordParser.Cubu = 368;
HisyeoWordParser.Cuxien = 369;
HisyeoWordParser.Cudo = 370;
HisyeoWordParser.Cufo = 371;
HisyeoWordParser.Cunfu = 372;
HisyeoWordParser.Cungo = 373;
HisyeoWordParser.Cundol = 374;
HisyeoWordParser.Culosun = 375;
HisyeoWordParser.Sokofu = 376;
HisyeoWordParser.Sohou = 377;
HisyeoWordParser.Sokol = 378;
HisyeoWordParser.Culci = 379;
HisyeoWordParser.Sotnin = 380;
HisyeoWordParser.Culul = 381;
HisyeoWordParser.Soden = 382;
HisyeoWordParser.Sodolun = 383;
HisyeoWordParser.Socok = 384;
HisyeoWordParser.Sodilu = 385;
HisyeoWordParser.Sobole = 386;
HisyeoWordParser.Sobuni = 387;
HisyeoWordParser.Sobis = 388;
HisyeoWordParser.Sonkon = 389;
HisyeoWordParser.Somo = 390;
HisyeoWordParser.Sofin = 391;
HisyeoWordParser.Sonti = 392;
HisyeoWordParser.Solilo = 393;
HisyeoWordParser.Solwoc = 394;
HisyeoWordParser.Sotun = 395;
HisyeoWordParser.Sonsus = 396;
HisyeoWordParser.Sohouk = 397;
HisyeoWordParser.Sobo = 398;
HisyeoWordParser.Solu = 399;
HisyeoWordParser.Ses = 400;
HisyeoWordParser.Sondonos = 401;
HisyeoWordParser.Soltustik = 402;
HisyeoWordParser.Senwic = 403;
HisyeoWordParser.Seki = 404;
HisyeoWordParser.Seloho = 405;
HisyeoWordParser.Sedu = 406;
HisyeoWordParser.Semoi = 407;
HisyeoWordParser.Sekiton = 408;
HisyeoWordParser.Selbo = 409;
HisyeoWordParser.Siskin = 410;
HisyeoWordParser.Senzo = 411;
HisyeoWordParser.Sel = 412;
HisyeoWordParser.Sityo = 413;
HisyeoWordParser.Si = 414;
HisyeoWordParser.Siokbi = 415;
HisyeoWordParser.Sieto = 416;
HisyeoWordParser.Sinsi = 417;
HisyeoWordParser.Sikot = 418;
HisyeoWordParser.Siufo = 419;
HisyeoWordParser.Sinexis = 420;
HisyeoWordParser.Sintokmo = 421;
HisyeoWordParser.Sikin = 422;
HisyeoWordParser.Suhot = 423;
HisyeoWordParser.Sukyunik = 424;
HisyeoWordParser.Sufoun = 425;
HisyeoWordParser.Sumon = 426;
HisyeoWordParser.Sundibot = 427;
HisyeoWordParser.Sunbulno = 428;
HisyeoWordParser.Sunyotni = 429;
HisyeoWordParser.Suit = 430;
HisyeoWordParser.Sutuo = 431;
HisyeoWordParser.Suoxic = 432;
HisyeoWordParser.Suson = 433;
HisyeoWordParser.Xoinbo = 434;
HisyeoWordParser.Subol = 435;
HisyeoWordParser.Xohofec = 436;
HisyeoWordParser.Sunbidu = 437;
HisyeoWordParser.Suko = 438;
HisyeoWordParser.Sun = 439;
HisyeoWordParser.Xofo = 440;
HisyeoWordParser.Xokulu = 441;
HisyeoWordParser.Xobo = 442;
HisyeoWordParser.Xontun = 443;
HisyeoWordParser.Xobek = 444;
HisyeoWordParser.Xokon = 445;
HisyeoWordParser.Xonluk = 446;
HisyeoWordParser.Xoboi = 447;
HisyeoWordParser.Xomutlo = 448;
HisyeoWordParser.Xe = 449;
HisyeoWordParser.Xowose = 450;
HisyeoWordParser.Xolu = 451;
HisyeoWordParser.Xecinoc = 452;
HisyeoWordParser.Xolxili = 453;
HisyeoWordParser.Xemetsen = 454;
HisyeoWordParser.Xon = 455;
HisyeoWordParser.Xeti = 456;
HisyeoWordParser.Xefizec = 457;
HisyeoWordParser.Xingo = 458;
HisyeoWordParser.Xifon = 459;
HisyeoWordParser.Xentil = 460;
HisyeoWordParser.Xiufu = 461;
HisyeoWordParser.Xiulo = 462;
HisyeoWordParser.Xiko = 463;
HisyeoWordParser.Xidetli = 464;
HisyeoWordParser.Xixulko = 465;
HisyeoWordParser.Xisu = 466;
HisyeoWordParser.Ximol = 467;
HisyeoWordParser.Xincuon = 468;
HisyeoWordParser.Ximu = 469;
HisyeoWordParser.Xulmindo = 470;
HisyeoWordParser.Xiwon = 471;
HisyeoWordParser.Xiyocu = 472;
HisyeoWordParser.Xuto = 473;
HisyeoWordParser.Xuk = 474;
HisyeoWordParser.Xusten = 475;
HisyeoWordParser.Doi = 476;
HisyeoWordParser.Xunyu = 477;
HisyeoWordParser.Xuxok = 478;
HisyeoWordParser.Doinbi = 479;
HisyeoWordParser.Doho = 480;
HisyeoWordParser.Dohil = 481;
HisyeoWordParser.Doicel = 482;
HisyeoWordParser.Dokdogo = 483;
HisyeoWordParser.Dodou = 484;
HisyeoWordParser.Doknu = 485;
HisyeoWordParser.Dondun = 486;
HisyeoWordParser.Dokcon = 487;
HisyeoWordParser.Donus = 488;
HisyeoWordParser.Dode = 489;
HisyeoWordParser.Docui = 490;
HisyeoWordParser.Dostoc = 491;
HisyeoWordParser.Donuxin = 492;
HisyeoWordParser.Deku = 493;
HisyeoWordParser.Deko = 494;
HisyeoWordParser.Des = 495;
HisyeoWordParser.Den = 496;
HisyeoWordParser.Di = 497;
HisyeoWordParser.Dibo = 498;
HisyeoWordParser.Dizel = 499;
HisyeoWordParser.Detoi = 500;
HisyeoWordParser.Denemek = 501;
HisyeoWordParser.Dinci = 502;
HisyeoWordParser.Didozu = 503;
HisyeoWordParser.Dinzou = 504;
HisyeoWordParser.Diyonde = 505;
HisyeoWordParser.Duuhon = 506;
HisyeoWordParser.Dile = 507;
HisyeoWordParser.Dus = 508;
HisyeoWordParser.Dukwelit = 509;
HisyeoWordParser.Dumoko = 510;
HisyeoWordParser.Duwoni = 511;
HisyeoWordParser.Dui = 512;
HisyeoWordParser.Duuncit = 513;
HisyeoWordParser.Dusul = 514;
HisyeoWordParser.Dubono = 515;
HisyeoWordParser.Dustu = 516;
HisyeoWordParser.Dungo = 517;
HisyeoWordParser.Dundon = 518;
HisyeoWordParser.Zoso = 519;
HisyeoWordParser.Zomo = 520;
HisyeoWordParser.Zoston = 521;
HisyeoWordParser.Zomi = 522;
HisyeoWordParser.Zonubi = 523;
HisyeoWordParser.Zomuni = 524;
HisyeoWordParser.Zonwul = 525;
HisyeoWordParser.Zowo = 526;
HisyeoWordParser.Zohit = 527;
HisyeoWordParser.Zoi = 528;
HisyeoWordParser.Zoloni = 529;
HisyeoWordParser.Zohun = 530;
HisyeoWordParser.Zoli = 531;
HisyeoWordParser.Zogoc = 532;
HisyeoWordParser.Zotesto = 533;
HisyeoWordParser.Ze = 534;
HisyeoWordParser.Zelen = 535;
HisyeoWordParser.Zensi = 536;
HisyeoWordParser.Zesto = 537;
HisyeoWordParser.Zik = 538;
HisyeoWordParser.Zizime = 539;
HisyeoWordParser.Ziyon = 540;
HisyeoWordParser.Zigil = 541;
HisyeoWordParser.Zinkon = 542;
HisyeoWordParser.Zicou = 543;
HisyeoWordParser.Zixitu = 544;
HisyeoWordParser.Zingu = 545;
HisyeoWordParser.Ziziyo = 546;
HisyeoWordParser.Ziwit = 547;
HisyeoWordParser.Zuko = 548;
HisyeoWordParser.Zusbot = 549;
HisyeoWordParser.Zuwobu = 550;
HisyeoWordParser.Zilyois = 551;
HisyeoWordParser.Zungo = 552;
HisyeoWordParser.Zuto = 553;
HisyeoWordParser.Zuntulu = 554;
HisyeoWordParser.Zuhu = 555;
HisyeoWordParser.Zuyi = 556;
HisyeoWordParser.Boifon = 557;
HisyeoWordParser.Zunlo = 558;
HisyeoWordParser.Boit = 559;
HisyeoWordParser.Boholon = 560;
HisyeoWordParser.Bogo = 561;
HisyeoWordParser.Botuk = 562;
HisyeoWordParser.Bodi = 563;
HisyeoWordParser.Bostofis = 564;
HisyeoWordParser.Boxo = 565;
HisyeoWordParser.Boboun = 566;
HisyeoWordParser.Bono = 567;
HisyeoWordParser.Botyoto = 568;
HisyeoWordParser.Bonoxo = 569;
HisyeoWordParser.Bolimot = 570;
HisyeoWordParser.Bongosi = 571;
HisyeoWordParser.Bole = 572;
HisyeoWordParser.Boyok = 573;
HisyeoWordParser.Bomoge = 574;
HisyeoWordParser.Bokofoc = 575;
HisyeoWordParser.Bolce = 576;
HisyeoWordParser.Boklon = 577;
HisyeoWordParser.Bosol = 578;
HisyeoWordParser.Bonti = 579;
HisyeoWordParser.Bokbun = 580;
HisyeoWordParser.Bolute = 581;
HisyeoWordParser.Bolfele = 582;
HisyeoWordParser.Betido = 583;
HisyeoWordParser.Belisis = 584;
HisyeoWordParser.Besol = 585;
HisyeoWordParser.Belexu = 586;
HisyeoWordParser.Beudo = 587;
HisyeoWordParser.Beiku = 588;
HisyeoWordParser.Besu = 589;
HisyeoWordParser.Belete = 590;
HisyeoWordParser.Besnehot = 591;
HisyeoWordParser.Bindu = 592;
HisyeoWordParser.Bi = 593;
HisyeoWordParser.Binleo = 594;
HisyeoWordParser.Bitun = 595;
HisyeoWordParser.Bioli = 596;
HisyeoWordParser.Bilit = 597;
HisyeoWordParser.Bikonte = 598;
HisyeoWordParser.Biomu = 599;
HisyeoWordParser.Bicuon = 600;
HisyeoWordParser.Biek = 601;
HisyeoWordParser.Bit = 602;
HisyeoWordParser.Bisu = 603;
HisyeoWordParser.Bine = 604;
HisyeoWordParser.Bibok = 605;
HisyeoWordParser.Binhun = 606;
HisyeoWordParser.Binton = 607;
HisyeoWordParser.Buku = 608;
HisyeoWordParser.Bucono = 609;
HisyeoWordParser.Buswelin = 610;
HisyeoWordParser.Buswen = 611;
HisyeoWordParser.Bunxin = 612;
HisyeoWordParser.Buyencok = 613;
HisyeoWordParser.Bundu = 614;
HisyeoWordParser.Bugot = 615;
HisyeoWordParser.Buihi = 616;
HisyeoWordParser.Busin = 617;
HisyeoWordParser.Buslu = 618;
HisyeoWordParser.Budogo = 619;
HisyeoWordParser.Budiko = 620;
HisyeoWordParser.Buzok = 621;
HisyeoWordParser.Bumi = 622;
HisyeoWordParser.Buntut = 623;
HisyeoWordParser.Bunduki = 624;
HisyeoWordParser.Fout = 625;
HisyeoWordParser.Bulo = 626;
HisyeoWordParser.Fohoso = 627;
HisyeoWordParser.Bulusi = 628;
HisyeoWordParser.Fos = 629;
HisyeoWordParser.Bemon = 630;
HisyeoWordParser.Bilus = 631;
HisyeoWordParser.But = 632;
HisyeoWordParser.Fonolon = 633;
HisyeoWordParser.Foxo = 634;
HisyeoWordParser.Fonmot = 635;
HisyeoWordParser.Fonxin = 636;
HisyeoWordParser.Folo = 637;
HisyeoWordParser.Foko = 638;
HisyeoWordParser.Fohon = 639;
HisyeoWordParser.Fogicin = 640;
HisyeoWordParser.Fodoloc = 641;
HisyeoWordParser.Folni = 642;
HisyeoWordParser.Fonfuk = 643;
HisyeoWordParser.Folun = 644;
HisyeoWordParser.Fecko = 645;
HisyeoWordParser.Fikwun = 646;
HisyeoWordParser.Felkono = 647;
HisyeoWordParser.Felcin = 648;
HisyeoWordParser.Fenuo = 649;
HisyeoWordParser.Fildonbun = 650;
HisyeoWordParser.Fiectu = 651;
HisyeoWordParser.Fisun = 652;
HisyeoWordParser.Fitikos = 653;
HisyeoWordParser.Fiyuxit = 654;
HisyeoWordParser.Fimosyos = 655;
HisyeoWordParser.Ficwo = 656;
HisyeoWordParser.Filo = 657;
HisyeoWordParser.Fizi = 658;
HisyeoWordParser.Fui = 659;
HisyeoWordParser.Fiyen = 660;
HisyeoWordParser.Fun = 661;
HisyeoWordParser.Funsut = 662;
HisyeoWordParser.Fulkoi = 663;
HisyeoWordParser.Funlit = 664;
HisyeoWordParser.Futsun = 665;
HisyeoWordParser.Fuongok = 666;
HisyeoWordParser.Fukuxi = 667;
HisyeoWordParser.Fuus = 668;
HisyeoWordParser.Fuxubin = 669;
HisyeoWordParser.Funbetsi = 670;
HisyeoWordParser.Funlok = 671;
HisyeoWordParser.Fiki = 672;
HisyeoWordParser.Mokon = 673;
HisyeoWordParser.Funbo = 674;
HisyeoWordParser.Motuo = 675;
HisyeoWordParser.Moskul = 676;
HisyeoWordParser.Mocko = 677;
HisyeoWordParser.Mozulis = 678;
HisyeoWordParser.Moziko = 679;
HisyeoWordParser.Motsi = 680;
HisyeoWordParser.Mozun = 681;
HisyeoWordParser.Monodo = 682;
HisyeoWordParser.Momoki = 683;
HisyeoWordParser.Moxo = 684;
HisyeoWordParser.Montuksol = 685;
HisyeoWordParser.Mongo = 686;
HisyeoWordParser.Moi = 687;
HisyeoWordParser.Mokofo = 688;
HisyeoWordParser.Moto = 689;
HisyeoWordParser.Mokwon = 690;
HisyeoWordParser.Motowo = 691;
HisyeoWordParser.Motifo = 692;
HisyeoWordParser.Mocibo = 693;
HisyeoWordParser.Motsile = 694;
HisyeoWordParser.Mofi = 695;
HisyeoWordParser.Moniso = 696;
HisyeoWordParser.Mefus = 697;
HisyeoWordParser.Metlios = 698;
HisyeoWordParser.Meduson = 699;
HisyeoWordParser.Monbili = 700;
HisyeoWordParser.Menyuu = 701;
HisyeoWordParser.Menus = 702;
HisyeoWordParser.Mixofo = 703;
HisyeoWordParser.Meloc = 704;
HisyeoWordParser.Misli = 705;
HisyeoWordParser.Minyoto = 706;
HisyeoWordParser.Minyo = 707;
HisyeoWordParser.Miou = 708;
HisyeoWordParser.Mikdol = 709;
HisyeoWordParser.Miebil = 710;
HisyeoWordParser.Miteten = 711;
HisyeoWordParser.Mitmo = 712;
HisyeoWordParser.Micin = 713;
HisyeoWordParser.Miencok = 714;
HisyeoWordParser.Mile = 715;
HisyeoWordParser.Mihuon = 716;
HisyeoWordParser.Muilo = 717;
HisyeoWordParser.Mistu = 718;
HisyeoWordParser.Muni = 719;
HisyeoWordParser.Munyufo = 720;
HisyeoWordParser.Mutyu = 721;
HisyeoWordParser.Muun = 722;
HisyeoWordParser.Muesi = 723;
HisyeoWordParser.Mukonun = 724;
HisyeoWordParser.Mut = 725;
HisyeoWordParser.Muhoyon = 726;
HisyeoWordParser.Mukno = 727;
HisyeoWordParser.Mustokin = 728;
HisyeoWordParser.Muxi = 729;
HisyeoWordParser.Mufeu = 730;
HisyeoWordParser.Noi = 731;
HisyeoWordParser.Noo = 732;
HisyeoWordParser.Mulu = 733;
HisyeoWordParser.Nokdo = 734;
HisyeoWordParser.Muncu = 735;
HisyeoWordParser.Muncoti = 736;
HisyeoWordParser.Nouku = 737;
HisyeoWordParser.Nocido = 738;
HisyeoWordParser.Nozi = 739;
HisyeoWordParser.Non = 740;
HisyeoWordParser.Nomu = 741;
HisyeoWordParser.Noso = 742;
HisyeoWordParser.Nonku = 743;
HisyeoWordParser.Nodu = 744;
HisyeoWordParser.Noyo = 745;
HisyeoWordParser.Nonto = 746;
HisyeoWordParser.Neigin = 747;
HisyeoWordParser.No = 748;
HisyeoWordParser.Nokso = 749;
HisyeoWordParser.Noilu = 750;
HisyeoWordParser.Nec = 751;
HisyeoWordParser.Nexe = 752;
HisyeoWordParser.Nebu = 753;
HisyeoWordParser.Nendol = 754;
HisyeoWordParser.Nexodi = 755;
HisyeoWordParser.Neos = 756;
HisyeoWordParser.Nelo = 757;
HisyeoWordParser.Ni = 758;
HisyeoWordParser.Nenko = 759;
HisyeoWordParser.Nicu = 760;
HisyeoWordParser.Nikful = 761;
HisyeoWordParser.Niswi = 762;
HisyeoWordParser.Niwos = 763;
HisyeoWordParser.Nixin = 764;
HisyeoWordParser.Nilol = 765;
HisyeoWordParser.Nio = 766;
HisyeoWordParser.Niok = 767;
HisyeoWordParser.Niecni = 768;
HisyeoWordParser.Nimu = 769;
HisyeoWordParser.Nubuso = 770;
HisyeoWordParser.Nucoto = 771;
HisyeoWordParser.Nukulo = 772;
HisyeoWordParser.Niltugu = 773;
HisyeoWordParser.Nungo = 774;
HisyeoWordParser.Numuno = 775;
HisyeoWordParser.Nulto = 776;
HisyeoWordParser.Nuluhu = 777;
HisyeoWordParser.Wohi = 778;
HisyeoWordParser.Nuyo = 779;
HisyeoWordParser.Wokut = 780;
HisyeoWordParser.Nus = 781;
HisyeoWordParser.Nulun = 782;
HisyeoWordParser.Wodino = 783;
HisyeoWordParser.Wokto = 784;
HisyeoWordParser.Wofok = 785;
HisyeoWordParser.Wonkuk = 786;
HisyeoWordParser.Wobi = 787;
HisyeoWordParser.Woyu = 788;
HisyeoWordParser.Woloko = 789;
HisyeoWordParser.Wedo = 790;
HisyeoWordParser.Wowoe = 791;
HisyeoWordParser.Weilun = 792;
HisyeoWordParser.Welto = 793;
HisyeoWordParser.Wolik = 794;
HisyeoWordParser.Weko = 795;
HisyeoWordParser.Wetodu = 796;
HisyeoWordParser.Wekeso = 797;
HisyeoWordParser.Wexon = 798;
HisyeoWordParser.Wikse = 799;
HisyeoWordParser.Winit = 800;
HisyeoWordParser.Wetu = 801;
HisyeoWordParser.Wixonu = 802;
HisyeoWordParser.Wixes = 803;
HisyeoWordParser.Wibolo = 804;
HisyeoWordParser.Wili = 805;
HisyeoWordParser.Weloi = 806;
HisyeoWordParser.Wuitsi = 807;
HisyeoWordParser.Wuktomu = 808;
HisyeoWordParser.Wuto = 809;
HisyeoWordParser.Wutun = 810;
HisyeoWordParser.Wik = 811;
HisyeoWordParser.Wiluwo = 812;
HisyeoWordParser.Wulus = 813;
HisyeoWordParser.Wuot = 814;
HisyeoWordParser.Losol = 815;
HisyeoWordParser.Lohot = 816;
HisyeoWordParser.Lozido = 817;
HisyeoWordParser.Lobotol = 818;
HisyeoWordParser.Longi = 819;
HisyeoWordParser.Lozo = 820;
HisyeoWordParser.Lon = 821;
HisyeoWordParser.Loicok = 822;
HisyeoWordParser.Lono = 823;
HisyeoWordParser.Lotfen = 824;
HisyeoWordParser.Lolu = 825;
HisyeoWordParser.Londuluk = 826;
HisyeoWordParser.Lozic = 827;
HisyeoWordParser.Loc = 828;
HisyeoWordParser.Lonkin = 829;
HisyeoWordParser.Leknek = 830;
HisyeoWordParser.Lexetko = 831;
HisyeoWordParser.Legefu = 832;
HisyeoWordParser.Lefotol = 833;
HisyeoWordParser.Lionxin = 834;
HisyeoWordParser.Lekin = 835;
HisyeoWordParser.Liun = 836;
HisyeoWordParser.Liubit = 837;
HisyeoWordParser.Li = 838;
HisyeoWordParser.Liule = 839;
HisyeoWordParser.Lis = 840;
HisyeoWordParser.Lito = 841;
HisyeoWordParser.Libu = 842;
HisyeoWordParser.Litiwe = 843;
HisyeoWordParser.Listo = 844;
HisyeoWordParser.Luhu = 845;
HisyeoWordParser.Limien = 846;
HisyeoWordParser.Lufono = 847;
HisyeoWordParser.Lismu = 848;
HisyeoWordParser.Luicu = 849;
HisyeoWordParser.Lunsol = 850;
HisyeoWordParser.Luok = 851;
HisyeoWordParser.Luko = 852;
HisyeoWordParser.Lucik = 853;
HisyeoWordParser.Lucku = 854;
HisyeoWordParser.Youmok = 855;
HisyeoWordParser.Youti = 856;
HisyeoWordParser.Yokuntik = 857;
HisyeoWordParser.Lunti = 858;
HisyeoWordParser.Yoskinyo = 859;
HisyeoWordParser.Yogo = 860;
HisyeoWordParser.Yosten = 861;
HisyeoWordParser.Yobe = 862;
HisyeoWordParser.Yodo = 863;
HisyeoWordParser.Yofuk = 864;
HisyeoWordParser.Youli = 865;
HisyeoWordParser.Yoldun = 866;
HisyeoWordParser.Yonlus = 867;
HisyeoWordParser.Youxin = 868;
HisyeoWordParser.Yok = 869;
HisyeoWordParser.Yocno = 870;
HisyeoWordParser.Yon = 871;
HisyeoWordParser.Ye = 872;
HisyeoWordParser.Yone = 873;
HisyeoWordParser.Yinyunci = 874;
HisyeoWordParser.Yinsuk = 875;
HisyeoWordParser.Yumon = 876;
HisyeoWordParser.Yundou = 877;
HisyeoWordParser.Yukwoi = 878;
HisyeoWordParser.Yunlon = 879;

HisyeoWordParser.RULE_postposition = 0;
HisyeoWordParser.RULE_pronoun = 1;
HisyeoWordParser.RULE_rawVerbs = 2;
HisyeoWordParser.RULE_rawNouns = 3;
HisyeoWordParser.RULE_rawModifiers = 4;
HisyeoWordParser.RULE_connector = 5;


function PostpositionContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoWordParser.RULE_postposition;
    return this;
}

PostpositionContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
PostpositionContext.prototype.constructor = PostpositionContext;

PostpositionContext.prototype.Ko = function() {
    return this.getToken(HisyeoWordParser.Ko, 0);
};

PostpositionContext.prototype.Ci = function() {
    return this.getToken(HisyeoWordParser.Ci, 0);
};

PostpositionContext.prototype.Ze = function() {
    return this.getToken(HisyeoWordParser.Ze, 0);
};

PostpositionContext.prototype.Foxo = function() {
    return this.getToken(HisyeoWordParser.Foxo, 0);
};

PostpositionContext.prototype.Lotfen = function() {
    return this.getToken(HisyeoWordParser.Lotfen, 0);
};

PostpositionContext.prototype.Loicok = function() {
    return this.getToken(HisyeoWordParser.Loicok, 0);
};

PostpositionContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.enterPostposition(this);
	}
};

PostpositionContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.exitPostposition(this);
	}
};

PostpositionContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoWordParserVisitor ) {
        return visitor.visitPostposition(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoWordParser.PostpositionContext = PostpositionContext;

HisyeoWordParser.prototype.postposition = function() {

    var localctx = new PostpositionContext(this, this._ctx, this.state);
    this.enterRule(localctx, 0, HisyeoWordParser.RULE_postposition);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 12;
        _la = this._input.LA(1);
        if(!(_la===HisyeoWordParser.Ko || _la===HisyeoWordParser.Ci || _la===HisyeoWordParser.Ze || _la===HisyeoWordParser.Foxo || _la===HisyeoWordParser.Loicok || _la===HisyeoWordParser.Lotfen)) {
        this._errHandler.recoverInline(this);
        }
        else {
        	this._errHandler.reportMatch(this);
            this.consume();
        }
    } catch (re) {
    	if(re instanceof antlr4.error.RecognitionException) {
	        localctx.exception = re;
	        this._errHandler.reportError(this, re);
	        this._errHandler.recover(this, re);
	    } else {
	    	throw re;
	    }
    } finally {
        this.exitRule();
    }
    return localctx;
};


function PronounContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoWordParser.RULE_pronoun;
    return this;
}

PronounContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
PronounContext.prototype.constructor = PronounContext;

PronounContext.prototype.Ozuul = function() {
    return this.getToken(HisyeoWordParser.Ozuul, 0);
};

PronounContext.prototype.Ono = function() {
    return this.getToken(HisyeoWordParser.Ono, 0);
};

PronounContext.prototype.Ofo = function() {
    return this.getToken(HisyeoWordParser.Ofo, 0);
};

PronounContext.prototype.Ulyo = function() {
    return this.getToken(HisyeoWordParser.Ulyo, 0);
};

PronounContext.prototype.Cizi = function() {
    return this.getToken(HisyeoWordParser.Cizi, 0);
};

PronounContext.prototype.Dizel = function() {
    return this.getToken(HisyeoWordParser.Dizel, 0);
};

PronounContext.prototype.Zik = function() {
    return this.getToken(HisyeoWordParser.Zik, 0);
};

PronounContext.prototype.Noyo = function() {
    return this.getToken(HisyeoWordParser.Noyo, 0);
};

PronounContext.prototype.Ni = function() {
    return this.getToken(HisyeoWordParser.Ni, 0);
};

PronounContext.prototype.Nio = function() {
    return this.getToken(HisyeoWordParser.Nio, 0);
};

PronounContext.prototype.Nimu = function() {
    return this.getToken(HisyeoWordParser.Nimu, 0);
};

PronounContext.prototype.Nus = function() {
    return this.getToken(HisyeoWordParser.Nus, 0);
};

PronounContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.enterPronoun(this);
	}
};

PronounContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.exitPronoun(this);
	}
};

PronounContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoWordParserVisitor ) {
        return visitor.visitPronoun(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoWordParser.PronounContext = PronounContext;

HisyeoWordParser.prototype.pronoun = function() {

    var localctx = new PronounContext(this, this._ctx, this.state);
    this.enterRule(localctx, 2, HisyeoWordParser.RULE_pronoun);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 14;
        _la = this._input.LA(1);
        if(!(((((_la - 21)) & ~0x1f) == 0 && ((1 << (_la - 21)) & ((1 << (HisyeoWordParser.Ozuul - 21)) | (1 << (HisyeoWordParser.Ono - 21)) | (1 << (HisyeoWordParser.Ofo - 21)))) !== 0) || _la===HisyeoWordParser.Ulyo || _la===HisyeoWordParser.Cizi || _la===HisyeoWordParser.Dizel || _la===HisyeoWordParser.Zik || ((((_la - 745)) & ~0x1f) == 0 && ((1 << (_la - 745)) & ((1 << (HisyeoWordParser.Noyo - 745)) | (1 << (HisyeoWordParser.Ni - 745)) | (1 << (HisyeoWordParser.Nio - 745)) | (1 << (HisyeoWordParser.Nimu - 745)))) !== 0) || _la===HisyeoWordParser.Nus)) {
        this._errHandler.recoverInline(this);
        }
        else {
        	this._errHandler.reportMatch(this);
            this.consume();
        }
    } catch (re) {
    	if(re instanceof antlr4.error.RecognitionException) {
	        localctx.exception = re;
	        this._errHandler.reportError(this, re);
	        this._errHandler.recover(this, re);
	    } else {
	    	throw re;
	    }
    } finally {
        this.exitRule();
    }
    return localctx;
};


function RawVerbsContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoWordParser.RULE_rawVerbs;
    return this;
}

RawVerbsContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
RawVerbsContext.prototype.constructor = RawVerbsContext;

RawVerbsContext.prototype.Outo = function() {
    return this.getToken(HisyeoWordParser.Outo, 0);
};

RawVerbsContext.prototype.Okot = function() {
    return this.getToken(HisyeoWordParser.Okot, 0);
};

RawVerbsContext.prototype.Okulo = function() {
    return this.getToken(HisyeoWordParser.Okulo, 0);
};

RawVerbsContext.prototype.Ogolol = function() {
    return this.getToken(HisyeoWordParser.Ogolol, 0);
};

RawVerbsContext.prototype.Obulu = function() {
    return this.getToken(HisyeoWordParser.Obulu, 0);
};

RawVerbsContext.prototype.Onkonu = function() {
    return this.getToken(HisyeoWordParser.Onkonu, 0);
};

RawVerbsContext.prototype.Onkuol = function() {
    return this.getToken(HisyeoWordParser.Onkuol, 0);
};

RawVerbsContext.prototype.Oncemon = function() {
    return this.getToken(HisyeoWordParser.Oncemon, 0);
};

RawVerbsContext.prototype.Ondo = function() {
    return this.getToken(HisyeoWordParser.Ondo, 0);
};

RawVerbsContext.prototype.Oitun = function() {
    return this.getToken(HisyeoWordParser.Oitun, 0);
};

RawVerbsContext.prototype.Onton = function() {
    return this.getToken(HisyeoWordParser.Onton, 0);
};

RawVerbsContext.prototype.Isko = function() {
    return this.getToken(HisyeoWordParser.Isko, 0);
};

RawVerbsContext.prototype.Imon = function() {
    return this.getToken(HisyeoWordParser.Imon, 0);
};

RawVerbsContext.prototype.Icwon = function() {
    return this.getToken(HisyeoWordParser.Icwon, 0);
};

RawVerbsContext.prototype.Uskifo = function() {
    return this.getToken(HisyeoWordParser.Uskifo, 0);
};

RawVerbsContext.prototype.Unon = function() {
    return this.getToken(HisyeoWordParser.Unon, 0);
};

RawVerbsContext.prototype.Uslek = function() {
    return this.getToken(HisyeoWordParser.Uslek, 0);
};

RawVerbsContext.prototype.Unhilun = function() {
    return this.getToken(HisyeoWordParser.Unhilun, 0);
};

RawVerbsContext.prototype.Hobiyo = function() {
    return this.getToken(HisyeoWordParser.Hobiyo, 0);
};

RawVerbsContext.prototype.Hofo = function() {
    return this.getToken(HisyeoWordParser.Hofo, 0);
};

RawVerbsContext.prototype.Hodoku = function() {
    return this.getToken(HisyeoWordParser.Hodoku, 0);
};

RawVerbsContext.prototype.Hefin = function() {
    return this.getToken(HisyeoWordParser.Hefin, 0);
};

RawVerbsContext.prototype.Helgo = function() {
    return this.getToken(HisyeoWordParser.Helgo, 0);
};

RawVerbsContext.prototype.Huke = function() {
    return this.getToken(HisyeoWordParser.Huke, 0);
};

RawVerbsContext.prototype.Hukun = function() {
    return this.getToken(HisyeoWordParser.Hukun, 0);
};

RawVerbsContext.prototype.Husku = function() {
    return this.getToken(HisyeoWordParser.Husku, 0);
};

RawVerbsContext.prototype.Kontol = function() {
    return this.getToken(HisyeoWordParser.Kontol, 0);
};

RawVerbsContext.prototype.Koto = function() {
    return this.getToken(HisyeoWordParser.Koto, 0);
};

RawVerbsContext.prototype.Kos = function() {
    return this.getToken(HisyeoWordParser.Kos, 0);
};

RawVerbsContext.prototype.Koson = function() {
    return this.getToken(HisyeoWordParser.Koson, 0);
};

RawVerbsContext.prototype.Kontesto = function() {
    return this.getToken(HisyeoWordParser.Kontesto, 0);
};

RawVerbsContext.prototype.Kondodu = function() {
    return this.getToken(HisyeoWordParser.Kondodu, 0);
};

RawVerbsContext.prototype.Kelo = function() {
    return this.getToken(HisyeoWordParser.Kelo, 0);
};

RawVerbsContext.prototype.Kiso = function() {
    return this.getToken(HisyeoWordParser.Kiso, 0);
};

RawVerbsContext.prototype.Kududo = function() {
    return this.getToken(HisyeoWordParser.Kududo, 0);
};

RawVerbsContext.prototype.Gomi = function() {
    return this.getToken(HisyeoWordParser.Gomi, 0);
};

RawVerbsContext.prototype.Goniso = function() {
    return this.getToken(HisyeoWordParser.Goniso, 0);
};

RawVerbsContext.prototype.Golun = function() {
    return this.getToken(HisyeoWordParser.Golun, 0);
};

RawVerbsContext.prototype.Golo = function() {
    return this.getToken(HisyeoWordParser.Golo, 0);
};

RawVerbsContext.prototype.Gocidon = function() {
    return this.getToken(HisyeoWordParser.Gocidon, 0);
};

RawVerbsContext.prototype.Gufio = function() {
    return this.getToken(HisyeoWordParser.Gufio, 0);
};

RawVerbsContext.prototype.Guwolo = function() {
    return this.getToken(HisyeoWordParser.Guwolo, 0);
};

RawVerbsContext.prototype.Toswil = function() {
    return this.getToken(HisyeoWordParser.Toswil, 0);
};

RawVerbsContext.prototype.Touyen = function() {
    return this.getToken(HisyeoWordParser.Touyen, 0);
};

RawVerbsContext.prototype.Tenkin = function() {
    return this.getToken(HisyeoWordParser.Tenkin, 0);
};

RawVerbsContext.prototype.Tuluti = function() {
    return this.getToken(HisyeoWordParser.Tuluti, 0);
};

RawVerbsContext.prototype.Tuek = function() {
    return this.getToken(HisyeoWordParser.Tuek, 0);
};

RawVerbsContext.prototype.Tuu = function() {
    return this.getToken(HisyeoWordParser.Tuu, 0);
};

RawVerbsContext.prototype.Tulokon = function() {
    return this.getToken(HisyeoWordParser.Tulokon, 0);
};

RawVerbsContext.prototype.Conwebo = function() {
    return this.getToken(HisyeoWordParser.Conwebo, 0);
};

RawVerbsContext.prototype.Coufon = function() {
    return this.getToken(HisyeoWordParser.Coufon, 0);
};

RawVerbsContext.prototype.Cixin = function() {
    return this.getToken(HisyeoWordParser.Cixin, 0);
};

RawVerbsContext.prototype.Cifu = function() {
    return this.getToken(HisyeoWordParser.Cifu, 0);
};

RawVerbsContext.prototype.Cihun = function() {
    return this.getToken(HisyeoWordParser.Cihun, 0);
};

RawVerbsContext.prototype.Citse = function() {
    return this.getToken(HisyeoWordParser.Citse, 0);
};

RawVerbsContext.prototype.Cukto = function() {
    return this.getToken(HisyeoWordParser.Cukto, 0);
};

RawVerbsContext.prototype.Cinli = function() {
    return this.getToken(HisyeoWordParser.Cinli, 0);
};

RawVerbsContext.prototype.Cutne = function() {
    return this.getToken(HisyeoWordParser.Cutne, 0);
};

RawVerbsContext.prototype.Cuncion = function() {
    return this.getToken(HisyeoWordParser.Cuncion, 0);
};

RawVerbsContext.prototype.Cunliu = function() {
    return this.getToken(HisyeoWordParser.Cunliu, 0);
};

RawVerbsContext.prototype.Culono = function() {
    return this.getToken(HisyeoWordParser.Culono, 0);
};

RawVerbsContext.prototype.Cudo = function() {
    return this.getToken(HisyeoWordParser.Cudo, 0);
};

RawVerbsContext.prototype.Cufo = function() {
    return this.getToken(HisyeoWordParser.Cufo, 0);
};

RawVerbsContext.prototype.Cungo = function() {
    return this.getToken(HisyeoWordParser.Cungo, 0);
};

RawVerbsContext.prototype.Culosun = function() {
    return this.getToken(HisyeoWordParser.Culosun, 0);
};

RawVerbsContext.prototype.Socok = function() {
    return this.getToken(HisyeoWordParser.Socok, 0);
};

RawVerbsContext.prototype.Sobole = function() {
    return this.getToken(HisyeoWordParser.Sobole, 0);
};

RawVerbsContext.prototype.Somo = function() {
    return this.getToken(HisyeoWordParser.Somo, 0);
};

RawVerbsContext.prototype.Sobis = function() {
    return this.getToken(HisyeoWordParser.Sobis, 0);
};

RawVerbsContext.prototype.Solu = function() {
    return this.getToken(HisyeoWordParser.Solu, 0);
};

RawVerbsContext.prototype.Seloho = function() {
    return this.getToken(HisyeoWordParser.Seloho, 0);
};

RawVerbsContext.prototype.Sityo = function() {
    return this.getToken(HisyeoWordParser.Sityo, 0);
};

RawVerbsContext.prototype.Siufo = function() {
    return this.getToken(HisyeoWordParser.Siufo, 0);
};

RawVerbsContext.prototype.Suoxic = function() {
    return this.getToken(HisyeoWordParser.Suoxic, 0);
};

RawVerbsContext.prototype.Suko = function() {
    return this.getToken(HisyeoWordParser.Suko, 0);
};

RawVerbsContext.prototype.Xokulu = function() {
    return this.getToken(HisyeoWordParser.Xokulu, 0);
};

RawVerbsContext.prototype.Xobo = function() {
    return this.getToken(HisyeoWordParser.Xobo, 0);
};

RawVerbsContext.prototype.Xontun = function() {
    return this.getToken(HisyeoWordParser.Xontun, 0);
};

RawVerbsContext.prototype.Xefizec = function() {
    return this.getToken(HisyeoWordParser.Xefizec, 0);
};

RawVerbsContext.prototype.Xiufu = function() {
    return this.getToken(HisyeoWordParser.Xiufu, 0);
};

RawVerbsContext.prototype.Xiwon = function() {
    return this.getToken(HisyeoWordParser.Xiwon, 0);
};

RawVerbsContext.prototype.Xusten = function() {
    return this.getToken(HisyeoWordParser.Xusten, 0);
};

RawVerbsContext.prototype.Doho = function() {
    return this.getToken(HisyeoWordParser.Doho, 0);
};

RawVerbsContext.prototype.Doicel = function() {
    return this.getToken(HisyeoWordParser.Doicel, 0);
};

RawVerbsContext.prototype.Dokdogo = function() {
    return this.getToken(HisyeoWordParser.Dokdogo, 0);
};

RawVerbsContext.prototype.Doknu = function() {
    return this.getToken(HisyeoWordParser.Doknu, 0);
};

RawVerbsContext.prototype.Dodou = function() {
    return this.getToken(HisyeoWordParser.Dodou, 0);
};

RawVerbsContext.prototype.Dostoc = function() {
    return this.getToken(HisyeoWordParser.Dostoc, 0);
};

RawVerbsContext.prototype.Deko = function() {
    return this.getToken(HisyeoWordParser.Deko, 0);
};

RawVerbsContext.prototype.Denemek = function() {
    return this.getToken(HisyeoWordParser.Denemek, 0);
};

RawVerbsContext.prototype.Di = function() {
    return this.getToken(HisyeoWordParser.Di, 0);
};

RawVerbsContext.prototype.Diyonde = function() {
    return this.getToken(HisyeoWordParser.Diyonde, 0);
};

RawVerbsContext.prototype.Duuhon = function() {
    return this.getToken(HisyeoWordParser.Duuhon, 0);
};

RawVerbsContext.prototype.Dustu = function() {
    return this.getToken(HisyeoWordParser.Dustu, 0);
};

RawVerbsContext.prototype.Dungo = function() {
    return this.getToken(HisyeoWordParser.Dungo, 0);
};

RawVerbsContext.prototype.Dubono = function() {
    return this.getToken(HisyeoWordParser.Dubono, 0);
};

RawVerbsContext.prototype.Zohit = function() {
    return this.getToken(HisyeoWordParser.Zohit, 0);
};

RawVerbsContext.prototype.Zicou = function() {
    return this.getToken(HisyeoWordParser.Zicou, 0);
};

RawVerbsContext.prototype.Zuwobu = function() {
    return this.getToken(HisyeoWordParser.Zuwobu, 0);
};

RawVerbsContext.prototype.Zuto = function() {
    return this.getToken(HisyeoWordParser.Zuto, 0);
};

RawVerbsContext.prototype.Zuyi = function() {
    return this.getToken(HisyeoWordParser.Zuyi, 0);
};

RawVerbsContext.prototype.Boifon = function() {
    return this.getToken(HisyeoWordParser.Boifon, 0);
};

RawVerbsContext.prototype.Bokofoc = function() {
    return this.getToken(HisyeoWordParser.Bokofoc, 0);
};

RawVerbsContext.prototype.Bosol = function() {
    return this.getToken(HisyeoWordParser.Bosol, 0);
};

RawVerbsContext.prototype.Boklon = function() {
    return this.getToken(HisyeoWordParser.Boklon, 0);
};

RawVerbsContext.prototype.Betido = function() {
    return this.getToken(HisyeoWordParser.Betido, 0);
};

RawVerbsContext.prototype.Besol = function() {
    return this.getToken(HisyeoWordParser.Besol, 0);
};

RawVerbsContext.prototype.Belexu = function() {
    return this.getToken(HisyeoWordParser.Belexu, 0);
};

RawVerbsContext.prototype.Besnehot = function() {
    return this.getToken(HisyeoWordParser.Besnehot, 0);
};

RawVerbsContext.prototype.Beudo = function() {
    return this.getToken(HisyeoWordParser.Beudo, 0);
};

RawVerbsContext.prototype.Bemon = function() {
    return this.getToken(HisyeoWordParser.Bemon, 0);
};

RawVerbsContext.prototype.Biek = function() {
    return this.getToken(HisyeoWordParser.Biek, 0);
};

RawVerbsContext.prototype.Bucono = function() {
    return this.getToken(HisyeoWordParser.Bucono, 0);
};

RawVerbsContext.prototype.Buswen = function() {
    return this.getToken(HisyeoWordParser.Buswen, 0);
};

RawVerbsContext.prototype.Fohoso = function() {
    return this.getToken(HisyeoWordParser.Fohoso, 0);
};

RawVerbsContext.prototype.Folun = function() {
    return this.getToken(HisyeoWordParser.Folun, 0);
};

RawVerbsContext.prototype.Fisun = function() {
    return this.getToken(HisyeoWordParser.Fisun, 0);
};

RawVerbsContext.prototype.Fiyuxit = function() {
    return this.getToken(HisyeoWordParser.Fiyuxit, 0);
};

RawVerbsContext.prototype.Fizi = function() {
    return this.getToken(HisyeoWordParser.Fizi, 0);
};

RawVerbsContext.prototype.Fui = function() {
    return this.getToken(HisyeoWordParser.Fui, 0);
};

RawVerbsContext.prototype.Fulkoi = function() {
    return this.getToken(HisyeoWordParser.Fulkoi, 0);
};

RawVerbsContext.prototype.Futsun = function() {
    return this.getToken(HisyeoWordParser.Futsun, 0);
};

RawVerbsContext.prototype.Funbo = function() {
    return this.getToken(HisyeoWordParser.Funbo, 0);
};

RawVerbsContext.prototype.Mokon = function() {
    return this.getToken(HisyeoWordParser.Mokon, 0);
};

RawVerbsContext.prototype.Motsi = function() {
    return this.getToken(HisyeoWordParser.Motsi, 0);
};

RawVerbsContext.prototype.Monodo = function() {
    return this.getToken(HisyeoWordParser.Monodo, 0);
};

RawVerbsContext.prototype.Motsile = function() {
    return this.getToken(HisyeoWordParser.Motsile, 0);
};

RawVerbsContext.prototype.Moniso = function() {
    return this.getToken(HisyeoWordParser.Moniso, 0);
};

RawVerbsContext.prototype.Muncoti = function() {
    return this.getToken(HisyeoWordParser.Muncoti, 0);
};

RawVerbsContext.prototype.Nocido = function() {
    return this.getToken(HisyeoWordParser.Nocido, 0);
};

RawVerbsContext.prototype.Munyufo = function() {
    return this.getToken(HisyeoWordParser.Munyufo, 0);
};

RawVerbsContext.prototype.Niltugu = function() {
    return this.getToken(HisyeoWordParser.Niltugu, 0);
};

RawVerbsContext.prototype.Niwos = function() {
    return this.getToken(HisyeoWordParser.Niwos, 0);
};

RawVerbsContext.prototype.Wofok = function() {
    return this.getToken(HisyeoWordParser.Wofok, 0);
};

RawVerbsContext.prototype.Wedo = function() {
    return this.getToken(HisyeoWordParser.Wedo, 0);
};

RawVerbsContext.prototype.Weilun = function() {
    return this.getToken(HisyeoWordParser.Weilun, 0);
};

RawVerbsContext.prototype.Wekeso = function() {
    return this.getToken(HisyeoWordParser.Wekeso, 0);
};

RawVerbsContext.prototype.Wetodu = function() {
    return this.getToken(HisyeoWordParser.Wetodu, 0);
};

RawVerbsContext.prototype.Wetu = function() {
    return this.getToken(HisyeoWordParser.Wetu, 0);
};

RawVerbsContext.prototype.Weko = function() {
    return this.getToken(HisyeoWordParser.Weko, 0);
};

RawVerbsContext.prototype.Weloi = function() {
    return this.getToken(HisyeoWordParser.Weloi, 0);
};

RawVerbsContext.prototype.Wuitsi = function() {
    return this.getToken(HisyeoWordParser.Wuitsi, 0);
};

RawVerbsContext.prototype.Lobotol = function() {
    return this.getToken(HisyeoWordParser.Lobotol, 0);
};

RawVerbsContext.prototype.Lozic = function() {
    return this.getToken(HisyeoWordParser.Lozic, 0);
};

RawVerbsContext.prototype.Liun = function() {
    return this.getToken(HisyeoWordParser.Liun, 0);
};

RawVerbsContext.prototype.Liubit = function() {
    return this.getToken(HisyeoWordParser.Liubit, 0);
};

RawVerbsContext.prototype.Lufono = function() {
    return this.getToken(HisyeoWordParser.Lufono, 0);
};

RawVerbsContext.prototype.Lunsol = function() {
    return this.getToken(HisyeoWordParser.Lunsol, 0);
};

RawVerbsContext.prototype.Yosten = function() {
    return this.getToken(HisyeoWordParser.Yosten, 0);
};

RawVerbsContext.prototype.Yon = function() {
    return this.getToken(HisyeoWordParser.Yon, 0);
};

RawVerbsContext.prototype.Yundou = function() {
    return this.getToken(HisyeoWordParser.Yundou, 0);
};

RawVerbsContext.prototype.Yunlon = function() {
    return this.getToken(HisyeoWordParser.Yunlon, 0);
};

RawVerbsContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.enterRawVerbs(this);
	}
};

RawVerbsContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.exitRawVerbs(this);
	}
};

RawVerbsContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoWordParserVisitor ) {
        return visitor.visitRawVerbs(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoWordParser.RawVerbsContext = RawVerbsContext;

HisyeoWordParser.prototype.rawVerbs = function() {

    var localctx = new RawVerbsContext(this, this._ctx, this.state);
    this.enterRule(localctx, 4, HisyeoWordParser.RULE_rawVerbs);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 16;
        _la = this._input.LA(1);
        if(!(((((_la - 6)) & ~0x1f) == 0 && ((1 << (_la - 6)) & ((1 << (HisyeoWordParser.Outo - 6)) | (1 << (HisyeoWordParser.Okulo - 6)) | (1 << (HisyeoWordParser.Okot - 6)) | (1 << (HisyeoWordParser.Ogolol - 6)) | (1 << (HisyeoWordParser.Obulu - 6)) | (1 << (HisyeoWordParser.Onkuol - 6)) | (1 << (HisyeoWordParser.Onkonu - 6)) | (1 << (HisyeoWordParser.Oncemon - 6)) | (1 << (HisyeoWordParser.Ondo - 6)) | (1 << (HisyeoWordParser.Oitun - 6)))) !== 0) || ((((_la - 51)) & ~0x1f) == 0 && ((1 << (_la - 51)) & ((1 << (HisyeoWordParser.Onton - 51)) | (1 << (HisyeoWordParser.Icwon - 51)) | (1 << (HisyeoWordParser.Isko - 51)) | (1 << (HisyeoWordParser.Imon - 51)))) !== 0) || ((((_la - 90)) & ~0x1f) == 0 && ((1 << (_la - 90)) & ((1 << (HisyeoWordParser.Uskifo - 90)) | (1 << (HisyeoWordParser.Unon - 90)) | (1 << (HisyeoWordParser.Uslek - 90)) | (1 << (HisyeoWordParser.Unhilun - 90)))) !== 0) || ((((_la - 127)) & ~0x1f) == 0 && ((1 << (_la - 127)) & ((1 << (HisyeoWordParser.Hobiyo - 127)) | (1 << (HisyeoWordParser.Hofo - 127)) | (1 << (HisyeoWordParser.Hodoku - 127)) | (1 << (HisyeoWordParser.Hefin - 127)) | (1 << (HisyeoWordParser.Helgo - 127)) | (1 << (HisyeoWordParser.Huke - 127)) | (1 << (HisyeoWordParser.Hukun - 127)) | (1 << (HisyeoWordParser.Husku - 127)))) !== 0) || ((((_la - 176)) & ~0x1f) == 0 && ((1 << (_la - 176)) & ((1 << (HisyeoWordParser.Kontol - 176)) | (1 << (HisyeoWordParser.Koto - 176)) | (1 << (HisyeoWordParser.Kos - 176)) | (1 << (HisyeoWordParser.Koson - 176)) | (1 << (HisyeoWordParser.Kondodu - 176)) | (1 << (HisyeoWordParser.Kontesto - 176)) | (1 << (HisyeoWordParser.Kelo - 176)))) !== 0) || ((((_la - 211)) & ~0x1f) == 0 && ((1 << (_la - 211)) & ((1 << (HisyeoWordParser.Kiso - 211)) | (1 << (HisyeoWordParser.Kududo - 211)) | (1 << (HisyeoWordParser.Gomi - 211)))) !== 0) || ((((_la - 243)) & ~0x1f) == 0 && ((1 << (_la - 243)) & ((1 << (HisyeoWordParser.Goniso - 243)) | (1 << (HisyeoWordParser.Golo - 243)) | (1 << (HisyeoWordParser.Golun - 243)) | (1 << (HisyeoWordParser.Gocidon - 243)) | (1 << (HisyeoWordParser.Guwolo - 243)))) !== 0) || ((((_la - 276)) & ~0x1f) == 0 && ((1 << (_la - 276)) & ((1 << (HisyeoWordParser.Gufio - 276)) | (1 << (HisyeoWordParser.Touyen - 276)) | (1 << (HisyeoWordParser.Toswil - 276)) | (1 << (HisyeoWordParser.Tenkin - 276)))) !== 0) || ((((_la - 311)) & ~0x1f) == 0 && ((1 << (_la - 311)) & ((1 << (HisyeoWordParser.Tuluti - 311)) | (1 << (HisyeoWordParser.Tuek - 311)) | (1 << (HisyeoWordParser.Tuu - 311)) | (1 << (HisyeoWordParser.Tulokon - 311)) | (1 << (HisyeoWordParser.Conwebo - 311)) | (1 << (HisyeoWordParser.Coufon - 311)) | (1 << (HisyeoWordParser.Cixin - 311)) | (1 << (HisyeoWordParser.Cifu - 311)))) !== 0) || ((((_la - 351)) & ~0x1f) == 0 && ((1 << (_la - 351)) & ((1 << (HisyeoWordParser.Cihun - 351)) | (1 << (HisyeoWordParser.Citse - 351)) | (1 << (HisyeoWordParser.Cinli - 351)) | (1 << (HisyeoWordParser.Cukto - 351)) | (1 << (HisyeoWordParser.Cunliu - 351)) | (1 << (HisyeoWordParser.Cuncion - 351)) | (1 << (HisyeoWordParser.Cutne - 351)) | (1 << (HisyeoWordParser.Culono - 351)) | (1 << (HisyeoWordParser.Cudo - 351)) | (1 << (HisyeoWordParser.Cufo - 351)) | (1 << (HisyeoWordParser.Cungo - 351)) | (1 << (HisyeoWordParser.Culosun - 351)))) !== 0) || ((((_la - 384)) & ~0x1f) == 0 && ((1 << (_la - 384)) & ((1 << (HisyeoWordParser.Socok - 384)) | (1 << (HisyeoWordParser.Sobole - 384)) | (1 << (HisyeoWordParser.Sobis - 384)) | (1 << (HisyeoWordParser.Somo - 384)) | (1 << (HisyeoWordParser.Solu - 384)) | (1 << (HisyeoWordParser.Seloho - 384)) | (1 << (HisyeoWordParser.Sityo - 384)))) !== 0) || ((((_la - 419)) & ~0x1f) == 0 && ((1 << (_la - 419)) & ((1 << (HisyeoWordParser.Siufo - 419)) | (1 << (HisyeoWordParser.Suoxic - 419)) | (1 << (HisyeoWordParser.Suko - 419)) | (1 << (HisyeoWordParser.Xokulu - 419)) | (1 << (HisyeoWordParser.Xobo - 419)) | (1 << (HisyeoWordParser.Xontun - 419)))) !== 0) || ((((_la - 457)) & ~0x1f) == 0 && ((1 << (_la - 457)) & ((1 << (HisyeoWordParser.Xefizec - 457)) | (1 << (HisyeoWordParser.Xiufu - 457)) | (1 << (HisyeoWordParser.Xiwon - 457)) | (1 << (HisyeoWordParser.Xusten - 457)) | (1 << (HisyeoWordParser.Doho - 457)) | (1 << (HisyeoWordParser.Doicel - 457)) | (1 << (HisyeoWordParser.Dokdogo - 457)) | (1 << (HisyeoWordParser.Dodou - 457)) | (1 << (HisyeoWordParser.Doknu - 457)))) !== 0) || ((((_la - 491)) & ~0x1f) == 0 && ((1 << (_la - 491)) & ((1 << (HisyeoWordParser.Dostoc - 491)) | (1 << (HisyeoWordParser.Deko - 491)) | (1 << (HisyeoWordParser.Di - 491)) | (1 << (HisyeoWordParser.Denemek - 491)) | (1 << (HisyeoWordParser.Diyonde - 491)) | (1 << (HisyeoWordParser.Duuhon - 491)) | (1 << (HisyeoWordParser.Dubono - 491)) | (1 << (HisyeoWordParser.Dustu - 491)) | (1 << (HisyeoWordParser.Dungo - 491)))) !== 0) || ((((_la - 527)) & ~0x1f) == 0 && ((1 << (_la - 527)) & ((1 << (HisyeoWordParser.Zohit - 527)) | (1 << (HisyeoWordParser.Zicou - 527)) | (1 << (HisyeoWordParser.Zuwobu - 527)) | (1 << (HisyeoWordParser.Zuto - 527)) | (1 << (HisyeoWordParser.Zuyi - 527)) | (1 << (HisyeoWordParser.Boifon - 527)))) !== 0) || ((((_la - 575)) & ~0x1f) == 0 && ((1 << (_la - 575)) & ((1 << (HisyeoWordParser.Bokofoc - 575)) | (1 << (HisyeoWordParser.Boklon - 575)) | (1 << (HisyeoWordParser.Bosol - 575)) | (1 << (HisyeoWordParser.Betido - 575)) | (1 << (HisyeoWordParser.Besol - 575)) | (1 << (HisyeoWordParser.Belexu - 575)) | (1 << (HisyeoWordParser.Beudo - 575)) | (1 << (HisyeoWordParser.Besnehot - 575)) | (1 << (HisyeoWordParser.Biek - 575)))) !== 0) || ((((_la - 609)) & ~0x1f) == 0 && ((1 << (_la - 609)) & ((1 << (HisyeoWordParser.Bucono - 609)) | (1 << (HisyeoWordParser.Buswen - 609)) | (1 << (HisyeoWordParser.Fohoso - 609)) | (1 << (HisyeoWordParser.Bemon - 609)))) !== 0) || ((((_la - 644)) & ~0x1f) == 0 && ((1 << (_la - 644)) & ((1 << (HisyeoWordParser.Folun - 644)) | (1 << (HisyeoWordParser.Fisun - 644)) | (1 << (HisyeoWordParser.Fiyuxit - 644)) | (1 << (HisyeoWordParser.Fizi - 644)) | (1 << (HisyeoWordParser.Fui - 644)) | (1 << (HisyeoWordParser.Fulkoi - 644)) | (1 << (HisyeoWordParser.Futsun - 644)) | (1 << (HisyeoWordParser.Mokon - 644)) | (1 << (HisyeoWordParser.Funbo - 644)))) !== 0) || ((((_la - 680)) & ~0x1f) == 0 && ((1 << (_la - 680)) & ((1 << (HisyeoWordParser.Motsi - 680)) | (1 << (HisyeoWordParser.Monodo - 680)) | (1 << (HisyeoWordParser.Motsile - 680)) | (1 << (HisyeoWordParser.Moniso - 680)))) !== 0) || ((((_la - 720)) & ~0x1f) == 0 && ((1 << (_la - 720)) & ((1 << (HisyeoWordParser.Munyufo - 720)) | (1 << (HisyeoWordParser.Muncoti - 720)) | (1 << (HisyeoWordParser.Nocido - 720)))) !== 0) || ((((_la - 763)) & ~0x1f) == 0 && ((1 << (_la - 763)) & ((1 << (HisyeoWordParser.Niwos - 763)) | (1 << (HisyeoWordParser.Niltugu - 763)) | (1 << (HisyeoWordParser.Wofok - 763)) | (1 << (HisyeoWordParser.Wedo - 763)) | (1 << (HisyeoWordParser.Weilun - 763)))) !== 0) || ((((_la - 795)) & ~0x1f) == 0 && ((1 << (_la - 795)) & ((1 << (HisyeoWordParser.Weko - 795)) | (1 << (HisyeoWordParser.Wetodu - 795)) | (1 << (HisyeoWordParser.Wekeso - 795)) | (1 << (HisyeoWordParser.Wetu - 795)) | (1 << (HisyeoWordParser.Weloi - 795)) | (1 << (HisyeoWordParser.Wuitsi - 795)) | (1 << (HisyeoWordParser.Lobotol - 795)))) !== 0) || ((((_la - 827)) & ~0x1f) == 0 && ((1 << (_la - 827)) & ((1 << (HisyeoWordParser.Lozic - 827)) | (1 << (HisyeoWordParser.Liun - 827)) | (1 << (HisyeoWordParser.Liubit - 827)) | (1 << (HisyeoWordParser.Lufono - 827)) | (1 << (HisyeoWordParser.Lunsol - 827)))) !== 0) || ((((_la - 861)) & ~0x1f) == 0 && ((1 << (_la - 861)) & ((1 << (HisyeoWordParser.Yosten - 861)) | (1 << (HisyeoWordParser.Yon - 861)) | (1 << (HisyeoWordParser.Yundou - 861)) | (1 << (HisyeoWordParser.Yunlon - 861)))) !== 0))) {
        this._errHandler.recoverInline(this);
        }
        else {
        	this._errHandler.reportMatch(this);
            this.consume();
        }
    } catch (re) {
    	if(re instanceof antlr4.error.RecognitionException) {
	        localctx.exception = re;
	        this._errHandler.reportError(this, re);
	        this._errHandler.recover(this, re);
	    } else {
	    	throw re;
	    }
    } finally {
        this.exitRule();
    }
    return localctx;
};


function RawNounsContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoWordParser.RULE_rawNouns;
    return this;
}

RawNounsContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
RawNounsContext.prototype.constructor = RawNounsContext;

RawNounsContext.prototype.Oudi = function() {
    return this.getToken(HisyeoWordParser.Oudi, 0);
};

RawNounsContext.prototype.Okoxu = function() {
    return this.getToken(HisyeoWordParser.Okoxu, 0);
};

RawNounsContext.prototype.Oksun = function() {
    return this.getToken(HisyeoWordParser.Oksun, 0);
};

RawNounsContext.prototype.Oklumun = function() {
    return this.getToken(HisyeoWordParser.Oklumun, 0);
};

RawNounsContext.prototype.Ostok = function() {
    return this.getToken(HisyeoWordParser.Ostok, 0);
};

RawNounsContext.prototype.Ocuo = function() {
    return this.getToken(HisyeoWordParser.Ocuo, 0);
};

RawNounsContext.prototype.Oboki = function() {
    return this.getToken(HisyeoWordParser.Oboki, 0);
};

RawNounsContext.prototype.Obo = function() {
    return this.getToken(HisyeoWordParser.Obo, 0);
};

RawNounsContext.prototype.Ongolo = function() {
    return this.getToken(HisyeoWordParser.Ongolo, 0);
};

RawNounsContext.prototype.Onfibi = function() {
    return this.getToken(HisyeoWordParser.Onfibi, 0);
};

RawNounsContext.prototype.Onwoni = function() {
    return this.getToken(HisyeoWordParser.Onwoni, 0);
};

RawNounsContext.prototype.Osti = function() {
    return this.getToken(HisyeoWordParser.Osti, 0);
};

RawNounsContext.prototype.Ozil = function() {
    return this.getToken(HisyeoWordParser.Ozil, 0);
};

RawNounsContext.prototype.Eloi = function() {
    return this.getToken(HisyeoWordParser.Eloi, 0);
};

RawNounsContext.prototype.Eleke = function() {
    return this.getToken(HisyeoWordParser.Eleke, 0);
};

RawNounsContext.prototype.Otsotot = function() {
    return this.getToken(HisyeoWordParser.Otsotot, 0);
};

RawNounsContext.prototype.Etso = function() {
    return this.getToken(HisyeoWordParser.Etso, 0);
};

RawNounsContext.prototype.Ebol = function() {
    return this.getToken(HisyeoWordParser.Ebol, 0);
};

RawNounsContext.prototype.Enkomon = function() {
    return this.getToken(HisyeoWordParser.Enkomon, 0);
};

RawNounsContext.prototype.Ohel = function() {
    return this.getToken(HisyeoWordParser.Ohel, 0);
};

RawNounsContext.prototype.Itihos = function() {
    return this.getToken(HisyeoWordParser.Itihos, 0);
};

RawNounsContext.prototype.Enbukun = function() {
    return this.getToken(HisyeoWordParser.Enbukun, 0);
};

RawNounsContext.prototype.Istihol = function() {
    return this.getToken(HisyeoWordParser.Istihol, 0);
};

RawNounsContext.prototype.Isibo = function() {
    return this.getToken(HisyeoWordParser.Isibo, 0);
};

RawNounsContext.prototype.Isenso = function() {
    return this.getToken(HisyeoWordParser.Isenso, 0);
};

RawNounsContext.prototype.Isbonxu = function() {
    return this.getToken(HisyeoWordParser.Isbonxu, 0);
};

RawNounsContext.prototype.Ixolo = function() {
    return this.getToken(HisyeoWordParser.Ixolo, 0);
};

RawNounsContext.prototype.Ibuwe = function() {
    return this.getToken(HisyeoWordParser.Ibuwe, 0);
};

RawNounsContext.prototype.Ibole = function() {
    return this.getToken(HisyeoWordParser.Ibole, 0);
};

RawNounsContext.prototype.Iciwu = function() {
    return this.getToken(HisyeoWordParser.Iciwu, 0);
};

RawNounsContext.prototype.Ile = function() {
    return this.getToken(HisyeoWordParser.Ile, 0);
};

RawNounsContext.prototype.Inboli = function() {
    return this.getToken(HisyeoWordParser.Inboli, 0);
};

RawNounsContext.prototype.Umo = function() {
    return this.getToken(HisyeoWordParser.Umo, 0);
};

RawNounsContext.prototype.Undofol = function() {
    return this.getToken(HisyeoWordParser.Undofol, 0);
};

RawNounsContext.prototype.Unbu = function() {
    return this.getToken(HisyeoWordParser.Unbu, 0);
};

RawNounsContext.prototype.Uyo = function() {
    return this.getToken(HisyeoWordParser.Uyo, 0);
};

RawNounsContext.prototype.Ucumi = function() {
    return this.getToken(HisyeoWordParser.Ucumi, 0);
};

RawNounsContext.prototype.Usmon = function() {
    return this.getToken(HisyeoWordParser.Usmon, 0);
};

RawNounsContext.prototype.Usen = function() {
    return this.getToken(HisyeoWordParser.Usen, 0);
};

RawNounsContext.prototype.Unfuno = function() {
    return this.getToken(HisyeoWordParser.Unfuno, 0);
};

RawNounsContext.prototype.Ulonfu = function() {
    return this.getToken(HisyeoWordParser.Ulonfu, 0);
};

RawNounsContext.prototype.Ulogun = function() {
    return this.getToken(HisyeoWordParser.Ulogun, 0);
};

RawNounsContext.prototype.Ulzo = function() {
    return this.getToken(HisyeoWordParser.Ulzo, 0);
};

RawNounsContext.prototype.Hokoli = function() {
    return this.getToken(HisyeoWordParser.Hokoli, 0);
};

RawNounsContext.prototype.Hoxobe = function() {
    return this.getToken(HisyeoWordParser.Hoxobe, 0);
};

RawNounsContext.prototype.Hosoun = function() {
    return this.getToken(HisyeoWordParser.Hosoun, 0);
};

RawNounsContext.prototype.Hondon = function() {
    return this.getToken(HisyeoWordParser.Hondon, 0);
};

RawNounsContext.prototype.Hoktun = function() {
    return this.getToken(HisyeoWordParser.Hoktun, 0);
};

RawNounsContext.prototype.Honyo = function() {
    return this.getToken(HisyeoWordParser.Honyo, 0);
};

RawNounsContext.prototype.Hofezi = function() {
    return this.getToken(HisyeoWordParser.Hofezi, 0);
};

RawNounsContext.prototype.Holuk = function() {
    return this.getToken(HisyeoWordParser.Holuk, 0);
};

RawNounsContext.prototype.Holmo = function() {
    return this.getToken(HisyeoWordParser.Holmo, 0);
};

RawNounsContext.prototype.Henelo = function() {
    return this.getToken(HisyeoWordParser.Henelo, 0);
};

RawNounsContext.prototype.Hitsu = function() {
    return this.getToken(HisyeoWordParser.Hitsu, 0);
};

RawNounsContext.prototype.Hismo = function() {
    return this.getToken(HisyeoWordParser.Hismo, 0);
};

RawNounsContext.prototype.Honcou = function() {
    return this.getToken(HisyeoWordParser.Honcou, 0);
};

RawNounsContext.prototype.Hiskunco = function() {
    return this.getToken(HisyeoWordParser.Hiskunco, 0);
};

RawNounsContext.prototype.Hunzidu = function() {
    return this.getToken(HisyeoWordParser.Hunzidu, 0);
};

RawNounsContext.prototype.Hustun = function() {
    return this.getToken(HisyeoWordParser.Hustun, 0);
};

RawNounsContext.prototype.Hunsuon = function() {
    return this.getToken(HisyeoWordParser.Hunsuon, 0);
};

RawNounsContext.prototype.Hulodek = function() {
    return this.getToken(HisyeoWordParser.Hulodek, 0);
};

RawNounsContext.prototype.Huwu = function() {
    return this.getToken(HisyeoWordParser.Huwu, 0);
};

RawNounsContext.prototype.Hulu = function() {
    return this.getToken(HisyeoWordParser.Hulu, 0);
};

RawNounsContext.prototype.Huwuncul = function() {
    return this.getToken(HisyeoWordParser.Huwuncul, 0);
};

RawNounsContext.prototype.Kolowu = function() {
    return this.getToken(HisyeoWordParser.Kolowu, 0);
};

RawNounsContext.prototype.Kokoku = function() {
    return this.getToken(HisyeoWordParser.Kokoku, 0);
};

RawNounsContext.prototype.Kotfusu = function() {
    return this.getToken(HisyeoWordParser.Kotfusu, 0);
};

RawNounsContext.prototype.Huzon = function() {
    return this.getToken(HisyeoWordParser.Huzon, 0);
};

RawNounsContext.prototype.Kosmo = function() {
    return this.getToken(HisyeoWordParser.Kosmo, 0);
};

RawNounsContext.prototype.Komu = function() {
    return this.getToken(HisyeoWordParser.Komu, 0);
};

RawNounsContext.prototype.Kolmudul = function() {
    return this.getToken(HisyeoWordParser.Kolmudul, 0);
};

RawNounsContext.prototype.Kistose = function() {
    return this.getToken(HisyeoWordParser.Kistose, 0);
};

RawNounsContext.prototype.Kiungo = function() {
    return this.getToken(HisyeoWordParser.Kiungo, 0);
};

RawNounsContext.prototype.Kisko = function() {
    return this.getToken(HisyeoWordParser.Kisko, 0);
};

RawNounsContext.prototype.Kelos = function() {
    return this.getToken(HisyeoWordParser.Kelos, 0);
};

RawNounsContext.prototype.Kino = function() {
    return this.getToken(HisyeoWordParser.Kino, 0);
};

RawNounsContext.prototype.Kinyosel = function() {
    return this.getToken(HisyeoWordParser.Kinyosel, 0);
};

RawNounsContext.prototype.Kukwon = function() {
    return this.getToken(HisyeoWordParser.Kukwon, 0);
};

RawNounsContext.prototype.Kuunme = function() {
    return this.getToken(HisyeoWordParser.Kuunme, 0);
};

RawNounsContext.prototype.Kuon = function() {
    return this.getToken(HisyeoWordParser.Kuon, 0);
};

RawNounsContext.prototype.Kuocyo = function() {
    return this.getToken(HisyeoWordParser.Kuocyo, 0);
};

RawNounsContext.prototype.Kuoxi = function() {
    return this.getToken(HisyeoWordParser.Kuoxi, 0);
};

RawNounsContext.prototype.Kukmut = function() {
    return this.getToken(HisyeoWordParser.Kukmut, 0);
};

RawNounsContext.prototype.Kusowi = function() {
    return this.getToken(HisyeoWordParser.Kusowi, 0);
};

RawNounsContext.prototype.Kudu = function() {
    return this.getToken(HisyeoWordParser.Kudu, 0);
};

RawNounsContext.prototype.Kunonti = function() {
    return this.getToken(HisyeoWordParser.Kunonti, 0);
};

RawNounsContext.prototype.Kumun = function() {
    return this.getToken(HisyeoWordParser.Kumun, 0);
};

RawNounsContext.prototype.Kunhiun = function() {
    return this.getToken(HisyeoWordParser.Kunhiun, 0);
};

RawNounsContext.prototype.Kuncien = function() {
    return this.getToken(HisyeoWordParser.Kuncien, 0);
};

RawNounsContext.prototype.Kunbi = function() {
    return this.getToken(HisyeoWordParser.Kunbi, 0);
};

RawNounsContext.prototype.Kuldu = function() {
    return this.getToken(HisyeoWordParser.Kuldu, 0);
};

RawNounsContext.prototype.Gos = function() {
    return this.getToken(HisyeoWordParser.Gos, 0);
};

RawNounsContext.prototype.Kulunun = function() {
    return this.getToken(HisyeoWordParser.Kulunun, 0);
};

RawNounsContext.prototype.Gongoxi = function() {
    return this.getToken(HisyeoWordParser.Gongoxi, 0);
};

RawNounsContext.prototype.Gonbu = function() {
    return this.getToken(HisyeoWordParser.Gonbu, 0);
};

RawNounsContext.prototype.Kungiyo = function() {
    return this.getToken(HisyeoWordParser.Kungiyo, 0);
};

RawNounsContext.prototype.Goyu = function() {
    return this.getToken(HisyeoWordParser.Goyu, 0);
};

RawNounsContext.prototype.Geko = function() {
    return this.getToken(HisyeoWordParser.Geko, 0);
};

RawNounsContext.prototype.Gito = function() {
    return this.getToken(HisyeoWordParser.Gito, 0);
};

RawNounsContext.prototype.Gisgul = function() {
    return this.getToken(HisyeoWordParser.Gisgul, 0);
};

RawNounsContext.prototype.Gubuyo = function() {
    return this.getToken(HisyeoWordParser.Gubuyo, 0);
};

RawNounsContext.prototype.Guexo = function() {
    return this.getToken(HisyeoWordParser.Guexo, 0);
};

RawNounsContext.prototype.Gundole = function() {
    return this.getToken(HisyeoWordParser.Gundole, 0);
};

RawNounsContext.prototype.Gufoxe = function() {
    return this.getToken(HisyeoWordParser.Gufoxe, 0);
};

RawNounsContext.prototype.Gudolo = function() {
    return this.getToken(HisyeoWordParser.Gudolo, 0);
};

RawNounsContext.prototype.Gueyu = function() {
    return this.getToken(HisyeoWordParser.Gueyu, 0);
};

RawNounsContext.prototype.Gumi = function() {
    return this.getToken(HisyeoWordParser.Gumi, 0);
};

RawNounsContext.prototype.Gulu = function() {
    return this.getToken(HisyeoWordParser.Gulu, 0);
};

RawNounsContext.prototype.Tohilok = function() {
    return this.getToken(HisyeoWordParser.Tohilok, 0);
};

RawNounsContext.prototype.Towe = function() {
    return this.getToken(HisyeoWordParser.Towe, 0);
};

RawNounsContext.prototype.Tonbokcut = function() {
    return this.getToken(HisyeoWordParser.Tonbokcut, 0);
};

RawNounsContext.prototype.Toliyo = function() {
    return this.getToken(HisyeoWordParser.Toliyo, 0);
};

RawNounsContext.prototype.Tolen = function() {
    return this.getToken(HisyeoWordParser.Tolen, 0);
};

RawNounsContext.prototype.Toliko = function() {
    return this.getToken(HisyeoWordParser.Toliko, 0);
};

RawNounsContext.prototype.Tolxeto = function() {
    return this.getToken(HisyeoWordParser.Tolxeto, 0);
};

RawNounsContext.prototype.Tomos = function() {
    return this.getToken(HisyeoWordParser.Tomos, 0);
};

RawNounsContext.prototype.Toxutsi = function() {
    return this.getToken(HisyeoWordParser.Toxutsi, 0);
};

RawNounsContext.prototype.Tetek = function() {
    return this.getToken(HisyeoWordParser.Tetek, 0);
};

RawNounsContext.prototype.Titon = function() {
    return this.getToken(HisyeoWordParser.Titon, 0);
};

RawNounsContext.prototype.Tixo = function() {
    return this.getToken(HisyeoWordParser.Tixo, 0);
};

RawNounsContext.prototype.Timiok = function() {
    return this.getToken(HisyeoWordParser.Timiok, 0);
};

RawNounsContext.prototype.Tubo = function() {
    return this.getToken(HisyeoWordParser.Tubo, 0);
};

RawNounsContext.prototype.Tundu = function() {
    return this.getToken(HisyeoWordParser.Tundu, 0);
};

RawNounsContext.prototype.Tulono = function() {
    return this.getToken(HisyeoWordParser.Tulono, 0);
};

RawNounsContext.prototype.Cokwoli = function() {
    return this.getToken(HisyeoWordParser.Cokwoli, 0);
};

RawNounsContext.prototype.Comen = function() {
    return this.getToken(HisyeoWordParser.Comen, 0);
};

RawNounsContext.prototype.Conoi = function() {
    return this.getToken(HisyeoWordParser.Conoi, 0);
};

RawNounsContext.prototype.Cocko = function() {
    return this.getToken(HisyeoWordParser.Cocko, 0);
};

RawNounsContext.prototype.Ceo = function() {
    return this.getToken(HisyeoWordParser.Ceo, 0);
};

RawNounsContext.prototype.Cen = function() {
    return this.getToken(HisyeoWordParser.Cen, 0);
};

RawNounsContext.prototype.Cino = function() {
    return this.getToken(HisyeoWordParser.Cino, 0);
};

RawNounsContext.prototype.Cingi = function() {
    return this.getToken(HisyeoWordParser.Cingi, 0);
};

RawNounsContext.prototype.Ciwindi = function() {
    return this.getToken(HisyeoWordParser.Ciwindi, 0);
};

RawNounsContext.prototype.Cikinil = function() {
    return this.getToken(HisyeoWordParser.Cikinil, 0);
};

RawNounsContext.prototype.Cigilsu = function() {
    return this.getToken(HisyeoWordParser.Cigilsu, 0);
};

RawNounsContext.prototype.Cibon = function() {
    return this.getToken(HisyeoWordParser.Cibon, 0);
};

RawNounsContext.prototype.Cuskido = function() {
    return this.getToken(HisyeoWordParser.Cuskido, 0);
};

RawNounsContext.prototype.Cuonwun = function() {
    return this.getToken(HisyeoWordParser.Cuonwun, 0);
};

RawNounsContext.prototype.Cui = function() {
    return this.getToken(HisyeoWordParser.Cui, 0);
};

RawNounsContext.prototype.Cundol = function() {
    return this.getToken(HisyeoWordParser.Cundol, 0);
};

RawNounsContext.prototype.Culci = function() {
    return this.getToken(HisyeoWordParser.Culci, 0);
};

RawNounsContext.prototype.Culul = function() {
    return this.getToken(HisyeoWordParser.Culul, 0);
};

RawNounsContext.prototype.Sotnin = function() {
    return this.getToken(HisyeoWordParser.Sotnin, 0);
};

RawNounsContext.prototype.Sokofu = function() {
    return this.getToken(HisyeoWordParser.Sokofu, 0);
};

RawNounsContext.prototype.Soden = function() {
    return this.getToken(HisyeoWordParser.Soden, 0);
};

RawNounsContext.prototype.Solilo = function() {
    return this.getToken(HisyeoWordParser.Solilo, 0);
};

RawNounsContext.prototype.Sohouk = function() {
    return this.getToken(HisyeoWordParser.Sohouk, 0);
};

RawNounsContext.prototype.Solwoc = function() {
    return this.getToken(HisyeoWordParser.Solwoc, 0);
};

RawNounsContext.prototype.Sotun = function() {
    return this.getToken(HisyeoWordParser.Sotun, 0);
};

RawNounsContext.prototype.Sobo = function() {
    return this.getToken(HisyeoWordParser.Sobo, 0);
};

RawNounsContext.prototype.Senwic = function() {
    return this.getToken(HisyeoWordParser.Senwic, 0);
};

RawNounsContext.prototype.Seki = function() {
    return this.getToken(HisyeoWordParser.Seki, 0);
};

RawNounsContext.prototype.Sekiton = function() {
    return this.getToken(HisyeoWordParser.Sekiton, 0);
};

RawNounsContext.prototype.Sedu = function() {
    return this.getToken(HisyeoWordParser.Sedu, 0);
};

RawNounsContext.prototype.Sel = function() {
    return this.getToken(HisyeoWordParser.Sel, 0);
};

RawNounsContext.prototype.Semoi = function() {
    return this.getToken(HisyeoWordParser.Semoi, 0);
};

RawNounsContext.prototype.Siskin = function() {
    return this.getToken(HisyeoWordParser.Siskin, 0);
};

RawNounsContext.prototype.Sinsi = function() {
    return this.getToken(HisyeoWordParser.Sinsi, 0);
};

RawNounsContext.prototype.Sieto = function() {
    return this.getToken(HisyeoWordParser.Sieto, 0);
};

RawNounsContext.prototype.Sikin = function() {
    return this.getToken(HisyeoWordParser.Sikin, 0);
};

RawNounsContext.prototype.Sikot = function() {
    return this.getToken(HisyeoWordParser.Sikot, 0);
};

RawNounsContext.prototype.Sintokmo = function() {
    return this.getToken(HisyeoWordParser.Sintokmo, 0);
};

RawNounsContext.prototype.Suhot = function() {
    return this.getToken(HisyeoWordParser.Suhot, 0);
};

RawNounsContext.prototype.Sukyunik = function() {
    return this.getToken(HisyeoWordParser.Sukyunik, 0);
};

RawNounsContext.prototype.Sufoun = function() {
    return this.getToken(HisyeoWordParser.Sufoun, 0);
};

RawNounsContext.prototype.Sundibot = function() {
    return this.getToken(HisyeoWordParser.Sundibot, 0);
};

RawNounsContext.prototype.Sutuo = function() {
    return this.getToken(HisyeoWordParser.Sutuo, 0);
};

RawNounsContext.prototype.Suson = function() {
    return this.getToken(HisyeoWordParser.Suson, 0);
};

RawNounsContext.prototype.Xohofec = function() {
    return this.getToken(HisyeoWordParser.Xohofec, 0);
};

RawNounsContext.prototype.Sunbidu = function() {
    return this.getToken(HisyeoWordParser.Sunbidu, 0);
};

RawNounsContext.prototype.Xofo = function() {
    return this.getToken(HisyeoWordParser.Xofo, 0);
};

RawNounsContext.prototype.Xolu = function() {
    return this.getToken(HisyeoWordParser.Xolu, 0);
};

RawNounsContext.prototype.Xomutlo = function() {
    return this.getToken(HisyeoWordParser.Xomutlo, 0);
};

RawNounsContext.prototype.Xifon = function() {
    return this.getToken(HisyeoWordParser.Xifon, 0);
};

RawNounsContext.prototype.Xemetsen = function() {
    return this.getToken(HisyeoWordParser.Xemetsen, 0);
};

RawNounsContext.prototype.Xingo = function() {
    return this.getToken(HisyeoWordParser.Xingo, 0);
};

RawNounsContext.prototype.Xiulo = function() {
    return this.getToken(HisyeoWordParser.Xiulo, 0);
};

RawNounsContext.prototype.Xixulko = function() {
    return this.getToken(HisyeoWordParser.Xixulko, 0);
};

RawNounsContext.prototype.Ximu = function() {
    return this.getToken(HisyeoWordParser.Ximu, 0);
};

RawNounsContext.prototype.Ximol = function() {
    return this.getToken(HisyeoWordParser.Ximol, 0);
};

RawNounsContext.prototype.Xincuon = function() {
    return this.getToken(HisyeoWordParser.Xincuon, 0);
};

RawNounsContext.prototype.Xuto = function() {
    return this.getToken(HisyeoWordParser.Xuto, 0);
};

RawNounsContext.prototype.Xuk = function() {
    return this.getToken(HisyeoWordParser.Xuk, 0);
};

RawNounsContext.prototype.Xuxok = function() {
    return this.getToken(HisyeoWordParser.Xuxok, 0);
};

RawNounsContext.prototype.Doi = function() {
    return this.getToken(HisyeoWordParser.Doi, 0);
};

RawNounsContext.prototype.Doinbi = function() {
    return this.getToken(HisyeoWordParser.Doinbi, 0);
};

RawNounsContext.prototype.Docui = function() {
    return this.getToken(HisyeoWordParser.Docui, 0);
};

RawNounsContext.prototype.Donuxin = function() {
    return this.getToken(HisyeoWordParser.Donuxin, 0);
};

RawNounsContext.prototype.Donus = function() {
    return this.getToken(HisyeoWordParser.Donus, 0);
};

RawNounsContext.prototype.Deku = function() {
    return this.getToken(HisyeoWordParser.Deku, 0);
};

RawNounsContext.prototype.Detoi = function() {
    return this.getToken(HisyeoWordParser.Detoi, 0);
};

RawNounsContext.prototype.Dibo = function() {
    return this.getToken(HisyeoWordParser.Dibo, 0);
};

RawNounsContext.prototype.Dinci = function() {
    return this.getToken(HisyeoWordParser.Dinci, 0);
};

RawNounsContext.prototype.Dinzou = function() {
    return this.getToken(HisyeoWordParser.Dinzou, 0);
};

RawNounsContext.prototype.Dumoko = function() {
    return this.getToken(HisyeoWordParser.Dumoko, 0);
};

RawNounsContext.prototype.Duuncit = function() {
    return this.getToken(HisyeoWordParser.Duuncit, 0);
};

RawNounsContext.prototype.Duwoni = function() {
    return this.getToken(HisyeoWordParser.Duwoni, 0);
};

RawNounsContext.prototype.Zoso = function() {
    return this.getToken(HisyeoWordParser.Zoso, 0);
};

RawNounsContext.prototype.Zoston = function() {
    return this.getToken(HisyeoWordParser.Zoston, 0);
};

RawNounsContext.prototype.Zomo = function() {
    return this.getToken(HisyeoWordParser.Zomo, 0);
};

RawNounsContext.prototype.Zomi = function() {
    return this.getToken(HisyeoWordParser.Zomi, 0);
};

RawNounsContext.prototype.Zonwul = function() {
    return this.getToken(HisyeoWordParser.Zonwul, 0);
};

RawNounsContext.prototype.Zowo = function() {
    return this.getToken(HisyeoWordParser.Zowo, 0);
};

RawNounsContext.prototype.Zoloni = function() {
    return this.getToken(HisyeoWordParser.Zoloni, 0);
};

RawNounsContext.prototype.Zoli = function() {
    return this.getToken(HisyeoWordParser.Zoli, 0);
};

RawNounsContext.prototype.Zohun = function() {
    return this.getToken(HisyeoWordParser.Zohun, 0);
};

RawNounsContext.prototype.Zogoc = function() {
    return this.getToken(HisyeoWordParser.Zogoc, 0);
};

RawNounsContext.prototype.Zesto = function() {
    return this.getToken(HisyeoWordParser.Zesto, 0);
};

RawNounsContext.prototype.Zizime = function() {
    return this.getToken(HisyeoWordParser.Zizime, 0);
};

RawNounsContext.prototype.Zinkon = function() {
    return this.getToken(HisyeoWordParser.Zinkon, 0);
};

RawNounsContext.prototype.Zixitu = function() {
    return this.getToken(HisyeoWordParser.Zixitu, 0);
};

RawNounsContext.prototype.Ziziyo = function() {
    return this.getToken(HisyeoWordParser.Ziziyo, 0);
};

RawNounsContext.prototype.Zuko = function() {
    return this.getToken(HisyeoWordParser.Zuko, 0);
};

RawNounsContext.prototype.Zusbot = function() {
    return this.getToken(HisyeoWordParser.Zusbot, 0);
};

RawNounsContext.prototype.Zuhu = function() {
    return this.getToken(HisyeoWordParser.Zuhu, 0);
};

RawNounsContext.prototype.Zungo = function() {
    return this.getToken(HisyeoWordParser.Zungo, 0);
};

RawNounsContext.prototype.Zuntulu = function() {
    return this.getToken(HisyeoWordParser.Zuntulu, 0);
};

RawNounsContext.prototype.Zunlo = function() {
    return this.getToken(HisyeoWordParser.Zunlo, 0);
};

RawNounsContext.prototype.Boholon = function() {
    return this.getToken(HisyeoWordParser.Boholon, 0);
};

RawNounsContext.prototype.Bogo = function() {
    return this.getToken(HisyeoWordParser.Bogo, 0);
};

RawNounsContext.prototype.Bostofis = function() {
    return this.getToken(HisyeoWordParser.Bostofis, 0);
};

RawNounsContext.prototype.Boxo = function() {
    return this.getToken(HisyeoWordParser.Boxo, 0);
};

RawNounsContext.prototype.Boboun = function() {
    return this.getToken(HisyeoWordParser.Boboun, 0);
};

RawNounsContext.prototype.Bolce = function() {
    return this.getToken(HisyeoWordParser.Bolce, 0);
};

RawNounsContext.prototype.Bokbun = function() {
    return this.getToken(HisyeoWordParser.Bokbun, 0);
};

RawNounsContext.prototype.Bolfele = function() {
    return this.getToken(HisyeoWordParser.Bolfele, 0);
};

RawNounsContext.prototype.Bonti = function() {
    return this.getToken(HisyeoWordParser.Bonti, 0);
};

RawNounsContext.prototype.Beiku = function() {
    return this.getToken(HisyeoWordParser.Beiku, 0);
};

RawNounsContext.prototype.Belete = function() {
    return this.getToken(HisyeoWordParser.Belete, 0);
};

RawNounsContext.prototype.Bitun = function() {
    return this.getToken(HisyeoWordParser.Bitun, 0);
};

RawNounsContext.prototype.Binleo = function() {
    return this.getToken(HisyeoWordParser.Binleo, 0);
};

RawNounsContext.prototype.Biomu = function() {
    return this.getToken(HisyeoWordParser.Biomu, 0);
};

RawNounsContext.prototype.Bindu = function() {
    return this.getToken(HisyeoWordParser.Bindu, 0);
};

RawNounsContext.prototype.Binton = function() {
    return this.getToken(HisyeoWordParser.Binton, 0);
};

RawNounsContext.prototype.Buswelin = function() {
    return this.getToken(HisyeoWordParser.Buswelin, 0);
};

RawNounsContext.prototype.Buyencok = function() {
    return this.getToken(HisyeoWordParser.Buyencok, 0);
};

RawNounsContext.prototype.Budogo = function() {
    return this.getToken(HisyeoWordParser.Budogo, 0);
};

RawNounsContext.prototype.Bumi = function() {
    return this.getToken(HisyeoWordParser.Bumi, 0);
};

RawNounsContext.prototype.Buntut = function() {
    return this.getToken(HisyeoWordParser.Buntut, 0);
};

RawNounsContext.prototype.Bunduki = function() {
    return this.getToken(HisyeoWordParser.Bunduki, 0);
};

RawNounsContext.prototype.Bulusi = function() {
    return this.getToken(HisyeoWordParser.Bulusi, 0);
};

RawNounsContext.prototype.Fout = function() {
    return this.getToken(HisyeoWordParser.Fout, 0);
};

RawNounsContext.prototype.Fonxin = function() {
    return this.getToken(HisyeoWordParser.Fonxin, 0);
};

RawNounsContext.prototype.Fonolon = function() {
    return this.getToken(HisyeoWordParser.Fonolon, 0);
};

RawNounsContext.prototype.Folo = function() {
    return this.getToken(HisyeoWordParser.Folo, 0);
};

RawNounsContext.prototype.Fohon = function() {
    return this.getToken(HisyeoWordParser.Fohon, 0);
};

RawNounsContext.prototype.Fodoloc = function() {
    return this.getToken(HisyeoWordParser.Fodoloc, 0);
};

RawNounsContext.prototype.Fecko = function() {
    return this.getToken(HisyeoWordParser.Fecko, 0);
};

RawNounsContext.prototype.Fenuo = function() {
    return this.getToken(HisyeoWordParser.Fenuo, 0);
};

RawNounsContext.prototype.Fikwun = function() {
    return this.getToken(HisyeoWordParser.Fikwun, 0);
};

RawNounsContext.prototype.Filo = function() {
    return this.getToken(HisyeoWordParser.Filo, 0);
};

RawNounsContext.prototype.Fun = function() {
    return this.getToken(HisyeoWordParser.Fun, 0);
};

RawNounsContext.prototype.Fuus = function() {
    return this.getToken(HisyeoWordParser.Fuus, 0);
};

RawNounsContext.prototype.Fukuxi = function() {
    return this.getToken(HisyeoWordParser.Fukuxi, 0);
};

RawNounsContext.prototype.Fuongok = function() {
    return this.getToken(HisyeoWordParser.Fuongok, 0);
};

RawNounsContext.prototype.Fuxubin = function() {
    return this.getToken(HisyeoWordParser.Fuxubin, 0);
};

RawNounsContext.prototype.Motuo = function() {
    return this.getToken(HisyeoWordParser.Motuo, 0);
};

RawNounsContext.prototype.Mocko = function() {
    return this.getToken(HisyeoWordParser.Mocko, 0);
};

RawNounsContext.prototype.Funlok = function() {
    return this.getToken(HisyeoWordParser.Funlok, 0);
};

RawNounsContext.prototype.Mozulis = function() {
    return this.getToken(HisyeoWordParser.Mozulis, 0);
};

RawNounsContext.prototype.Mozun = function() {
    return this.getToken(HisyeoWordParser.Mozun, 0);
};

RawNounsContext.prototype.Mongo = function() {
    return this.getToken(HisyeoWordParser.Mongo, 0);
};

RawNounsContext.prototype.Mokofo = function() {
    return this.getToken(HisyeoWordParser.Mokofo, 0);
};

RawNounsContext.prototype.Motowo = function() {
    return this.getToken(HisyeoWordParser.Motowo, 0);
};

RawNounsContext.prototype.Moto = function() {
    return this.getToken(HisyeoWordParser.Moto, 0);
};

RawNounsContext.prototype.Motifo = function() {
    return this.getToken(HisyeoWordParser.Motifo, 0);
};

RawNounsContext.prototype.Menyuu = function() {
    return this.getToken(HisyeoWordParser.Menyuu, 0);
};

RawNounsContext.prototype.Meloc = function() {
    return this.getToken(HisyeoWordParser.Meloc, 0);
};

RawNounsContext.prototype.Minyo = function() {
    return this.getToken(HisyeoWordParser.Minyo, 0);
};

RawNounsContext.prototype.Miebil = function() {
    return this.getToken(HisyeoWordParser.Miebil, 0);
};

RawNounsContext.prototype.Miencok = function() {
    return this.getToken(HisyeoWordParser.Miencok, 0);
};

RawNounsContext.prototype.Mikdol = function() {
    return this.getToken(HisyeoWordParser.Mikdol, 0);
};

RawNounsContext.prototype.Mitmo = function() {
    return this.getToken(HisyeoWordParser.Mitmo, 0);
};

RawNounsContext.prototype.Micin = function() {
    return this.getToken(HisyeoWordParser.Micin, 0);
};

RawNounsContext.prototype.Mutyu = function() {
    return this.getToken(HisyeoWordParser.Mutyu, 0);
};

RawNounsContext.prototype.Minyoto = function() {
    return this.getToken(HisyeoWordParser.Minyoto, 0);
};

RawNounsContext.prototype.Muni = function() {
    return this.getToken(HisyeoWordParser.Muni, 0);
};

RawNounsContext.prototype.Muesi = function() {
    return this.getToken(HisyeoWordParser.Muesi, 0);
};

RawNounsContext.prototype.Mukonun = function() {
    return this.getToken(HisyeoWordParser.Mukonun, 0);
};

RawNounsContext.prototype.Muhoyon = function() {
    return this.getToken(HisyeoWordParser.Muhoyon, 0);
};

RawNounsContext.prototype.Noo = function() {
    return this.getToken(HisyeoWordParser.Noo, 0);
};

RawNounsContext.prototype.Nouku = function() {
    return this.getToken(HisyeoWordParser.Nouku, 0);
};

RawNounsContext.prototype.Noso = function() {
    return this.getToken(HisyeoWordParser.Noso, 0);
};

RawNounsContext.prototype.Nodu = function() {
    return this.getToken(HisyeoWordParser.Nodu, 0);
};

RawNounsContext.prototype.Nozi = function() {
    return this.getToken(HisyeoWordParser.Nozi, 0);
};

RawNounsContext.prototype.Nomu = function() {
    return this.getToken(HisyeoWordParser.Nomu, 0);
};

RawNounsContext.prototype.Non = function() {
    return this.getToken(HisyeoWordParser.Non, 0);
};

RawNounsContext.prototype.Nonto = function() {
    return this.getToken(HisyeoWordParser.Nonto, 0);
};

RawNounsContext.prototype.Noilu = function() {
    return this.getToken(HisyeoWordParser.Noilu, 0);
};

RawNounsContext.prototype.Muxi = function() {
    return this.getToken(HisyeoWordParser.Muxi, 0);
};

RawNounsContext.prototype.Neigin = function() {
    return this.getToken(HisyeoWordParser.Neigin, 0);
};

RawNounsContext.prototype.Nec = function() {
    return this.getToken(HisyeoWordParser.Nec, 0);
};

RawNounsContext.prototype.Nokso = function() {
    return this.getToken(HisyeoWordParser.Nokso, 0);
};

RawNounsContext.prototype.Nicu = function() {
    return this.getToken(HisyeoWordParser.Nicu, 0);
};

RawNounsContext.prototype.Nixin = function() {
    return this.getToken(HisyeoWordParser.Nixin, 0);
};

RawNounsContext.prototype.Nilol = function() {
    return this.getToken(HisyeoWordParser.Nilol, 0);
};

RawNounsContext.prototype.Nukulo = function() {
    return this.getToken(HisyeoWordParser.Nukulo, 0);
};

RawNounsContext.prototype.Nucoto = function() {
    return this.getToken(HisyeoWordParser.Nucoto, 0);
};

RawNounsContext.prototype.Numuno = function() {
    return this.getToken(HisyeoWordParser.Numuno, 0);
};

RawNounsContext.prototype.Nuluhu = function() {
    return this.getToken(HisyeoWordParser.Nuluhu, 0);
};

RawNounsContext.prototype.Wokto = function() {
    return this.getToken(HisyeoWordParser.Wokto, 0);
};

RawNounsContext.prototype.Wobi = function() {
    return this.getToken(HisyeoWordParser.Wobi, 0);
};

RawNounsContext.prototype.Wokut = function() {
    return this.getToken(HisyeoWordParser.Wokut, 0);
};

RawNounsContext.prototype.Nuyo = function() {
    return this.getToken(HisyeoWordParser.Nuyo, 0);
};

RawNounsContext.prototype.Woloko = function() {
    return this.getToken(HisyeoWordParser.Woloko, 0);
};

RawNounsContext.prototype.Wowoe = function() {
    return this.getToken(HisyeoWordParser.Wowoe, 0);
};

RawNounsContext.prototype.Woyu = function() {
    return this.getToken(HisyeoWordParser.Woyu, 0);
};

RawNounsContext.prototype.Wolik = function() {
    return this.getToken(HisyeoWordParser.Wolik, 0);
};

RawNounsContext.prototype.Wexon = function() {
    return this.getToken(HisyeoWordParser.Wexon, 0);
};

RawNounsContext.prototype.Wikse = function() {
    return this.getToken(HisyeoWordParser.Wikse, 0);
};

RawNounsContext.prototype.Wixonu = function() {
    return this.getToken(HisyeoWordParser.Wixonu, 0);
};

RawNounsContext.prototype.Wik = function() {
    return this.getToken(HisyeoWordParser.Wik, 0);
};

RawNounsContext.prototype.Wiluwo = function() {
    return this.getToken(HisyeoWordParser.Wiluwo, 0);
};

RawNounsContext.prototype.Wuto = function() {
    return this.getToken(HisyeoWordParser.Wuto, 0);
};

RawNounsContext.prototype.Wibolo = function() {
    return this.getToken(HisyeoWordParser.Wibolo, 0);
};

RawNounsContext.prototype.Wulus = function() {
    return this.getToken(HisyeoWordParser.Wulus, 0);
};

RawNounsContext.prototype.Wutun = function() {
    return this.getToken(HisyeoWordParser.Wutun, 0);
};

RawNounsContext.prototype.Wuot = function() {
    return this.getToken(HisyeoWordParser.Wuot, 0);
};

RawNounsContext.prototype.Lozido = function() {
    return this.getToken(HisyeoWordParser.Lozido, 0);
};

RawNounsContext.prototype.Lozo = function() {
    return this.getToken(HisyeoWordParser.Lozo, 0);
};

RawNounsContext.prototype.Lono = function() {
    return this.getToken(HisyeoWordParser.Lono, 0);
};

RawNounsContext.prototype.Longi = function() {
    return this.getToken(HisyeoWordParser.Longi, 0);
};

RawNounsContext.prototype.Lolu = function() {
    return this.getToken(HisyeoWordParser.Lolu, 0);
};

RawNounsContext.prototype.Leknek = function() {
    return this.getToken(HisyeoWordParser.Leknek, 0);
};

RawNounsContext.prototype.Lonkin = function() {
    return this.getToken(HisyeoWordParser.Lonkin, 0);
};

RawNounsContext.prototype.Lexetko = function() {
    return this.getToken(HisyeoWordParser.Lexetko, 0);
};

RawNounsContext.prototype.Lismu = function() {
    return this.getToken(HisyeoWordParser.Lismu, 0);
};

RawNounsContext.prototype.Listo = function() {
    return this.getToken(HisyeoWordParser.Listo, 0);
};

RawNounsContext.prototype.Limien = function() {
    return this.getToken(HisyeoWordParser.Limien, 0);
};

RawNounsContext.prototype.Libu = function() {
    return this.getToken(HisyeoWordParser.Libu, 0);
};

RawNounsContext.prototype.Luhu = function() {
    return this.getToken(HisyeoWordParser.Luhu, 0);
};

RawNounsContext.prototype.Luok = function() {
    return this.getToken(HisyeoWordParser.Luok, 0);
};

RawNounsContext.prototype.Luicu = function() {
    return this.getToken(HisyeoWordParser.Luicu, 0);
};

RawNounsContext.prototype.Lucku = function() {
    return this.getToken(HisyeoWordParser.Lucku, 0);
};

RawNounsContext.prototype.Yokuntik = function() {
    return this.getToken(HisyeoWordParser.Yokuntik, 0);
};

RawNounsContext.prototype.Yogo = function() {
    return this.getToken(HisyeoWordParser.Yogo, 0);
};

RawNounsContext.prototype.Yoskinyo = function() {
    return this.getToken(HisyeoWordParser.Yoskinyo, 0);
};

RawNounsContext.prototype.Yoldun = function() {
    return this.getToken(HisyeoWordParser.Yoldun, 0);
};

RawNounsContext.prototype.Youxin = function() {
    return this.getToken(HisyeoWordParser.Youxin, 0);
};

RawNounsContext.prototype.Yocno = function() {
    return this.getToken(HisyeoWordParser.Yocno, 0);
};

RawNounsContext.prototype.Yone = function() {
    return this.getToken(HisyeoWordParser.Yone, 0);
};

RawNounsContext.prototype.Yinyunci = function() {
    return this.getToken(HisyeoWordParser.Yinyunci, 0);
};

RawNounsContext.prototype.Yofuk = function() {
    return this.getToken(HisyeoWordParser.Yofuk, 0);
};

RawNounsContext.prototype.Yukwoi = function() {
    return this.getToken(HisyeoWordParser.Yukwoi, 0);
};

RawNounsContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.enterRawNouns(this);
	}
};

RawNounsContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.exitRawNouns(this);
	}
};

RawNounsContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoWordParserVisitor ) {
        return visitor.visitRawNouns(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoWordParser.RawNounsContext = RawNounsContext;

HisyeoWordParser.prototype.rawNouns = function() {

    var localctx = new RawNounsContext(this, this._ctx, this.state);
    this.enterRule(localctx, 6, HisyeoWordParser.RULE_rawNouns);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 18;
        _la = this._input.LA(1);
        if(!(((((_la - 8)) & ~0x1f) == 0 && ((1 << (_la - 8)) & ((1 << (HisyeoWordParser.Oudi - 8)) | (1 << (HisyeoWordParser.Oklumun - 8)) | (1 << (HisyeoWordParser.Oksun - 8)) | (1 << (HisyeoWordParser.Ocuo - 8)) | (1 << (HisyeoWordParser.Okoxu - 8)) | (1 << (HisyeoWordParser.Ostok - 8)) | (1 << (HisyeoWordParser.Oboki - 8)) | (1 << (HisyeoWordParser.Obo - 8)) | (1 << (HisyeoWordParser.Ongolo - 8)) | (1 << (HisyeoWordParser.Ohel - 8)) | (1 << (HisyeoWordParser.Onwoni - 8)) | (1 << (HisyeoWordParser.Otsotot - 8)) | (1 << (HisyeoWordParser.Onfibi - 8)))) !== 0) || ((((_la - 42)) & ~0x1f) == 0 && ((1 << (_la - 42)) & ((1 << (HisyeoWordParser.Osti - 42)) | (1 << (HisyeoWordParser.Ozil - 42)) | (1 << (HisyeoWordParser.Eloi - 42)) | (1 << (HisyeoWordParser.Eleke - 42)) | (1 << (HisyeoWordParser.Etso - 42)) | (1 << (HisyeoWordParser.Ebol - 42)) | (1 << (HisyeoWordParser.Itihos - 42)) | (1 << (HisyeoWordParser.Enbukun - 42)) | (1 << (HisyeoWordParser.Enkomon - 42)) | (1 << (HisyeoWordParser.Iciwu - 42)) | (1 << (HisyeoWordParser.Istihol - 42)))) !== 0) || ((((_la - 75)) & ~0x1f) == 0 && ((1 << (_la - 75)) & ((1 << (HisyeoWordParser.Isenso - 75)) | (1 << (HisyeoWordParser.Isbonxu - 75)) | (1 << (HisyeoWordParser.Ixolo - 75)) | (1 << (HisyeoWordParser.Isibo - 75)) | (1 << (HisyeoWordParser.Ibuwe - 75)) | (1 << (HisyeoWordParser.Ibole - 75)) | (1 << (HisyeoWordParser.Inboli - 75)) | (1 << (HisyeoWordParser.Ile - 75)) | (1 << (HisyeoWordParser.Umo - 75)) | (1 << (HisyeoWordParser.Undofol - 75)) | (1 << (HisyeoWordParser.Uyo - 75)) | (1 << (HisyeoWordParser.Unbu - 75)) | (1 << (HisyeoWordParser.Usen - 75)) | (1 << (HisyeoWordParser.Ucumi - 75)))) !== 0) || ((((_la - 109)) & ~0x1f) == 0 && ((1 << (_la - 109)) & ((1 << (HisyeoWordParser.Usmon - 109)) | (1 << (HisyeoWordParser.Ulonfu - 109)) | (1 << (HisyeoWordParser.Ulogun - 109)) | (1 << (HisyeoWordParser.Unfuno - 109)) | (1 << (HisyeoWordParser.Ulzo - 109)) | (1 << (HisyeoWordParser.Hokoli - 109)) | (1 << (HisyeoWordParser.Hosoun - 109)) | (1 << (HisyeoWordParser.Hoxobe - 109)) | (1 << (HisyeoWordParser.Hondon - 109)) | (1 << (HisyeoWordParser.Hoktun - 109)) | (1 << (HisyeoWordParser.Hofezi - 109)) | (1 << (HisyeoWordParser.Honcou - 109)) | (1 << (HisyeoWordParser.Holuk - 109)) | (1 << (HisyeoWordParser.Holmo - 109)))) !== 0) || ((((_la - 143)) & ~0x1f) == 0 && ((1 << (_la - 143)) & ((1 << (HisyeoWordParser.Honyo - 143)) | (1 << (HisyeoWordParser.Henelo - 143)) | (1 << (HisyeoWordParser.Hitsu - 143)) | (1 << (HisyeoWordParser.Hismo - 143)) | (1 << (HisyeoWordParser.Hunzidu - 143)) | (1 << (HisyeoWordParser.Hustun - 143)) | (1 << (HisyeoWordParser.Huzon - 143)) | (1 << (HisyeoWordParser.Hunsuon - 143)) | (1 << (HisyeoWordParser.Huwuncul - 143)) | (1 << (HisyeoWordParser.Huwu - 143)) | (1 << (HisyeoWordParser.Hiskunco - 143)) | (1 << (HisyeoWordParser.Hulodek - 143)) | (1 << (HisyeoWordParser.Hulu - 143)))) !== 0) || ((((_la - 181)) & ~0x1f) == 0 && ((1 << (_la - 181)) & ((1 << (HisyeoWordParser.Kolowu - 181)) | (1 << (HisyeoWordParser.Kokoku - 181)) | (1 << (HisyeoWordParser.Kotfusu - 181)) | (1 << (HisyeoWordParser.Komu - 181)) | (1 << (HisyeoWordParser.Kolmudul - 181)) | (1 << (HisyeoWordParser.Kosmo - 181)) | (1 << (HisyeoWordParser.Kelos - 181)) | (1 << (HisyeoWordParser.Kiungo - 181)) | (1 << (HisyeoWordParser.Kistose - 181)) | (1 << (HisyeoWordParser.Kisko - 181)) | (1 << (HisyeoWordParser.Kino - 181)))) !== 0) || ((((_la - 213)) & ~0x1f) == 0 && ((1 << (_la - 213)) & ((1 << (HisyeoWordParser.Kuunme - 213)) | (1 << (HisyeoWordParser.Kinyosel - 213)) | (1 << (HisyeoWordParser.Kukwon - 213)) | (1 << (HisyeoWordParser.Kuon - 213)) | (1 << (HisyeoWordParser.Kuocyo - 213)) | (1 << (HisyeoWordParser.Kukmut - 213)) | (1 << (HisyeoWordParser.Kusowi - 213)) | (1 << (HisyeoWordParser.Kunonti - 213)) | (1 << (HisyeoWordParser.Kudu - 213)) | (1 << (HisyeoWordParser.Kumun - 213)) | (1 << (HisyeoWordParser.Kuoxi - 213)) | (1 << (HisyeoWordParser.Kunhiun - 213)) | (1 << (HisyeoWordParser.Kuncien - 213)) | (1 << (HisyeoWordParser.Kungiyo - 213)) | (1 << (HisyeoWordParser.Kunbi - 213)) | (1 << (HisyeoWordParser.Kuldu - 213)) | (1 << (HisyeoWordParser.Gos - 213)) | (1 << (HisyeoWordParser.Kulunun - 213)) | (1 << (HisyeoWordParser.Gonbu - 213)))) !== 0) || ((((_la - 246)) & ~0x1f) == 0 && ((1 << (_la - 246)) & ((1 << (HisyeoWordParser.Gongoxi - 246)) | (1 << (HisyeoWordParser.Goyu - 246)) | (1 << (HisyeoWordParser.Geko - 246)) | (1 << (HisyeoWordParser.Gito - 246)) | (1 << (HisyeoWordParser.Gubuyo - 246)) | (1 << (HisyeoWordParser.Gisgul - 246)) | (1 << (HisyeoWordParser.Gueyu - 246)) | (1 << (HisyeoWordParser.Guexo - 246)) | (1 << (HisyeoWordParser.Gundole - 246)) | (1 << (HisyeoWordParser.Gudolo - 246)) | (1 << (HisyeoWordParser.Gumi - 246)) | (1 << (HisyeoWordParser.Gufoxe - 246)) | (1 << (HisyeoWordParser.Gulu - 246)))) !== 0) || ((((_la - 282)) & ~0x1f) == 0 && ((1 << (_la - 282)) & ((1 << (HisyeoWordParser.Tohilok - 282)) | (1 << (HisyeoWordParser.Toliyo - 282)) | (1 << (HisyeoWordParser.Towe - 282)) | (1 << (HisyeoWordParser.Tonbokcut - 282)) | (1 << (HisyeoWordParser.Tolen - 282)) | (1 << (HisyeoWordParser.Toliko - 282)) | (1 << (HisyeoWordParser.Tolxeto - 282)) | (1 << (HisyeoWordParser.Tomos - 282)) | (1 << (HisyeoWordParser.Toxutsi - 282)) | (1 << (HisyeoWordParser.Tetek - 282)) | (1 << (HisyeoWordParser.Tixo - 282)) | (1 << (HisyeoWordParser.Tubo - 282)) | (1 << (HisyeoWordParser.Titon - 282)) | (1 << (HisyeoWordParser.Timiok - 282)))) !== 0) || ((((_la - 315)) & ~0x1f) == 0 && ((1 << (_la - 315)) & ((1 << (HisyeoWordParser.Tundu - 315)) | (1 << (HisyeoWordParser.Tulono - 315)) | (1 << (HisyeoWordParser.Comen - 315)) | (1 << (HisyeoWordParser.Cokwoli - 315)) | (1 << (HisyeoWordParser.Conoi - 315)) | (1 << (HisyeoWordParser.Cocko - 315)) | (1 << (HisyeoWordParser.Ceo - 315)) | (1 << (HisyeoWordParser.Cen - 315)) | (1 << (HisyeoWordParser.Cino - 315)) | (1 << (HisyeoWordParser.Cingi - 315)))) !== 0) || ((((_la - 347)) & ~0x1f) == 0 && ((1 << (_la - 347)) & ((1 << (HisyeoWordParser.Ciwindi - 347)) | (1 << (HisyeoWordParser.Cikinil - 347)) | (1 << (HisyeoWordParser.Cibon - 347)) | (1 << (HisyeoWordParser.Cigilsu - 347)) | (1 << (HisyeoWordParser.Cuskido - 347)) | (1 << (HisyeoWordParser.Cuonwun - 347)) | (1 << (HisyeoWordParser.Cui - 347)) | (1 << (HisyeoWordParser.Cundol - 347)) | (1 << (HisyeoWordParser.Sokofu - 347)))) !== 0) || ((((_la - 379)) & ~0x1f) == 0 && ((1 << (_la - 379)) & ((1 << (HisyeoWordParser.Culci - 379)) | (1 << (HisyeoWordParser.Sotnin - 379)) | (1 << (HisyeoWordParser.Culul - 379)) | (1 << (HisyeoWordParser.Soden - 379)) | (1 << (HisyeoWordParser.Solilo - 379)) | (1 << (HisyeoWordParser.Solwoc - 379)) | (1 << (HisyeoWordParser.Sotun - 379)) | (1 << (HisyeoWordParser.Sohouk - 379)) | (1 << (HisyeoWordParser.Sobo - 379)) | (1 << (HisyeoWordParser.Senwic - 379)) | (1 << (HisyeoWordParser.Seki - 379)) | (1 << (HisyeoWordParser.Sedu - 379)) | (1 << (HisyeoWordParser.Semoi - 379)) | (1 << (HisyeoWordParser.Sekiton - 379)) | (1 << (HisyeoWordParser.Siskin - 379)))) !== 0) || ((((_la - 412)) & ~0x1f) == 0 && ((1 << (_la - 412)) & ((1 << (HisyeoWordParser.Sel - 412)) | (1 << (HisyeoWordParser.Sieto - 412)) | (1 << (HisyeoWordParser.Sinsi - 412)) | (1 << (HisyeoWordParser.Sikot - 412)) | (1 << (HisyeoWordParser.Sintokmo - 412)) | (1 << (HisyeoWordParser.Sikin - 412)) | (1 << (HisyeoWordParser.Suhot - 412)) | (1 << (HisyeoWordParser.Sukyunik - 412)) | (1 << (HisyeoWordParser.Sufoun - 412)) | (1 << (HisyeoWordParser.Sundibot - 412)) | (1 << (HisyeoWordParser.Sutuo - 412)) | (1 << (HisyeoWordParser.Suson - 412)) | (1 << (HisyeoWordParser.Xohofec - 412)) | (1 << (HisyeoWordParser.Sunbidu - 412)) | (1 << (HisyeoWordParser.Xofo - 412)))) !== 0) || ((((_la - 448)) & ~0x1f) == 0 && ((1 << (_la - 448)) & ((1 << (HisyeoWordParser.Xomutlo - 448)) | (1 << (HisyeoWordParser.Xolu - 448)) | (1 << (HisyeoWordParser.Xemetsen - 448)) | (1 << (HisyeoWordParser.Xingo - 448)) | (1 << (HisyeoWordParser.Xifon - 448)) | (1 << (HisyeoWordParser.Xiulo - 448)) | (1 << (HisyeoWordParser.Xixulko - 448)) | (1 << (HisyeoWordParser.Ximol - 448)) | (1 << (HisyeoWordParser.Xincuon - 448)) | (1 << (HisyeoWordParser.Ximu - 448)) | (1 << (HisyeoWordParser.Xuto - 448)) | (1 << (HisyeoWordParser.Xuk - 448)) | (1 << (HisyeoWordParser.Doi - 448)) | (1 << (HisyeoWordParser.Xuxok - 448)) | (1 << (HisyeoWordParser.Doinbi - 448)))) !== 0) || ((((_la - 488)) & ~0x1f) == 0 && ((1 << (_la - 488)) & ((1 << (HisyeoWordParser.Donus - 488)) | (1 << (HisyeoWordParser.Docui - 488)) | (1 << (HisyeoWordParser.Donuxin - 488)) | (1 << (HisyeoWordParser.Deku - 488)) | (1 << (HisyeoWordParser.Dibo - 488)) | (1 << (HisyeoWordParser.Detoi - 488)) | (1 << (HisyeoWordParser.Dinci - 488)) | (1 << (HisyeoWordParser.Dinzou - 488)) | (1 << (HisyeoWordParser.Dumoko - 488)) | (1 << (HisyeoWordParser.Duwoni - 488)) | (1 << (HisyeoWordParser.Duuncit - 488)) | (1 << (HisyeoWordParser.Zoso - 488)))) !== 0) || ((((_la - 520)) & ~0x1f) == 0 && ((1 << (_la - 520)) & ((1 << (HisyeoWordParser.Zomo - 520)) | (1 << (HisyeoWordParser.Zoston - 520)) | (1 << (HisyeoWordParser.Zomi - 520)) | (1 << (HisyeoWordParser.Zonwul - 520)) | (1 << (HisyeoWordParser.Zowo - 520)) | (1 << (HisyeoWordParser.Zoloni - 520)) | (1 << (HisyeoWordParser.Zohun - 520)) | (1 << (HisyeoWordParser.Zoli - 520)) | (1 << (HisyeoWordParser.Zogoc - 520)) | (1 << (HisyeoWordParser.Zesto - 520)) | (1 << (HisyeoWordParser.Zizime - 520)) | (1 << (HisyeoWordParser.Zinkon - 520)) | (1 << (HisyeoWordParser.Zixitu - 520)) | (1 << (HisyeoWordParser.Ziziyo - 520)) | (1 << (HisyeoWordParser.Zuko - 520)) | (1 << (HisyeoWordParser.Zusbot - 520)))) !== 0) || ((((_la - 552)) & ~0x1f) == 0 && ((1 << (_la - 552)) & ((1 << (HisyeoWordParser.Zungo - 552)) | (1 << (HisyeoWordParser.Zuntulu - 552)) | (1 << (HisyeoWordParser.Zuhu - 552)) | (1 << (HisyeoWordParser.Zunlo - 552)) | (1 << (HisyeoWordParser.Boholon - 552)) | (1 << (HisyeoWordParser.Bogo - 552)) | (1 << (HisyeoWordParser.Bostofis - 552)) | (1 << (HisyeoWordParser.Boxo - 552)) | (1 << (HisyeoWordParser.Boboun - 552)) | (1 << (HisyeoWordParser.Bolce - 552)) | (1 << (HisyeoWordParser.Bonti - 552)) | (1 << (HisyeoWordParser.Bokbun - 552)) | (1 << (HisyeoWordParser.Bolfele - 552)))) !== 0) || ((((_la - 588)) & ~0x1f) == 0 && ((1 << (_la - 588)) & ((1 << (HisyeoWordParser.Beiku - 588)) | (1 << (HisyeoWordParser.Belete - 588)) | (1 << (HisyeoWordParser.Bindu - 588)) | (1 << (HisyeoWordParser.Binleo - 588)) | (1 << (HisyeoWordParser.Bitun - 588)) | (1 << (HisyeoWordParser.Biomu - 588)) | (1 << (HisyeoWordParser.Binton - 588)) | (1 << (HisyeoWordParser.Buswelin - 588)) | (1 << (HisyeoWordParser.Buyencok - 588)) | (1 << (HisyeoWordParser.Budogo - 588)))) !== 0) || ((((_la - 622)) & ~0x1f) == 0 && ((1 << (_la - 622)) & ((1 << (HisyeoWordParser.Bumi - 622)) | (1 << (HisyeoWordParser.Buntut - 622)) | (1 << (HisyeoWordParser.Bunduki - 622)) | (1 << (HisyeoWordParser.Fout - 622)) | (1 << (HisyeoWordParser.Bulusi - 622)) | (1 << (HisyeoWordParser.Fonolon - 622)) | (1 << (HisyeoWordParser.Fonxin - 622)) | (1 << (HisyeoWordParser.Folo - 622)) | (1 << (HisyeoWordParser.Fohon - 622)) | (1 << (HisyeoWordParser.Fodoloc - 622)) | (1 << (HisyeoWordParser.Fecko - 622)) | (1 << (HisyeoWordParser.Fikwun - 622)) | (1 << (HisyeoWordParser.Fenuo - 622)))) !== 0) || ((((_la - 657)) & ~0x1f) == 0 && ((1 << (_la - 657)) & ((1 << (HisyeoWordParser.Filo - 657)) | (1 << (HisyeoWordParser.Fun - 657)) | (1 << (HisyeoWordParser.Fuongok - 657)) | (1 << (HisyeoWordParser.Fukuxi - 657)) | (1 << (HisyeoWordParser.Fuus - 657)) | (1 << (HisyeoWordParser.Fuxubin - 657)) | (1 << (HisyeoWordParser.Funlok - 657)) | (1 << (HisyeoWordParser.Motuo - 657)) | (1 << (HisyeoWordParser.Mocko - 657)) | (1 << (HisyeoWordParser.Mozulis - 657)) | (1 << (HisyeoWordParser.Mozun - 657)) | (1 << (HisyeoWordParser.Mongo - 657)) | (1 << (HisyeoWordParser.Mokofo - 657)))) !== 0) || ((((_la - 689)) & ~0x1f) == 0 && ((1 << (_la - 689)) & ((1 << (HisyeoWordParser.Moto - 689)) | (1 << (HisyeoWordParser.Motowo - 689)) | (1 << (HisyeoWordParser.Motifo - 689)) | (1 << (HisyeoWordParser.Menyuu - 689)) | (1 << (HisyeoWordParser.Meloc - 689)) | (1 << (HisyeoWordParser.Minyoto - 689)) | (1 << (HisyeoWordParser.Minyo - 689)) | (1 << (HisyeoWordParser.Mikdol - 689)) | (1 << (HisyeoWordParser.Miebil - 689)) | (1 << (HisyeoWordParser.Mitmo - 689)) | (1 << (HisyeoWordParser.Micin - 689)) | (1 << (HisyeoWordParser.Miencok - 689)) | (1 << (HisyeoWordParser.Muni - 689)))) !== 0) || ((((_la - 721)) & ~0x1f) == 0 && ((1 << (_la - 721)) & ((1 << (HisyeoWordParser.Mutyu - 721)) | (1 << (HisyeoWordParser.Muesi - 721)) | (1 << (HisyeoWordParser.Mukonun - 721)) | (1 << (HisyeoWordParser.Muhoyon - 721)) | (1 << (HisyeoWordParser.Muxi - 721)) | (1 << (HisyeoWordParser.Noo - 721)) | (1 << (HisyeoWordParser.Nouku - 721)) | (1 << (HisyeoWordParser.Nozi - 721)) | (1 << (HisyeoWordParser.Non - 721)) | (1 << (HisyeoWordParser.Nomu - 721)) | (1 << (HisyeoWordParser.Noso - 721)) | (1 << (HisyeoWordParser.Nodu - 721)) | (1 << (HisyeoWordParser.Nonto - 721)) | (1 << (HisyeoWordParser.Neigin - 721)) | (1 << (HisyeoWordParser.Nokso - 721)) | (1 << (HisyeoWordParser.Noilu - 721)) | (1 << (HisyeoWordParser.Nec - 721)))) !== 0) || ((((_la - 760)) & ~0x1f) == 0 && ((1 << (_la - 760)) & ((1 << (HisyeoWordParser.Nicu - 760)) | (1 << (HisyeoWordParser.Nixin - 760)) | (1 << (HisyeoWordParser.Nilol - 760)) | (1 << (HisyeoWordParser.Nucoto - 760)) | (1 << (HisyeoWordParser.Nukulo - 760)) | (1 << (HisyeoWordParser.Numuno - 760)) | (1 << (HisyeoWordParser.Nuluhu - 760)) | (1 << (HisyeoWordParser.Nuyo - 760)) | (1 << (HisyeoWordParser.Wokut - 760)) | (1 << (HisyeoWordParser.Wokto - 760)) | (1 << (HisyeoWordParser.Wobi - 760)) | (1 << (HisyeoWordParser.Woyu - 760)) | (1 << (HisyeoWordParser.Woloko - 760)) | (1 << (HisyeoWordParser.Wowoe - 760)))) !== 0) || ((((_la - 794)) & ~0x1f) == 0 && ((1 << (_la - 794)) & ((1 << (HisyeoWordParser.Wolik - 794)) | (1 << (HisyeoWordParser.Wexon - 794)) | (1 << (HisyeoWordParser.Wikse - 794)) | (1 << (HisyeoWordParser.Wixonu - 794)) | (1 << (HisyeoWordParser.Wibolo - 794)) | (1 << (HisyeoWordParser.Wuto - 794)) | (1 << (HisyeoWordParser.Wutun - 794)) | (1 << (HisyeoWordParser.Wik - 794)) | (1 << (HisyeoWordParser.Wiluwo - 794)) | (1 << (HisyeoWordParser.Wulus - 794)) | (1 << (HisyeoWordParser.Wuot - 794)) | (1 << (HisyeoWordParser.Lozido - 794)) | (1 << (HisyeoWordParser.Longi - 794)) | (1 << (HisyeoWordParser.Lozo - 794)) | (1 << (HisyeoWordParser.Lono - 794)) | (1 << (HisyeoWordParser.Lolu - 794)))) !== 0) || ((((_la - 829)) & ~0x1f) == 0 && ((1 << (_la - 829)) & ((1 << (HisyeoWordParser.Lonkin - 829)) | (1 << (HisyeoWordParser.Leknek - 829)) | (1 << (HisyeoWordParser.Lexetko - 829)) | (1 << (HisyeoWordParser.Libu - 829)) | (1 << (HisyeoWordParser.Listo - 829)) | (1 << (HisyeoWordParser.Luhu - 829)) | (1 << (HisyeoWordParser.Limien - 829)) | (1 << (HisyeoWordParser.Lismu - 829)) | (1 << (HisyeoWordParser.Luicu - 829)) | (1 << (HisyeoWordParser.Luok - 829)) | (1 << (HisyeoWordParser.Lucku - 829)) | (1 << (HisyeoWordParser.Yokuntik - 829)) | (1 << (HisyeoWordParser.Yoskinyo - 829)) | (1 << (HisyeoWordParser.Yogo - 829)))) !== 0) || ((((_la - 864)) & ~0x1f) == 0 && ((1 << (_la - 864)) & ((1 << (HisyeoWordParser.Yofuk - 864)) | (1 << (HisyeoWordParser.Yoldun - 864)) | (1 << (HisyeoWordParser.Youxin - 864)) | (1 << (HisyeoWordParser.Yocno - 864)) | (1 << (HisyeoWordParser.Yone - 864)) | (1 << (HisyeoWordParser.Yinyunci - 864)) | (1 << (HisyeoWordParser.Yukwoi - 864)))) !== 0))) {
        this._errHandler.recoverInline(this);
        }
        else {
        	this._errHandler.reportMatch(this);
            this.consume();
        }
    } catch (re) {
    	if(re instanceof antlr4.error.RecognitionException) {
	        localctx.exception = re;
	        this._errHandler.reportError(this, re);
	        this._errHandler.recover(this, re);
	    } else {
	    	throw re;
	    }
    } finally {
        this.exitRule();
    }
    return localctx;
};


function RawModifiersContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoWordParser.RULE_rawModifiers;
    return this;
}

RawModifiersContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
RawModifiersContext.prototype.constructor = RawModifiersContext;

RawModifiersContext.prototype.Oksios = function() {
    return this.getToken(HisyeoWordParser.Oksios, 0);
};

RawModifiersContext.prototype.Ogoge = function() {
    return this.getToken(HisyeoWordParser.Ogoge, 0);
};

RawModifiersContext.prototype.Osyen = function() {
    return this.getToken(HisyeoWordParser.Osyen, 0);
};

RawModifiersContext.prototype.Otos = function() {
    return this.getToken(HisyeoWordParser.Otos, 0);
};

RawModifiersContext.prototype.Obunyun = function() {
    return this.getToken(HisyeoWordParser.Obunyun, 0);
};

RawModifiersContext.prototype.Ofine = function() {
    return this.getToken(HisyeoWordParser.Ofine, 0);
};

RawModifiersContext.prototype.Omulto = function() {
    return this.getToken(HisyeoWordParser.Omulto, 0);
};

RawModifiersContext.prototype.Oltu = function() {
    return this.getToken(HisyeoWordParser.Oltu, 0);
};

RawModifiersContext.prototype.Osole = function() {
    return this.getToken(HisyeoWordParser.Osole, 0);
};

RawModifiersContext.prototype.Odon = function() {
    return this.getToken(HisyeoWordParser.Odon, 0);
};

RawModifiersContext.prototype.Obok = function() {
    return this.getToken(HisyeoWordParser.Obok, 0);
};

RawModifiersContext.prototype.Elentet = function() {
    return this.getToken(HisyeoWordParser.Elentet, 0);
};

RawModifiersContext.prototype.Efun = function() {
    return this.getToken(HisyeoWordParser.Efun, 0);
};

RawModifiersContext.prototype.Eme = function() {
    return this.getToken(HisyeoWordParser.Eme, 0);
};

RawModifiersContext.prototype.Eleo = function() {
    return this.getToken(HisyeoWordParser.Eleo, 0);
};

RawModifiersContext.prototype.Isbulyol = function() {
    return this.getToken(HisyeoWordParser.Isbulyol, 0);
};

RawModifiersContext.prototype.Infultin = function() {
    return this.getToken(HisyeoWordParser.Infultin, 0);
};

RawModifiersContext.prototype.Ibudu = function() {
    return this.getToken(HisyeoWordParser.Ibudu, 0);
};

RawModifiersContext.prototype.Iwote = function() {
    return this.getToken(HisyeoWordParser.Iwote, 0);
};

RawModifiersContext.prototype.Usundul = function() {
    return this.getToken(HisyeoWordParser.Usundul, 0);
};

RawModifiersContext.prototype.Ilxizuk = function() {
    return this.getToken(HisyeoWordParser.Ilxizuk, 0);
};

RawModifiersContext.prototype.Uklo = function() {
    return this.getToken(HisyeoWordParser.Uklo, 0);
};

RawModifiersContext.prototype.Ubenus = function() {
    return this.getToken(HisyeoWordParser.Ubenus, 0);
};

RawModifiersContext.prototype.Ubolni = function() {
    return this.getToken(HisyeoWordParser.Ubolni, 0);
};

RawModifiersContext.prototype.Ufulit = function() {
    return this.getToken(HisyeoWordParser.Ufulit, 0);
};

RawModifiersContext.prototype.Unbol = function() {
    return this.getToken(HisyeoWordParser.Unbol, 0);
};

RawModifiersContext.prototype.Utok = function() {
    return this.getToken(HisyeoWordParser.Utok, 0);
};

RawModifiersContext.prototype.Usowo = function() {
    return this.getToken(HisyeoWordParser.Usowo, 0);
};

RawModifiersContext.prototype.Umomi = function() {
    return this.getToken(HisyeoWordParser.Umomi, 0);
};

RawModifiersContext.prototype.Uncoi = function() {
    return this.getToken(HisyeoWordParser.Uncoi, 0);
};

RawModifiersContext.prototype.Unidu = function() {
    return this.getToken(HisyeoWordParser.Unidu, 0);
};

RawModifiersContext.prototype.Ulkefi = function() {
    return this.getToken(HisyeoWordParser.Ulkefi, 0);
};

RawModifiersContext.prototype.Hoos = function() {
    return this.getToken(HisyeoWordParser.Hoos, 0);
};

RawModifiersContext.prototype.Ulgukin = function() {
    return this.getToken(HisyeoWordParser.Ulgukin, 0);
};

RawModifiersContext.prototype.Hokuxi = function() {
    return this.getToken(HisyeoWordParser.Hokuxi, 0);
};

RawModifiersContext.prototype.Hokiki = function() {
    return this.getToken(HisyeoWordParser.Hokiki, 0);
};

RawModifiersContext.prototype.Hosin = function() {
    return this.getToken(HisyeoWordParser.Hosin, 0);
};

RawModifiersContext.prototype.Homus = function() {
    return this.getToken(HisyeoWordParser.Homus, 0);
};

RawModifiersContext.prototype.Hondot = function() {
    return this.getToken(HisyeoWordParser.Hondot, 0);
};

RawModifiersContext.prototype.Henonde = function() {
    return this.getToken(HisyeoWordParser.Henonde, 0);
};

RawModifiersContext.prototype.Hiklihos = function() {
    return this.getToken(HisyeoWordParser.Hiklihos, 0);
};

RawModifiersContext.prototype.Helxun = function() {
    return this.getToken(HisyeoWordParser.Helxun, 0);
};

RawModifiersContext.prototype.Hitnodet = function() {
    return this.getToken(HisyeoWordParser.Hitnodet, 0);
};

RawModifiersContext.prototype.Hiyoli = function() {
    return this.getToken(HisyeoWordParser.Hiyoli, 0);
};

RawModifiersContext.prototype.Hizon = function() {
    return this.getToken(HisyeoWordParser.Hizon, 0);
};

RawModifiersContext.prototype.Huunhu = function() {
    return this.getToken(HisyeoWordParser.Huunhu, 0);
};

RawModifiersContext.prototype.Huluko = function() {
    return this.getToken(HisyeoWordParser.Huluko, 0);
};

RawModifiersContext.prototype.Hunsik = function() {
    return this.getToken(HisyeoWordParser.Hunsik, 0);
};

RawModifiersContext.prototype.Hudul = function() {
    return this.getToken(HisyeoWordParser.Hudul, 0);
};

RawModifiersContext.prototype.Kotonhon = function() {
    return this.getToken(HisyeoWordParser.Kotonhon, 0);
};

RawModifiersContext.prototype.Kocko = function() {
    return this.getToken(HisyeoWordParser.Kocko, 0);
};

RawModifiersContext.prototype.Kotilmok = function() {
    return this.getToken(HisyeoWordParser.Kotilmok, 0);
};

RawModifiersContext.prototype.Kobut = function() {
    return this.getToken(HisyeoWordParser.Kobut, 0);
};

RawModifiersContext.prototype.Konxo = function() {
    return this.getToken(HisyeoWordParser.Konxo, 0);
};

RawModifiersContext.prototype.Konwo = function() {
    return this.getToken(HisyeoWordParser.Konwo, 0);
};

RawModifiersContext.prototype.Konbokbo = function() {
    return this.getToken(HisyeoWordParser.Konbokbo, 0);
};

RawModifiersContext.prototype.Kotikol = function() {
    return this.getToken(HisyeoWordParser.Kotikol, 0);
};

RawModifiersContext.prototype.Koxente = function() {
    return this.getToken(HisyeoWordParser.Koxente, 0);
};

RawModifiersContext.prototype.Kodus = function() {
    return this.getToken(HisyeoWordParser.Kodus, 0);
};

RawModifiersContext.prototype.Konen = function() {
    return this.getToken(HisyeoWordParser.Konen, 0);
};

RawModifiersContext.prototype.Kondonse = function() {
    return this.getToken(HisyeoWordParser.Kondonse, 0);
};

RawModifiersContext.prototype.Konyec = function() {
    return this.getToken(HisyeoWordParser.Konyec, 0);
};

RawModifiersContext.prototype.Keskin = function() {
    return this.getToken(HisyeoWordParser.Keskin, 0);
};

RawModifiersContext.prototype.Kexik = function() {
    return this.getToken(HisyeoWordParser.Kexik, 0);
};

RawModifiersContext.prototype.Kiluku = function() {
    return this.getToken(HisyeoWordParser.Kiluku, 0);
};

RawModifiersContext.prototype.Konbo = function() {
    return this.getToken(HisyeoWordParser.Konbo, 0);
};

RawModifiersContext.prototype.Kioso = function() {
    return this.getToken(HisyeoWordParser.Kioso, 0);
};

RawModifiersContext.prototype.Kikolo = function() {
    return this.getToken(HisyeoWordParser.Kikolo, 0);
};

RawModifiersContext.prototype.Kinoxi = function() {
    return this.getToken(HisyeoWordParser.Kinoxi, 0);
};

RawModifiersContext.prototype.Kildo = function() {
    return this.getToken(HisyeoWordParser.Kildo, 0);
};

RawModifiersContext.prototype.Kiyo = function() {
    return this.getToken(HisyeoWordParser.Kiyo, 0);
};

RawModifiersContext.prototype.Kutin = function() {
    return this.getToken(HisyeoWordParser.Kutin, 0);
};

RawModifiersContext.prototype.Kinlik = function() {
    return this.getToken(HisyeoWordParser.Kinlik, 0);
};

RawModifiersContext.prototype.Kuonlon = function() {
    return this.getToken(HisyeoWordParser.Kuonlon, 0);
};

RawModifiersContext.prototype.Kuzou = function() {
    return this.getToken(HisyeoWordParser.Kuzou, 0);
};

RawModifiersContext.prototype.Gosil = function() {
    return this.getToken(HisyeoWordParser.Gosil, 0);
};

RawModifiersContext.prototype.Kuyo = function() {
    return this.getToken(HisyeoWordParser.Kuyo, 0);
};

RawModifiersContext.prototype.Gonzil = function() {
    return this.getToken(HisyeoWordParser.Gonzil, 0);
};

RawModifiersContext.prototype.Golbinus = function() {
    return this.getToken(HisyeoWordParser.Golbinus, 0);
};

RawModifiersContext.prototype.Golfon = function() {
    return this.getToken(HisyeoWordParser.Golfon, 0);
};

RawModifiersContext.prototype.Go = function() {
    return this.getToken(HisyeoWordParser.Go, 0);
};

RawModifiersContext.prototype.Gonyumon = function() {
    return this.getToken(HisyeoWordParser.Gonyumon, 0);
};

RawModifiersContext.prototype.Goluo = function() {
    return this.getToken(HisyeoWordParser.Goluo, 0);
};

RawModifiersContext.prototype.Gowo = function() {
    return this.getToken(HisyeoWordParser.Gowo, 0);
};

RawModifiersContext.prototype.Gemolen = function() {
    return this.getToken(HisyeoWordParser.Gemolen, 0);
};

RawModifiersContext.prototype.Gelmis = function() {
    return this.getToken(HisyeoWordParser.Gelmis, 0);
};

RawModifiersContext.prototype.Gik = function() {
    return this.getToken(HisyeoWordParser.Gik, 0);
};

RawModifiersContext.prototype.Gion = function() {
    return this.getToken(HisyeoWordParser.Gion, 0);
};

RawModifiersContext.prototype.Gufis = function() {
    return this.getToken(HisyeoWordParser.Gufis, 0);
};

RawModifiersContext.prototype.Guso = function() {
    return this.getToken(HisyeoWordParser.Guso, 0);
};

RawModifiersContext.prototype.Gunokol = function() {
    return this.getToken(HisyeoWordParser.Gunokol, 0);
};

RawModifiersContext.prototype.Gulobi = function() {
    return this.getToken(HisyeoWordParser.Gulobi, 0);
};

RawModifiersContext.prototype.Totsi = function() {
    return this.getToken(HisyeoWordParser.Totsi, 0);
};

RawModifiersContext.prototype.Tocit = function() {
    return this.getToken(HisyeoWordParser.Tocit, 0);
};

RawModifiersContext.prototype.Toncoi = function() {
    return this.getToken(HisyeoWordParser.Toncoi, 0);
};

RawModifiersContext.prototype.Tonko = function() {
    return this.getToken(HisyeoWordParser.Tonko, 0);
};

RawModifiersContext.prototype.Tolki = function() {
    return this.getToken(HisyeoWordParser.Tolki, 0);
};

RawModifiersContext.prototype.Tigoyo = function() {
    return this.getToken(HisyeoWordParser.Tigoyo, 0);
};

RawModifiersContext.prototype.Tifulci = function() {
    return this.getToken(HisyeoWordParser.Tifulci, 0);
};

RawModifiersContext.prototype.Tiku = function() {
    return this.getToken(HisyeoWordParser.Tiku, 0);
};

RawModifiersContext.prototype.Tikel = function() {
    return this.getToken(HisyeoWordParser.Tikel, 0);
};

RawModifiersContext.prototype.Tulkolyun = function() {
    return this.getToken(HisyeoWordParser.Tulkolyun, 0);
};

RawModifiersContext.prototype.Tut = function() {
    return this.getToken(HisyeoWordParser.Tut, 0);
};

RawModifiersContext.prototype.Cok = function() {
    return this.getToken(HisyeoWordParser.Cok, 0);
};

RawModifiersContext.prototype.Cosni = function() {
    return this.getToken(HisyeoWordParser.Cosni, 0);
};

RawModifiersContext.prototype.Conzodo = function() {
    return this.getToken(HisyeoWordParser.Conzodo, 0);
};

RawModifiersContext.prototype.Colot = function() {
    return this.getToken(HisyeoWordParser.Colot, 0);
};

RawModifiersContext.prototype.Counton = function() {
    return this.getToken(HisyeoWordParser.Counton, 0);
};

RawModifiersContext.prototype.Cokyen = function() {
    return this.getToken(HisyeoWordParser.Cokyen, 0);
};

RawModifiersContext.prototype.Cot = function() {
    return this.getToken(HisyeoWordParser.Cot, 0);
};

RawModifiersContext.prototype.Comel = function() {
    return this.getToken(HisyeoWordParser.Comel, 0);
};

RawModifiersContext.prototype.Conkok = function() {
    return this.getToken(HisyeoWordParser.Conkok, 0);
};

RawModifiersContext.prototype.Centik = function() {
    return this.getToken(HisyeoWordParser.Centik, 0);
};

RawModifiersContext.prototype.Cenci = function() {
    return this.getToken(HisyeoWordParser.Cenci, 0);
};

RawModifiersContext.prototype.Cenbo = function() {
    return this.getToken(HisyeoWordParser.Cenbo, 0);
};

RawModifiersContext.prototype.Cifulo = function() {
    return this.getToken(HisyeoWordParser.Cifulo, 0);
};

RawModifiersContext.prototype.Cies = function() {
    return this.getToken(HisyeoWordParser.Cies, 0);
};

RawModifiersContext.prototype.Cienxin = function() {
    return this.getToken(HisyeoWordParser.Cienxin, 0);
};

RawModifiersContext.prototype.Cinobu = function() {
    return this.getToken(HisyeoWordParser.Cinobu, 0);
};

RawModifiersContext.prototype.Cinzon = function() {
    return this.getToken(HisyeoWordParser.Cinzon, 0);
};

RawModifiersContext.prototype.Cunyu = function() {
    return this.getToken(HisyeoWordParser.Cunyu, 0);
};

RawModifiersContext.prototype.Cuti = function() {
    return this.getToken(HisyeoWordParser.Cuti, 0);
};

RawModifiersContext.prototype.Cubu = function() {
    return this.getToken(HisyeoWordParser.Cubu, 0);
};

RawModifiersContext.prototype.Cuxien = function() {
    return this.getToken(HisyeoWordParser.Cuxien, 0);
};

RawModifiersContext.prototype.Cunfu = function() {
    return this.getToken(HisyeoWordParser.Cunfu, 0);
};

RawModifiersContext.prototype.Sohou = function() {
    return this.getToken(HisyeoWordParser.Sohou, 0);
};

RawModifiersContext.prototype.Sokol = function() {
    return this.getToken(HisyeoWordParser.Sokol, 0);
};

RawModifiersContext.prototype.Sodolun = function() {
    return this.getToken(HisyeoWordParser.Sodolun, 0);
};

RawModifiersContext.prototype.Sodilu = function() {
    return this.getToken(HisyeoWordParser.Sodilu, 0);
};

RawModifiersContext.prototype.Sobuni = function() {
    return this.getToken(HisyeoWordParser.Sobuni, 0);
};

RawModifiersContext.prototype.Sofin = function() {
    return this.getToken(HisyeoWordParser.Sofin, 0);
};

RawModifiersContext.prototype.Sonkon = function() {
    return this.getToken(HisyeoWordParser.Sonkon, 0);
};

RawModifiersContext.prototype.Sonti = function() {
    return this.getToken(HisyeoWordParser.Sonti, 0);
};

RawModifiersContext.prototype.Sonsus = function() {
    return this.getToken(HisyeoWordParser.Sonsus, 0);
};

RawModifiersContext.prototype.Soltustik = function() {
    return this.getToken(HisyeoWordParser.Soltustik, 0);
};

RawModifiersContext.prototype.Sondonos = function() {
    return this.getToken(HisyeoWordParser.Sondonos, 0);
};

RawModifiersContext.prototype.Selbo = function() {
    return this.getToken(HisyeoWordParser.Selbo, 0);
};

RawModifiersContext.prototype.Siokbi = function() {
    return this.getToken(HisyeoWordParser.Siokbi, 0);
};

RawModifiersContext.prototype.Senzo = function() {
    return this.getToken(HisyeoWordParser.Senzo, 0);
};

RawModifiersContext.prototype.Sinexis = function() {
    return this.getToken(HisyeoWordParser.Sinexis, 0);
};

RawModifiersContext.prototype.Sumon = function() {
    return this.getToken(HisyeoWordParser.Sumon, 0);
};

RawModifiersContext.prototype.Sunbulno = function() {
    return this.getToken(HisyeoWordParser.Sunbulno, 0);
};

RawModifiersContext.prototype.Sunyotni = function() {
    return this.getToken(HisyeoWordParser.Sunyotni, 0);
};

RawModifiersContext.prototype.Suit = function() {
    return this.getToken(HisyeoWordParser.Suit, 0);
};

RawModifiersContext.prototype.Xoinbo = function() {
    return this.getToken(HisyeoWordParser.Xoinbo, 0);
};

RawModifiersContext.prototype.Subol = function() {
    return this.getToken(HisyeoWordParser.Subol, 0);
};

RawModifiersContext.prototype.Xobek = function() {
    return this.getToken(HisyeoWordParser.Xobek, 0);
};

RawModifiersContext.prototype.Xonluk = function() {
    return this.getToken(HisyeoWordParser.Xonluk, 0);
};

RawModifiersContext.prototype.Xowose = function() {
    return this.getToken(HisyeoWordParser.Xowose, 0);
};

RawModifiersContext.prototype.Xolxili = function() {
    return this.getToken(HisyeoWordParser.Xolxili, 0);
};

RawModifiersContext.prototype.Xoboi = function() {
    return this.getToken(HisyeoWordParser.Xoboi, 0);
};

RawModifiersContext.prototype.Xon = function() {
    return this.getToken(HisyeoWordParser.Xon, 0);
};

RawModifiersContext.prototype.Xecinoc = function() {
    return this.getToken(HisyeoWordParser.Xecinoc, 0);
};

RawModifiersContext.prototype.Xentil = function() {
    return this.getToken(HisyeoWordParser.Xentil, 0);
};

RawModifiersContext.prototype.Xisu = function() {
    return this.getToken(HisyeoWordParser.Xisu, 0);
};

RawModifiersContext.prototype.Xiko = function() {
    return this.getToken(HisyeoWordParser.Xiko, 0);
};

RawModifiersContext.prototype.Xidetli = function() {
    return this.getToken(HisyeoWordParser.Xidetli, 0);
};

RawModifiersContext.prototype.Xulmindo = function() {
    return this.getToken(HisyeoWordParser.Xulmindo, 0);
};

RawModifiersContext.prototype.Xiyocu = function() {
    return this.getToken(HisyeoWordParser.Xiyocu, 0);
};

RawModifiersContext.prototype.Dohil = function() {
    return this.getToken(HisyeoWordParser.Dohil, 0);
};

RawModifiersContext.prototype.Dode = function() {
    return this.getToken(HisyeoWordParser.Dode, 0);
};

RawModifiersContext.prototype.Dondun = function() {
    return this.getToken(HisyeoWordParser.Dondun, 0);
};

RawModifiersContext.prototype.Dokcon = function() {
    return this.getToken(HisyeoWordParser.Dokcon, 0);
};

RawModifiersContext.prototype.Didozu = function() {
    return this.getToken(HisyeoWordParser.Didozu, 0);
};

RawModifiersContext.prototype.Dile = function() {
    return this.getToken(HisyeoWordParser.Dile, 0);
};

RawModifiersContext.prototype.Dukwelit = function() {
    return this.getToken(HisyeoWordParser.Dukwelit, 0);
};

RawModifiersContext.prototype.Dusul = function() {
    return this.getToken(HisyeoWordParser.Dusul, 0);
};

RawModifiersContext.prototype.Dundon = function() {
    return this.getToken(HisyeoWordParser.Dundon, 0);
};

RawModifiersContext.prototype.Zomuni = function() {
    return this.getToken(HisyeoWordParser.Zomuni, 0);
};

RawModifiersContext.prototype.Zonubi = function() {
    return this.getToken(HisyeoWordParser.Zonubi, 0);
};

RawModifiersContext.prototype.Zoi = function() {
    return this.getToken(HisyeoWordParser.Zoi, 0);
};

RawModifiersContext.prototype.Zelen = function() {
    return this.getToken(HisyeoWordParser.Zelen, 0);
};

RawModifiersContext.prototype.Zensi = function() {
    return this.getToken(HisyeoWordParser.Zensi, 0);
};

RawModifiersContext.prototype.Zigil = function() {
    return this.getToken(HisyeoWordParser.Zigil, 0);
};

RawModifiersContext.prototype.Ziwit = function() {
    return this.getToken(HisyeoWordParser.Ziwit, 0);
};

RawModifiersContext.prototype.Zingu = function() {
    return this.getToken(HisyeoWordParser.Zingu, 0);
};

RawModifiersContext.prototype.Zilyois = function() {
    return this.getToken(HisyeoWordParser.Zilyois, 0);
};

RawModifiersContext.prototype.Botyoto = function() {
    return this.getToken(HisyeoWordParser.Botyoto, 0);
};

RawModifiersContext.prototype.Botuk = function() {
    return this.getToken(HisyeoWordParser.Botuk, 0);
};

RawModifiersContext.prototype.Bodi = function() {
    return this.getToken(HisyeoWordParser.Bodi, 0);
};

RawModifiersContext.prototype.Bono = function() {
    return this.getToken(HisyeoWordParser.Bono, 0);
};

RawModifiersContext.prototype.Bomoge = function() {
    return this.getToken(HisyeoWordParser.Bomoge, 0);
};

RawModifiersContext.prototype.Bongosi = function() {
    return this.getToken(HisyeoWordParser.Bongosi, 0);
};

RawModifiersContext.prototype.Bonoxo = function() {
    return this.getToken(HisyeoWordParser.Bonoxo, 0);
};

RawModifiersContext.prototype.Bolute = function() {
    return this.getToken(HisyeoWordParser.Bolute, 0);
};

RawModifiersContext.prototype.Bolimot = function() {
    return this.getToken(HisyeoWordParser.Bolimot, 0);
};

RawModifiersContext.prototype.Boyok = function() {
    return this.getToken(HisyeoWordParser.Boyok, 0);
};

RawModifiersContext.prototype.Belisis = function() {
    return this.getToken(HisyeoWordParser.Belisis, 0);
};

RawModifiersContext.prototype.Besu = function() {
    return this.getToken(HisyeoWordParser.Besu, 0);
};

RawModifiersContext.prototype.Bilit = function() {
    return this.getToken(HisyeoWordParser.Bilit, 0);
};

RawModifiersContext.prototype.Bikonte = function() {
    return this.getToken(HisyeoWordParser.Bikonte, 0);
};

RawModifiersContext.prototype.Bicuon = function() {
    return this.getToken(HisyeoWordParser.Bicuon, 0);
};

RawModifiersContext.prototype.Bibok = function() {
    return this.getToken(HisyeoWordParser.Bibok, 0);
};

RawModifiersContext.prototype.Bisu = function() {
    return this.getToken(HisyeoWordParser.Bisu, 0);
};

RawModifiersContext.prototype.Binhun = function() {
    return this.getToken(HisyeoWordParser.Binhun, 0);
};

RawModifiersContext.prototype.Bilus = function() {
    return this.getToken(HisyeoWordParser.Bilus, 0);
};

RawModifiersContext.prototype.But = function() {
    return this.getToken(HisyeoWordParser.But, 0);
};

RawModifiersContext.prototype.Buku = function() {
    return this.getToken(HisyeoWordParser.Buku, 0);
};

RawModifiersContext.prototype.Bunxin = function() {
    return this.getToken(HisyeoWordParser.Bunxin, 0);
};

RawModifiersContext.prototype.Bundu = function() {
    return this.getToken(HisyeoWordParser.Bundu, 0);
};

RawModifiersContext.prototype.Bugot = function() {
    return this.getToken(HisyeoWordParser.Bugot, 0);
};

RawModifiersContext.prototype.Busin = function() {
    return this.getToken(HisyeoWordParser.Busin, 0);
};

RawModifiersContext.prototype.Buihi = function() {
    return this.getToken(HisyeoWordParser.Buihi, 0);
};

RawModifiersContext.prototype.Budiko = function() {
    return this.getToken(HisyeoWordParser.Budiko, 0);
};

RawModifiersContext.prototype.Bulo = function() {
    return this.getToken(HisyeoWordParser.Bulo, 0);
};

RawModifiersContext.prototype.Buslu = function() {
    return this.getToken(HisyeoWordParser.Buslu, 0);
};

RawModifiersContext.prototype.Fonfuk = function() {
    return this.getToken(HisyeoWordParser.Fonfuk, 0);
};

RawModifiersContext.prototype.Fonmot = function() {
    return this.getToken(HisyeoWordParser.Fonmot, 0);
};

RawModifiersContext.prototype.Fogicin = function() {
    return this.getToken(HisyeoWordParser.Fogicin, 0);
};

RawModifiersContext.prototype.Felkono = function() {
    return this.getToken(HisyeoWordParser.Felkono, 0);
};

RawModifiersContext.prototype.Folni = function() {
    return this.getToken(HisyeoWordParser.Folni, 0);
};

RawModifiersContext.prototype.Felcin = function() {
    return this.getToken(HisyeoWordParser.Felcin, 0);
};

RawModifiersContext.prototype.Fildonbun = function() {
    return this.getToken(HisyeoWordParser.Fildonbun, 0);
};

RawModifiersContext.prototype.Fiectu = function() {
    return this.getToken(HisyeoWordParser.Fiectu, 0);
};

RawModifiersContext.prototype.Fiki = function() {
    return this.getToken(HisyeoWordParser.Fiki, 0);
};

RawModifiersContext.prototype.Ficwo = function() {
    return this.getToken(HisyeoWordParser.Ficwo, 0);
};

RawModifiersContext.prototype.Fimosyos = function() {
    return this.getToken(HisyeoWordParser.Fimosyos, 0);
};

RawModifiersContext.prototype.Fitikos = function() {
    return this.getToken(HisyeoWordParser.Fitikos, 0);
};

RawModifiersContext.prototype.Funsut = function() {
    return this.getToken(HisyeoWordParser.Funsut, 0);
};

RawModifiersContext.prototype.Funlit = function() {
    return this.getToken(HisyeoWordParser.Funlit, 0);
};

RawModifiersContext.prototype.Funbetsi = function() {
    return this.getToken(HisyeoWordParser.Funbetsi, 0);
};

RawModifiersContext.prototype.Moskul = function() {
    return this.getToken(HisyeoWordParser.Moskul, 0);
};

RawModifiersContext.prototype.Moziko = function() {
    return this.getToken(HisyeoWordParser.Moziko, 0);
};

RawModifiersContext.prototype.Moxo = function() {
    return this.getToken(HisyeoWordParser.Moxo, 0);
};

RawModifiersContext.prototype.Momoki = function() {
    return this.getToken(HisyeoWordParser.Momoki, 0);
};

RawModifiersContext.prototype.Montuksol = function() {
    return this.getToken(HisyeoWordParser.Montuksol, 0);
};

RawModifiersContext.prototype.Mokwon = function() {
    return this.getToken(HisyeoWordParser.Mokwon, 0);
};

RawModifiersContext.prototype.Mocibo = function() {
    return this.getToken(HisyeoWordParser.Mocibo, 0);
};

RawModifiersContext.prototype.Mefus = function() {
    return this.getToken(HisyeoWordParser.Mefus, 0);
};

RawModifiersContext.prototype.Mofi = function() {
    return this.getToken(HisyeoWordParser.Mofi, 0);
};

RawModifiersContext.prototype.Metlios = function() {
    return this.getToken(HisyeoWordParser.Metlios, 0);
};

RawModifiersContext.prototype.Monbili = function() {
    return this.getToken(HisyeoWordParser.Monbili, 0);
};

RawModifiersContext.prototype.Meduson = function() {
    return this.getToken(HisyeoWordParser.Meduson, 0);
};

RawModifiersContext.prototype.Miou = function() {
    return this.getToken(HisyeoWordParser.Miou, 0);
};

RawModifiersContext.prototype.Mihuon = function() {
    return this.getToken(HisyeoWordParser.Mihuon, 0);
};

RawModifiersContext.prototype.Miteten = function() {
    return this.getToken(HisyeoWordParser.Miteten, 0);
};

RawModifiersContext.prototype.Mistu = function() {
    return this.getToken(HisyeoWordParser.Mistu, 0);
};

RawModifiersContext.prototype.Mile = function() {
    return this.getToken(HisyeoWordParser.Mile, 0);
};

RawModifiersContext.prototype.Muilo = function() {
    return this.getToken(HisyeoWordParser.Muilo, 0);
};

RawModifiersContext.prototype.Mixofo = function() {
    return this.getToken(HisyeoWordParser.Mixofo, 0);
};

RawModifiersContext.prototype.Muun = function() {
    return this.getToken(HisyeoWordParser.Muun, 0);
};

RawModifiersContext.prototype.Mukno = function() {
    return this.getToken(HisyeoWordParser.Mukno, 0);
};

RawModifiersContext.prototype.Mustokin = function() {
    return this.getToken(HisyeoWordParser.Mustokin, 0);
};

RawModifiersContext.prototype.Muncu = function() {
    return this.getToken(HisyeoWordParser.Muncu, 0);
};

RawModifiersContext.prototype.Mulu = function() {
    return this.getToken(HisyeoWordParser.Mulu, 0);
};

RawModifiersContext.prototype.Nokdo = function() {
    return this.getToken(HisyeoWordParser.Nokdo, 0);
};

RawModifiersContext.prototype.Mufeu = function() {
    return this.getToken(HisyeoWordParser.Mufeu, 0);
};

RawModifiersContext.prototype.No = function() {
    return this.getToken(HisyeoWordParser.No, 0);
};

RawModifiersContext.prototype.Nexe = function() {
    return this.getToken(HisyeoWordParser.Nexe, 0);
};

RawModifiersContext.prototype.Nebu = function() {
    return this.getToken(HisyeoWordParser.Nebu, 0);
};

RawModifiersContext.prototype.Nendol = function() {
    return this.getToken(HisyeoWordParser.Nendol, 0);
};

RawModifiersContext.prototype.Neos = function() {
    return this.getToken(HisyeoWordParser.Neos, 0);
};

RawModifiersContext.prototype.Nexodi = function() {
    return this.getToken(HisyeoWordParser.Nexodi, 0);
};

RawModifiersContext.prototype.Nelo = function() {
    return this.getToken(HisyeoWordParser.Nelo, 0);
};

RawModifiersContext.prototype.Nikful = function() {
    return this.getToken(HisyeoWordParser.Nikful, 0);
};

RawModifiersContext.prototype.Niok = function() {
    return this.getToken(HisyeoWordParser.Niok, 0);
};

RawModifiersContext.prototype.Niecni = function() {
    return this.getToken(HisyeoWordParser.Niecni, 0);
};

RawModifiersContext.prototype.Nungo = function() {
    return this.getToken(HisyeoWordParser.Nungo, 0);
};

RawModifiersContext.prototype.Nulto = function() {
    return this.getToken(HisyeoWordParser.Nulto, 0);
};

RawModifiersContext.prototype.Nubuso = function() {
    return this.getToken(HisyeoWordParser.Nubuso, 0);
};

RawModifiersContext.prototype.Nulun = function() {
    return this.getToken(HisyeoWordParser.Nulun, 0);
};

RawModifiersContext.prototype.Wohi = function() {
    return this.getToken(HisyeoWordParser.Wohi, 0);
};

RawModifiersContext.prototype.Wodino = function() {
    return this.getToken(HisyeoWordParser.Wodino, 0);
};

RawModifiersContext.prototype.Wonkuk = function() {
    return this.getToken(HisyeoWordParser.Wonkuk, 0);
};

RawModifiersContext.prototype.Welto = function() {
    return this.getToken(HisyeoWordParser.Welto, 0);
};

RawModifiersContext.prototype.Winit = function() {
    return this.getToken(HisyeoWordParser.Winit, 0);
};

RawModifiersContext.prototype.Wixes = function() {
    return this.getToken(HisyeoWordParser.Wixes, 0);
};

RawModifiersContext.prototype.Wuktomu = function() {
    return this.getToken(HisyeoWordParser.Wuktomu, 0);
};

RawModifiersContext.prototype.Wili = function() {
    return this.getToken(HisyeoWordParser.Wili, 0);
};

RawModifiersContext.prototype.Lohot = function() {
    return this.getToken(HisyeoWordParser.Lohot, 0);
};

RawModifiersContext.prototype.Losol = function() {
    return this.getToken(HisyeoWordParser.Losol, 0);
};

RawModifiersContext.prototype.Londuluk = function() {
    return this.getToken(HisyeoWordParser.Londuluk, 0);
};

RawModifiersContext.prototype.Loc = function() {
    return this.getToken(HisyeoWordParser.Loc, 0);
};

RawModifiersContext.prototype.Legefu = function() {
    return this.getToken(HisyeoWordParser.Legefu, 0);
};

RawModifiersContext.prototype.Lefotol = function() {
    return this.getToken(HisyeoWordParser.Lefotol, 0);
};

RawModifiersContext.prototype.Lionxin = function() {
    return this.getToken(HisyeoWordParser.Lionxin, 0);
};

RawModifiersContext.prototype.Liule = function() {
    return this.getToken(HisyeoWordParser.Liule, 0);
};

RawModifiersContext.prototype.Litiwe = function() {
    return this.getToken(HisyeoWordParser.Litiwe, 0);
};

RawModifiersContext.prototype.Lis = function() {
    return this.getToken(HisyeoWordParser.Lis, 0);
};

RawModifiersContext.prototype.Lito = function() {
    return this.getToken(HisyeoWordParser.Lito, 0);
};

RawModifiersContext.prototype.Luko = function() {
    return this.getToken(HisyeoWordParser.Luko, 0);
};

RawModifiersContext.prototype.Lucik = function() {
    return this.getToken(HisyeoWordParser.Lucik, 0);
};

RawModifiersContext.prototype.Lunti = function() {
    return this.getToken(HisyeoWordParser.Lunti, 0);
};

RawModifiersContext.prototype.Youmok = function() {
    return this.getToken(HisyeoWordParser.Youmok, 0);
};

RawModifiersContext.prototype.Yobe = function() {
    return this.getToken(HisyeoWordParser.Yobe, 0);
};

RawModifiersContext.prototype.Yonlus = function() {
    return this.getToken(HisyeoWordParser.Yonlus, 0);
};

RawModifiersContext.prototype.Youli = function() {
    return this.getToken(HisyeoWordParser.Youli, 0);
};

RawModifiersContext.prototype.Yumon = function() {
    return this.getToken(HisyeoWordParser.Yumon, 0);
};

RawModifiersContext.prototype.Yinsuk = function() {
    return this.getToken(HisyeoWordParser.Yinsuk, 0);
};

RawModifiersContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.enterRawModifiers(this);
	}
};

RawModifiersContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.exitRawModifiers(this);
	}
};

RawModifiersContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoWordParserVisitor ) {
        return visitor.visitRawModifiers(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoWordParser.RawModifiersContext = RawModifiersContext;

HisyeoWordParser.prototype.rawModifiers = function() {

    var localctx = new RawModifiersContext(this, this._ctx, this.state);
    this.enterRule(localctx, 8, HisyeoWordParser.RULE_rawModifiers);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 20;
        _la = this._input.LA(1);
        if(!(((((_la - 10)) & ~0x1f) == 0 && ((1 << (_la - 10)) & ((1 << (HisyeoWordParser.Oksios - 10)) | (1 << (HisyeoWordParser.Ogoge - 10)) | (1 << (HisyeoWordParser.Otos - 10)) | (1 << (HisyeoWordParser.Osyen - 10)) | (1 << (HisyeoWordParser.Obunyun - 10)) | (1 << (HisyeoWordParser.Ofine - 10)) | (1 << (HisyeoWordParser.Omulto - 10)) | (1 << (HisyeoWordParser.Osole - 10)) | (1 << (HisyeoWordParser.Oltu - 10)))) !== 0) || ((((_la - 46)) & ~0x1f) == 0 && ((1 << (_la - 46)) & ((1 << (HisyeoWordParser.Odon - 46)) | (1 << (HisyeoWordParser.Obok - 46)) | (1 << (HisyeoWordParser.Elentet - 46)) | (1 << (HisyeoWordParser.Eme - 46)) | (1 << (HisyeoWordParser.Efun - 46)) | (1 << (HisyeoWordParser.Eleo - 46)) | (1 << (HisyeoWordParser.Isbulyol - 46)) | (1 << (HisyeoWordParser.Iwote - 46)) | (1 << (HisyeoWordParser.Infultin - 46)))) !== 0) || ((((_la - 81)) & ~0x1f) == 0 && ((1 << (_la - 81)) & ((1 << (HisyeoWordParser.Ibudu - 81)) | (1 << (HisyeoWordParser.Uklo - 81)) | (1 << (HisyeoWordParser.Usundul - 81)) | (1 << (HisyeoWordParser.Ubolni - 81)) | (1 << (HisyeoWordParser.Ilxizuk - 81)) | (1 << (HisyeoWordParser.Ubenus - 81)) | (1 << (HisyeoWordParser.Ufulit - 81)) | (1 << (HisyeoWordParser.Unbol - 81)) | (1 << (HisyeoWordParser.Usowo - 81)) | (1 << (HisyeoWordParser.Utok - 81)) | (1 << (HisyeoWordParser.Umomi - 81)) | (1 << (HisyeoWordParser.Unidu - 81)))) !== 0) || ((((_la - 114)) & ~0x1f) == 0 && ((1 << (_la - 114)) & ((1 << (HisyeoWordParser.Uncoi - 114)) | (1 << (HisyeoWordParser.Ulkefi - 114)) | (1 << (HisyeoWordParser.Ulgukin - 114)) | (1 << (HisyeoWordParser.Hokiki - 114)) | (1 << (HisyeoWordParser.Hokuxi - 114)) | (1 << (HisyeoWordParser.Homus - 114)) | (1 << (HisyeoWordParser.Hoos - 114)) | (1 << (HisyeoWordParser.Hosin - 114)) | (1 << (HisyeoWordParser.Hondot - 114)) | (1 << (HisyeoWordParser.Henonde - 114)) | (1 << (HisyeoWordParser.Helxun - 114)))) !== 0) || ((((_la - 148)) & ~0x1f) == 0 && ((1 << (_la - 148)) & ((1 << (HisyeoWordParser.Hitnodet - 148)) | (1 << (HisyeoWordParser.Hizon - 148)) | (1 << (HisyeoWordParser.Huluko - 148)) | (1 << (HisyeoWordParser.Huunhu - 148)) | (1 << (HisyeoWordParser.Hudul - 148)) | (1 << (HisyeoWordParser.Hunsik - 148)) | (1 << (HisyeoWordParser.Hiyoli - 148)) | (1 << (HisyeoWordParser.Hiklihos - 148)) | (1 << (HisyeoWordParser.Kocko - 148)) | (1 << (HisyeoWordParser.Kotilmok - 148)) | (1 << (HisyeoWordParser.Kobut - 148)) | (1 << (HisyeoWordParser.Kotonhon - 148)) | (1 << (HisyeoWordParser.Konxo - 148)) | (1 << (HisyeoWordParser.Konbokbo - 148)) | (1 << (HisyeoWordParser.Konwo - 148)))) !== 0) || ((((_la - 186)) & ~0x1f) == 0 && ((1 << (_la - 186)) & ((1 << (HisyeoWordParser.Koxente - 186)) | (1 << (HisyeoWordParser.Kotikol - 186)) | (1 << (HisyeoWordParser.Konen - 186)) | (1 << (HisyeoWordParser.Kodus - 186)) | (1 << (HisyeoWordParser.Kondonse - 186)) | (1 << (HisyeoWordParser.Konyec - 186)) | (1 << (HisyeoWordParser.Konbo - 186)) | (1 << (HisyeoWordParser.Keskin - 186)) | (1 << (HisyeoWordParser.Kexik - 186)) | (1 << (HisyeoWordParser.Kikolo - 186)) | (1 << (HisyeoWordParser.Kioso - 186)) | (1 << (HisyeoWordParser.Kiluku - 186)) | (1 << (HisyeoWordParser.Kinoxi - 186)) | (1 << (HisyeoWordParser.Kinlik - 186)) | (1 << (HisyeoWordParser.Kildo - 186)) | (1 << (HisyeoWordParser.Kiyo - 186)))) !== 0) || ((((_la - 219)) & ~0x1f) == 0 && ((1 << (_la - 219)) & ((1 << (HisyeoWordParser.Kutin - 219)) | (1 << (HisyeoWordParser.Kuonlon - 219)) | (1 << (HisyeoWordParser.Kuzou - 219)) | (1 << (HisyeoWordParser.Gosil - 219)) | (1 << (HisyeoWordParser.Kuyo - 219)) | (1 << (HisyeoWordParser.Gonzil - 219)) | (1 << (HisyeoWordParser.Golfon - 219)) | (1 << (HisyeoWordParser.Golbinus - 219)))) !== 0) || ((((_la - 251)) & ~0x1f) == 0 && ((1 << (_la - 251)) & ((1 << (HisyeoWordParser.Go - 251)) | (1 << (HisyeoWordParser.Gonyumon - 251)) | (1 << (HisyeoWordParser.Gowo - 251)) | (1 << (HisyeoWordParser.Gemolen - 251)) | (1 << (HisyeoWordParser.Goluo - 251)) | (1 << (HisyeoWordParser.Gelmis - 251)) | (1 << (HisyeoWordParser.Gion - 251)) | (1 << (HisyeoWordParser.Gik - 251)) | (1 << (HisyeoWordParser.Gufis - 251)) | (1 << (HisyeoWordParser.Guso - 251)) | (1 << (HisyeoWordParser.Gunokol - 251)) | (1 << (HisyeoWordParser.Gulobi - 251)) | (1 << (HisyeoWordParser.Totsi - 251)))) !== 0) || ((((_la - 291)) & ~0x1f) == 0 && ((1 << (_la - 291)) & ((1 << (HisyeoWordParser.Tocit - 291)) | (1 << (HisyeoWordParser.Toncoi - 291)) | (1 << (HisyeoWordParser.Tolki - 291)) | (1 << (HisyeoWordParser.Tigoyo - 291)) | (1 << (HisyeoWordParser.Tifulci - 291)) | (1 << (HisyeoWordParser.Tonko - 291)) | (1 << (HisyeoWordParser.Tiku - 291)) | (1 << (HisyeoWordParser.Tikel - 291)) | (1 << (HisyeoWordParser.Tulkolyun - 291)) | (1 << (HisyeoWordParser.Tut - 291)) | (1 << (HisyeoWordParser.Cok - 291)) | (1 << (HisyeoWordParser.Cokyen - 291)))) !== 0) || ((((_la - 324)) & ~0x1f) == 0 && ((1 << (_la - 324)) & ((1 << (HisyeoWordParser.Cosni - 324)) | (1 << (HisyeoWordParser.Colot - 324)) | (1 << (HisyeoWordParser.Conzodo - 324)) | (1 << (HisyeoWordParser.Cot - 324)) | (1 << (HisyeoWordParser.Counton - 324)) | (1 << (HisyeoWordParser.Comel - 324)) | (1 << (HisyeoWordParser.Conkok - 324)) | (1 << (HisyeoWordParser.Centik - 324)) | (1 << (HisyeoWordParser.Cenci - 324)) | (1 << (HisyeoWordParser.Cenbo - 324)) | (1 << (HisyeoWordParser.Cifulo - 324)) | (1 << (HisyeoWordParser.Cinobu - 324)) | (1 << (HisyeoWordParser.Cies - 324)) | (1 << (HisyeoWordParser.Cienxin - 324)))) !== 0) || ((((_la - 356)) & ~0x1f) == 0 && ((1 << (_la - 356)) & ((1 << (HisyeoWordParser.Cinzon - 356)) | (1 << (HisyeoWordParser.Cunyu - 356)) | (1 << (HisyeoWordParser.Cuti - 356)) | (1 << (HisyeoWordParser.Cubu - 356)) | (1 << (HisyeoWordParser.Cuxien - 356)) | (1 << (HisyeoWordParser.Cunfu - 356)) | (1 << (HisyeoWordParser.Sohou - 356)) | (1 << (HisyeoWordParser.Sokol - 356)) | (1 << (HisyeoWordParser.Sodolun - 356)) | (1 << (HisyeoWordParser.Sodilu - 356)) | (1 << (HisyeoWordParser.Sobuni - 356)))) !== 0) || ((((_la - 389)) & ~0x1f) == 0 && ((1 << (_la - 389)) & ((1 << (HisyeoWordParser.Sonkon - 389)) | (1 << (HisyeoWordParser.Sofin - 389)) | (1 << (HisyeoWordParser.Sonti - 389)) | (1 << (HisyeoWordParser.Sonsus - 389)) | (1 << (HisyeoWordParser.Sondonos - 389)) | (1 << (HisyeoWordParser.Soltustik - 389)) | (1 << (HisyeoWordParser.Selbo - 389)) | (1 << (HisyeoWordParser.Senzo - 389)) | (1 << (HisyeoWordParser.Siokbi - 389)) | (1 << (HisyeoWordParser.Sinexis - 389)))) !== 0) || ((((_la - 426)) & ~0x1f) == 0 && ((1 << (_la - 426)) & ((1 << (HisyeoWordParser.Sumon - 426)) | (1 << (HisyeoWordParser.Sunbulno - 426)) | (1 << (HisyeoWordParser.Sunyotni - 426)) | (1 << (HisyeoWordParser.Suit - 426)) | (1 << (HisyeoWordParser.Xoinbo - 426)) | (1 << (HisyeoWordParser.Subol - 426)) | (1 << (HisyeoWordParser.Xobek - 426)) | (1 << (HisyeoWordParser.Xonluk - 426)) | (1 << (HisyeoWordParser.Xoboi - 426)) | (1 << (HisyeoWordParser.Xowose - 426)) | (1 << (HisyeoWordParser.Xecinoc - 426)) | (1 << (HisyeoWordParser.Xolxili - 426)) | (1 << (HisyeoWordParser.Xon - 426)))) !== 0) || ((((_la - 460)) & ~0x1f) == 0 && ((1 << (_la - 460)) & ((1 << (HisyeoWordParser.Xentil - 460)) | (1 << (HisyeoWordParser.Xiko - 460)) | (1 << (HisyeoWordParser.Xidetli - 460)) | (1 << (HisyeoWordParser.Xisu - 460)) | (1 << (HisyeoWordParser.Xulmindo - 460)) | (1 << (HisyeoWordParser.Xiyocu - 460)) | (1 << (HisyeoWordParser.Dohil - 460)) | (1 << (HisyeoWordParser.Dondun - 460)) | (1 << (HisyeoWordParser.Dokcon - 460)) | (1 << (HisyeoWordParser.Dode - 460)))) !== 0) || ((((_la - 503)) & ~0x1f) == 0 && ((1 << (_la - 503)) & ((1 << (HisyeoWordParser.Didozu - 503)) | (1 << (HisyeoWordParser.Dile - 503)) | (1 << (HisyeoWordParser.Dukwelit - 503)) | (1 << (HisyeoWordParser.Dusul - 503)) | (1 << (HisyeoWordParser.Dundon - 503)) | (1 << (HisyeoWordParser.Zonubi - 503)) | (1 << (HisyeoWordParser.Zomuni - 503)) | (1 << (HisyeoWordParser.Zoi - 503)))) !== 0) || ((((_la - 535)) & ~0x1f) == 0 && ((1 << (_la - 535)) & ((1 << (HisyeoWordParser.Zelen - 535)) | (1 << (HisyeoWordParser.Zensi - 535)) | (1 << (HisyeoWordParser.Zigil - 535)) | (1 << (HisyeoWordParser.Zingu - 535)) | (1 << (HisyeoWordParser.Ziwit - 535)) | (1 << (HisyeoWordParser.Zilyois - 535)) | (1 << (HisyeoWordParser.Botuk - 535)) | (1 << (HisyeoWordParser.Bodi - 535)))) !== 0) || ((((_la - 567)) & ~0x1f) == 0 && ((1 << (_la - 567)) & ((1 << (HisyeoWordParser.Bono - 567)) | (1 << (HisyeoWordParser.Botyoto - 567)) | (1 << (HisyeoWordParser.Bonoxo - 567)) | (1 << (HisyeoWordParser.Bolimot - 567)) | (1 << (HisyeoWordParser.Bongosi - 567)) | (1 << (HisyeoWordParser.Boyok - 567)) | (1 << (HisyeoWordParser.Bomoge - 567)) | (1 << (HisyeoWordParser.Bolute - 567)) | (1 << (HisyeoWordParser.Belisis - 567)) | (1 << (HisyeoWordParser.Besu - 567)) | (1 << (HisyeoWordParser.Bilit - 567)) | (1 << (HisyeoWordParser.Bikonte - 567)))) !== 0) || ((((_la - 600)) & ~0x1f) == 0 && ((1 << (_la - 600)) & ((1 << (HisyeoWordParser.Bicuon - 600)) | (1 << (HisyeoWordParser.Bisu - 600)) | (1 << (HisyeoWordParser.Bibok - 600)) | (1 << (HisyeoWordParser.Binhun - 600)) | (1 << (HisyeoWordParser.Buku - 600)) | (1 << (HisyeoWordParser.Bunxin - 600)) | (1 << (HisyeoWordParser.Bundu - 600)) | (1 << (HisyeoWordParser.Bugot - 600)) | (1 << (HisyeoWordParser.Buihi - 600)) | (1 << (HisyeoWordParser.Busin - 600)) | (1 << (HisyeoWordParser.Buslu - 600)) | (1 << (HisyeoWordParser.Budiko - 600)) | (1 << (HisyeoWordParser.Bulo - 600)) | (1 << (HisyeoWordParser.Bilus - 600)))) !== 0) || ((((_la - 632)) & ~0x1f) == 0 && ((1 << (_la - 632)) & ((1 << (HisyeoWordParser.But - 632)) | (1 << (HisyeoWordParser.Fonmot - 632)) | (1 << (HisyeoWordParser.Fogicin - 632)) | (1 << (HisyeoWordParser.Folni - 632)) | (1 << (HisyeoWordParser.Fonfuk - 632)) | (1 << (HisyeoWordParser.Felkono - 632)) | (1 << (HisyeoWordParser.Felcin - 632)) | (1 << (HisyeoWordParser.Fildonbun - 632)) | (1 << (HisyeoWordParser.Fiectu - 632)) | (1 << (HisyeoWordParser.Fitikos - 632)) | (1 << (HisyeoWordParser.Fimosyos - 632)) | (1 << (HisyeoWordParser.Ficwo - 632)) | (1 << (HisyeoWordParser.Funsut - 632)))) !== 0) || ((((_la - 664)) & ~0x1f) == 0 && ((1 << (_la - 664)) & ((1 << (HisyeoWordParser.Funlit - 664)) | (1 << (HisyeoWordParser.Funbetsi - 664)) | (1 << (HisyeoWordParser.Fiki - 664)) | (1 << (HisyeoWordParser.Moskul - 664)) | (1 << (HisyeoWordParser.Moziko - 664)) | (1 << (HisyeoWordParser.Momoki - 664)) | (1 << (HisyeoWordParser.Moxo - 664)) | (1 << (HisyeoWordParser.Montuksol - 664)) | (1 << (HisyeoWordParser.Mokwon - 664)) | (1 << (HisyeoWordParser.Mocibo - 664)) | (1 << (HisyeoWordParser.Mofi - 664)))) !== 0) || ((((_la - 697)) & ~0x1f) == 0 && ((1 << (_la - 697)) & ((1 << (HisyeoWordParser.Mefus - 697)) | (1 << (HisyeoWordParser.Metlios - 697)) | (1 << (HisyeoWordParser.Meduson - 697)) | (1 << (HisyeoWordParser.Monbili - 697)) | (1 << (HisyeoWordParser.Mixofo - 697)) | (1 << (HisyeoWordParser.Miou - 697)) | (1 << (HisyeoWordParser.Miteten - 697)) | (1 << (HisyeoWordParser.Mile - 697)) | (1 << (HisyeoWordParser.Mihuon - 697)) | (1 << (HisyeoWordParser.Muilo - 697)) | (1 << (HisyeoWordParser.Mistu - 697)) | (1 << (HisyeoWordParser.Muun - 697)) | (1 << (HisyeoWordParser.Mukno - 697)) | (1 << (HisyeoWordParser.Mustokin - 697)))) !== 0) || ((((_la - 730)) & ~0x1f) == 0 && ((1 << (_la - 730)) & ((1 << (HisyeoWordParser.Mufeu - 730)) | (1 << (HisyeoWordParser.Mulu - 730)) | (1 << (HisyeoWordParser.Nokdo - 730)) | (1 << (HisyeoWordParser.Muncu - 730)) | (1 << (HisyeoWordParser.No - 730)) | (1 << (HisyeoWordParser.Nexe - 730)) | (1 << (HisyeoWordParser.Nebu - 730)) | (1 << (HisyeoWordParser.Nendol - 730)) | (1 << (HisyeoWordParser.Nexodi - 730)) | (1 << (HisyeoWordParser.Neos - 730)) | (1 << (HisyeoWordParser.Nelo - 730)) | (1 << (HisyeoWordParser.Nikful - 730)))) !== 0) || ((((_la - 767)) & ~0x1f) == 0 && ((1 << (_la - 767)) & ((1 << (HisyeoWordParser.Niok - 767)) | (1 << (HisyeoWordParser.Niecni - 767)) | (1 << (HisyeoWordParser.Nubuso - 767)) | (1 << (HisyeoWordParser.Nungo - 767)) | (1 << (HisyeoWordParser.Nulto - 767)) | (1 << (HisyeoWordParser.Wohi - 767)) | (1 << (HisyeoWordParser.Nulun - 767)) | (1 << (HisyeoWordParser.Wodino - 767)) | (1 << (HisyeoWordParser.Wonkuk - 767)) | (1 << (HisyeoWordParser.Welto - 767)))) !== 0) || ((((_la - 800)) & ~0x1f) == 0 && ((1 << (_la - 800)) & ((1 << (HisyeoWordParser.Winit - 800)) | (1 << (HisyeoWordParser.Wixes - 800)) | (1 << (HisyeoWordParser.Wili - 800)) | (1 << (HisyeoWordParser.Wuktomu - 800)) | (1 << (HisyeoWordParser.Losol - 800)) | (1 << (HisyeoWordParser.Lohot - 800)) | (1 << (HisyeoWordParser.Londuluk - 800)) | (1 << (HisyeoWordParser.Loc - 800)))) !== 0) || ((((_la - 832)) & ~0x1f) == 0 && ((1 << (_la - 832)) & ((1 << (HisyeoWordParser.Legefu - 832)) | (1 << (HisyeoWordParser.Lefotol - 832)) | (1 << (HisyeoWordParser.Lionxin - 832)) | (1 << (HisyeoWordParser.Liule - 832)) | (1 << (HisyeoWordParser.Lis - 832)) | (1 << (HisyeoWordParser.Lito - 832)) | (1 << (HisyeoWordParser.Litiwe - 832)) | (1 << (HisyeoWordParser.Luko - 832)) | (1 << (HisyeoWordParser.Lucik - 832)) | (1 << (HisyeoWordParser.Youmok - 832)) | (1 << (HisyeoWordParser.Lunti - 832)) | (1 << (HisyeoWordParser.Yobe - 832)))) !== 0) || ((((_la - 865)) & ~0x1f) == 0 && ((1 << (_la - 865)) & ((1 << (HisyeoWordParser.Youli - 865)) | (1 << (HisyeoWordParser.Yonlus - 865)) | (1 << (HisyeoWordParser.Yinsuk - 865)) | (1 << (HisyeoWordParser.Yumon - 865)))) !== 0))) {
        this._errHandler.recoverInline(this);
        }
        else {
        	this._errHandler.reportMatch(this);
            this.consume();
        }
    } catch (re) {
    	if(re instanceof antlr4.error.RecognitionException) {
	        localctx.exception = re;
	        this._errHandler.reportError(this, re);
	        this._errHandler.recover(this, re);
	    } else {
	    	throw re;
	    }
    } finally {
        this.exitRule();
    }
    return localctx;
};


function ConnectorContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoWordParser.RULE_connector;
    return this;
}

ConnectorContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
ConnectorContext.prototype.constructor = ConnectorContext;

ConnectorContext.prototype.En = function() {
    return this.getToken(HisyeoWordParser.En, 0);
};

ConnectorContext.prototype.Un = function() {
    return this.getToken(HisyeoWordParser.Un, 0);
};

ConnectorContext.prototype.Bine = function() {
    return this.getToken(HisyeoWordParser.Bine, 0);
};

ConnectorContext.prototype.Lekin = function() {
    return this.getToken(HisyeoWordParser.Lekin, 0);
};

ConnectorContext.prototype.Yodo = function() {
    return this.getToken(HisyeoWordParser.Yodo, 0);
};

ConnectorContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.enterConnector(this);
	}
};

ConnectorContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoWordParserListener ) {
        listener.exitConnector(this);
	}
};

ConnectorContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoWordParserVisitor ) {
        return visitor.visitConnector(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoWordParser.ConnectorContext = ConnectorContext;

HisyeoWordParser.prototype.connector = function() {

    var localctx = new ConnectorContext(this, this._ctx, this.state);
    this.enterRule(localctx, 10, HisyeoWordParser.RULE_connector);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 22;
        _la = this._input.LA(1);
        if(!(_la===HisyeoWordParser.En || _la===HisyeoWordParser.Un || _la===HisyeoWordParser.Bine || _la===HisyeoWordParser.Lekin || _la===HisyeoWordParser.Yodo)) {
        this._errHandler.recoverInline(this);
        }
        else {
        	this._errHandler.reportMatch(this);
            this.consume();
        }
    } catch (re) {
    	if(re instanceof antlr4.error.RecognitionException) {
	        localctx.exception = re;
	        this._errHandler.reportError(this, re);
	        this._errHandler.recover(this, re);
	    } else {
	    	throw re;
	    }
    } finally {
        this.exitRule();
    }
    return localctx;
};


exports.HisyeoWordParser = HisyeoWordParser;
