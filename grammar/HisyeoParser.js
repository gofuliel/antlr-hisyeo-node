// Generated from C:\Users\madca\IdeaProjects\antlr-hisyeo\grammar\HisyeoParser.g4 by ANTLR 4.7.2
// jshint ignore: start
var antlr4 = require('antlr4/index');
var HisyeoParserListener = require('./HisyeoParserListener').HisyeoParserListener;
var HisyeoParserVisitor = require('./HisyeoParserVisitor').HisyeoParserVisitor;

var grammarFileName = "HisyeoParser.g4";


var serializedATN = ["\u0003\u608b\ua72a\u8133\ub9ed\u417c\u3be7\u7786\u5964",
    "\u0003\u0371\u0120\u0004\u0002\t\u0002\u0004\u0003\t\u0003\u0004\u0004",
    "\t\u0004\u0004\u0005\t\u0005\u0004\u0006\t\u0006\u0004\u0007\t\u0007",
    "\u0004\b\t\b\u0004\t\t\t\u0004\n\t\n\u0004\u000b\t\u000b\u0004\f\t\f",
    "\u0004\r\t\r\u0004\u000e\t\u000e\u0004\u000f\t\u000f\u0004\u0010\t\u0010",
    "\u0004\u0011\t\u0011\u0004\u0012\t\u0012\u0004\u0013\t\u0013\u0004\u0014",
    "\t\u0014\u0004\u0015\t\u0015\u0004\u0016\t\u0016\u0004\u0017\t\u0017",
    "\u0004\u0018\t\u0018\u0004\u0019\t\u0019\u0004\u001a\t\u001a\u0004\u001b",
    "\t\u001b\u0004\u001c\t\u001c\u0004\u001d\t\u001d\u0004\u001e\t\u001e",
    "\u0004\u001f\t\u001f\u0003\u0002\u0003\u0002\u0003\u0002\u0007\u0002",
    "B\n\u0002\f\u0002\u000e\u0002E\u000b\u0002\u0003\u0002\u0005\u0002H",
    "\n\u0002\u0003\u0003\u0003\u0003\u0007\u0003L\n\u0003\f\u0003\u000e",
    "\u0003O\u000b\u0003\u0003\u0003\u0003\u0003\u0003\u0003\u0007\u0003",
    "T\n\u0003\f\u0003\u000e\u0003W\u000b\u0003\u0003\u0003\u0005\u0003Z",
    "\n\u0003\u0003\u0003\u0005\u0003]\n\u0003\u0003\u0004\u0006\u0004`\n",
    "\u0004\r\u0004\u000e\u0004a\u0003\u0004\u0003\u0004\u0003\u0004\u0007",
    "\u0004g\n\u0004\f\u0004\u000e\u0004j\u000b\u0004\u0003\u0004\u0005\u0004",
    "m\n\u0004\u0003\u0005\u0003\u0005\u0003\u0006\u0003\u0006\u0005\u0006",
    "s\n\u0006\u0003\u0006\u0003\u0006\u0007\u0006w\n\u0006\f\u0006\u000e",
    "\u0006z\u000b\u0006\u0003\u0006\u0005\u0006}\n\u0006\u0005\u0006\u007f",
    "\n\u0006\u0003\u0007\u0005\u0007\u0082\n\u0007\u0003\u0007\u0003\u0007",
    "\u0003\u0007\u0007\u0007\u0087\n\u0007\f\u0007\u000e\u0007\u008a\u000b",
    "\u0007\u0003\u0007\u0005\u0007\u008d\n\u0007\u0003\u0007\u0003\u0007",
    "\u0003\u0007\u0007\u0007\u0092\n\u0007\f\u0007\u000e\u0007\u0095\u000b",
    "\u0007\u0003\u0007\u0005\u0007\u0098\n\u0007\u0003\u0007\u0003\u0007",
    "\u0003\u0007\u0005\u0007\u009d\n\u0007\u0003\u0007\u0005\u0007\u00a0",
    "\n\u0007\u0003\u0007\u0005\u0007\u00a3\n\u0007\u0003\b\u0003\b\u0003",
    "\b\u0005\b\u00a8\n\b\u0003\b\u0003\b\u0005\b\u00ac\n\b\u0003\t\u0003",
    "\t\u0005\t\u00b0\n\t\u0003\n\u0005\n\u00b3\n\n\u0003\n\u0006\n\u00b6",
    "\n\n\r\n\u000e\n\u00b7\u0003\u000b\u0003\u000b\u0003\u000b\u0003\f\u0003",
    "\f\u0003\r\u0005\r\u00c0\n\r\u0003\r\u0003\r\u0003\r\u0007\r\u00c5\n",
    "\r\f\r\u000e\r\u00c8\u000b\r\u0005\r\u00ca\n\r\u0003\r\u0005\r\u00cd",
    "\n\r\u0003\r\u0003\r\u0007\r\u00d1\n\r\f\r\u000e\r\u00d4\u000b\r\u0005",
    "\r\u00d6\n\r\u0003\u000e\u0003\u000e\u0003\u000e\u0003\u000e\u0007\u000e",
    "\u00dc\n\u000e\f\u000e\u000e\u000e\u00df\u000b\u000e\u0003\u000f\u0003",
    "\u000f\u0003\u000f\u0005\u000f\u00e4\n\u000f\u0003\u0010\u0003\u0010",
    "\u0003\u0010\u0003\u0010\u0003\u0010\u0005\u0010\u00eb\n\u0010\u0003",
    "\u0011\u0003\u0011\u0003\u0011\u0003\u0011\u0005\u0011\u00f1\n\u0011",
    "\u0003\u0012\u0003\u0012\u0005\u0012\u00f5\n\u0012\u0003\u0012\u0003",
    "\u0012\u0005\u0012\u00f9\n\u0012\u0005\u0012\u00fb\n\u0012\u0003\u0013",
    "\u0005\u0013\u00fe\n\u0013\u0003\u0013\u0003\u0013\u0003\u0014\u0003",
    "\u0014\u0003\u0015\u0003\u0015\u0003\u0016\u0005\u0016\u0107\n\u0016",
    "\u0003\u0016\u0003\u0016\u0003\u0017\u0005\u0017\u010c\n\u0017\u0003",
    "\u0017\u0003\u0017\u0003\u0018\u0003\u0018\u0003\u0019\u0003\u0019\u0003",
    "\u001a\u0003\u001a\u0003\u001b\u0003\u001b\u0003\u001c\u0003\u001c\u0003",
    "\u001d\u0003\u001d\u0003\u001e\u0003\u001e\u0003\u001f\u0003\u001f\u0003",
    "\u001f\u0003\u009f\u0002 \u0002\u0004\u0006\b\n\f\u000e\u0010\u0012",
    "\u0014\u0016\u0018\u001a\u001c\u001e \"$&(*,.02468:<\u0002\u000f\u0014",
    "\u0002\u001c\u001c--88VVhh||\u008a\u008a\u0105\u0105\u0124\u0124\u0131",
    "\u0131\u0156\u0156\u01b9\u01b9\u01f2\u01f2\u0253\u0253\u02c3\u02c3\u02d7",
    "\u02d7\u02f9\u02f9\u0337\u0337\u0004\u0002WW\u01f1\u01f1\u0005\u0002",
    "22\u00ac\u00ac\u0280\u0280\u0006\u0002\u00b3\u00b3\u00c9\u00c9\u00e2",
    "\u00e2\u025c\u025c\u0005\u0002<<\u01a0\u01a0\u0367\u0367\u000e\u0002",
    "\u0015\u001577HHVV\u0156\u0156\u01bf\u01bf\u0217\u0217\u026f\u026f\u028a",
    "\u028a\u02b1\u02b1\u02c0\u02c0\u035a\u035a\u0015\u00024466??\u00d6\u00d6",
    "\u00dc\u00dc\u0118\u0118\u012d\u012d\u0130\u0130\u0133\u0133\u0192\u0192",
    "\u01ca\u01ca\u01df\u01df\u01fe\u01fe\u0202\u0202\u021e\u021e\u023e\u023e",
    "\u0296\u0297\u02e9\u02e9\u02fc\u02fc\b\u0002\u00b1\u00b1\u015f\u015f",
    "\u0218\u0218\u027c\u027c\u0338\u0338\u033a\u033a\u000e\u0002\u0017\u0017",
    "  ..ff\u0158\u0158\u01f5\u01f5\u021c\u021c\u02eb\u02eb\u02f8\u02f8\u0300",
    "\u0300\u0303\u0303\u030f\u030fz\u0002\b\t\u000b\u000b\u000f\u000f\u001b",
    "\u001b\u001f\u001f!#&&55JJPPRR\\\\ggppss\u0081\u0081\u0087\u0087\u008e",
    "\u008f\u0092\u0092\u009c\u009e\u00b2\u00b2\u00b6\u00b6\u00b9\u00ba\u00c1",
    "\u00c2\u00c8\u00c8\u00d5\u00d5\u00de\u00de\u00f3\u00f3\u00f5\u00f5\u00f9",
    "\u00f9\u00fc\u00fc\u00fe\u00fe\u0114\u0114\u0116\u0116\u011b\u011b\u011d",
    "\u011d\u012a\u012a\u0139\u013a\u013e\u013f\u0147\u0147\u0149\u0149\u0155",
    "\u0155\u0157\u0157\u0161\u0161\u0165\u0165\u0167\u0167\u0169\u016b\u016e",
    "\u016f\u0174\u0175\u0177\u0177\u0179\u0179\u0182\u0182\u0184\u0184\u0186",
    "\u0186\u0188\u0188\u0191\u0191\u0197\u0197\u019f\u019f\u01a5\u01a5\u01b2",
    "\u01b2\u01b8\u01b8\u01bb\u01bd\u01cb\u01cb\u01cf\u01cf\u01d9\u01d9\u01dd",
    "\u01dd\u01e2\u01e2\u01e4\u01e7\u01ed\u01ed\u01f0\u01f0\u01f3\u01f3\u01f7",
    "\u01f7\u01fb\u01fc\u0205\u0207\u0211\u0211\u0221\u0221\u0228\u0228\u022b",
    "\u022b\u022e\u022f\u0241\u0241\u0243\u0244\u0249\u0249\u024b\u024d\u0251",
    "\u0251\u025b\u025b\u0263\u0263\u0265\u0265\u0275\u0275\u0278\u0278\u0286",
    "\u0286\u028e\u028e\u0290\u0290\u0294\u0295\u0299\u0299\u029b\u029b\u02a3",
    "\u02a4\u02aa\u02aa\u02ac\u02ac\u02b8\u02b8\u02ba\u02ba\u02d2\u02d2\u02e2",
    "\u02e2\u02e4\u02e4\u02fd\u02fd\u0307\u0307\u0313\u0313\u0318\u0318\u031a",
    "\u031a\u031d\u031f\u0323\u0323\u0328\u0329\u0334\u0334\u033d\u033d\u0346",
    "\u0347\u0351\u0351\u0354\u0354\u035f\u035f\u0369\u0369\u036f\u036f\u0371",
    "\u0371\u00d4\u0002\n\n\r\u000e\u0011\u0011\u0013\u0014\u0018\u0019$",
    "%\'),,//99;;==@@CEIIKKMMOOQQTUXX[[^^``cceeikoowy{{}}\u007f\u0080\u0083",
    "\u0083\u0088\u0089\u008b\u008d\u0091\u0091\u0094\u0095\u0097\u0097\u0099",
    "\u0099\u009f\u009f\u00a2\u00a3\u00a5\u00a7\u00a9\u00aa\u00b7\u00b8\u00bb",
    "\u00bb\u00bf\u00bf\u00c4\u00c5\u00cc\u00ce\u00d2\u00d2\u00d4\u00d4\u00d7",
    "\u00d8\u00df\u00e1\u00e4\u00e6\u00e8\u00ef\u00f1\u00f2\u00f6\u00f6\u00f8",
    "\u00f8\u0101\u0101\u0106\u0106\u0109\u010b\u010d\u0110\u0113\u0113\u0115",
    "\u0115\u0117\u0117\u011c\u011c\u011e\u0123\u0127\u0127\u0129\u0129\u012b",
    "\u012b\u0135\u0138\u013d\u013d\u0140\u0140\u0142\u0143\u0145\u0145\u014d",
    "\u014d\u0151\u0151\u0154\u0154\u015a\u015b\u015d\u015d\u0162\u0164\u0168",
    "\u0168\u016c\u016c\u0171\u0171\u0178\u0178\u017a\u017a\u017d\u0180\u018b",
    "\u018d\u018f\u0190\u0195\u0196\u0198\u019a\u019c\u019c\u019e\u019e\u01a2",
    "\u01a4\u01a7\u01ab\u01ad\u01ad\u01b1\u01b1\u01b3\u01b3\u01b6\u01b7\u01ba",
    "\u01ba\u01c2\u01c2\u01c5\u01c5\u01c8\u01c8\u01cc\u01cd\u01d0\u01d0\u01d3",
    "\u01d3\u01d5\u01d7\u01db\u01dc\u01de\u01de\u01e0\u01e1\u01ea\u01ea\u01ec",
    "\u01ec\u01ee\u01ef\u01f4\u01f4\u01f6\u01f6\u01f8\u01f8\u01fa\u01fa\u0200",
    "\u0201\u0203\u0203\u0209\u020c\u020f\u0210\u0213\u0216\u021b\u021b\u021d",
    "\u021d\u0220\u0220\u0222\u0222\u0224\u0224\u0226\u0227\u022a\u022a\u022c",
    "\u022d\u0230\u0230\u0232\u0233\u0236\u0238\u0242\u0242\u0245\u0246\u0248",
    "\u0248\u024e\u024e\u0250\u0250\u0252\u0252\u0254\u0255\u0259\u0259\u0261",
    "\u0261\u0264\u0264\u0267\u0267\u026d\u026d\u0270\u0273\u0276\u0276\u027b",
    "\u027b\u027e\u027f\u0281\u0281\u0283\u0283\u0287\u0288\u028b\u028b\u0293",
    "\u0293\u0297\u0297\u029c\u029f\u02a1\u02a1\u02a5\u02a5\u02a7\u02a8\u02ab",
    "\u02ab\u02b0\u02b0\u02b2\u02b3\u02b5\u02b6\u02bf\u02bf\u02c2\u02c2\u02c4",
    "\u02c5\u02c7\u02c8\u02ca\u02cc\u02d1\u02d1\u02d3\u02d3\u02d5\u02d6\u02d8",
    "\u02d8\u02db\u02db\u02de\u02de\u02e3\u02e3\u02e5\u02e8\u02ea\u02ea\u02ec",
    "\u02ed\u02ef\u02f1\u02fa\u02fa\u02fe\u02ff\u0305\u0306\u0309\u0309\u030b",
    "\u030b\u030d\u030e\u0312\u0312\u0315\u0317\u0319\u0319\u031c\u031c\u0320",
    "\u0321\u0324\u0324\u0326\u0326\u032b\u0330\u0333\u0333\u0335\u0336\u0339",
    "\u0339\u033b\u033b\u033f\u0341\u034c\u034c\u034e\u0350\u0352\u0353\u0355",
    "\u0355\u0358\u0358\u035b\u035b\u035d\u035e\u0362\u0362\u0364\u0364\u0366",
    "\u0366\u0368\u0368\u036b\u036c\u0370\u0370\u00c2\u0002\f\f\u0010\u0010",
    "\u0012\u0012\u0016\u0016\u001a\u001a\u001d\u001e*+01>>ABFGLLNNSSYZ]",
    "]__abddlnqqtvzz~~\u0082\u0082\u0084\u0086\u0090\u0090\u0093\u0093\u0096",
    "\u0096\u0098\u0098\u009a\u009b\u00a0\u00a1\u00a4\u00a4\u00a8\u00a8\u00ab",
    "\u00ab\u00ad\u00b0\u00b4\u00b5\u00bc\u00be\u00c0\u00c0\u00c3\u00c3\u00c6",
    "\u00c7\u00ca\u00cb\u00cf\u00d1\u00d3\u00d3\u00d9\u00db\u00dd\u00dd\u00e3",
    "\u00e3\u00e7\u00e7\u00f0\u00f0\u00f4\u00f4\u00f7\u00f7\u00fa\u00fb\u00fd",
    "\u00fd\u00ff\u0100\u0102\u0104\u0107\u0108\u010c\u010c\u0111\u0112\u0119",
    "\u011a\u0125\u0126\u0128\u0128\u012c\u012c\u012e\u012f\u0132\u0132\u0134",
    "\u0134\u013b\u013c\u0141\u0141\u0144\u0144\u0146\u0146\u0148\u0148\u014a",
    "\u014c\u014e\u0150\u0152\u0153\u0159\u0159\u015c\u015c\u015e\u015e\u0160",
    "\u0160\u0166\u0166\u016d\u016d\u0170\u0170\u0172\u0173\u0176\u0176\u017b",
    "\u017c\u0181\u0181\u0183\u0183\u0185\u0185\u0187\u0187\u0189\u018a\u018e",
    "\u018e\u0193\u0194\u019b\u019b\u019d\u019d\u01a1\u01a1\u01a6\u01a6\u01ac",
    "\u01ac\u01ae\u01b0\u01b4\u01b5\u01be\u01be\u01c0\u01c1\u01c4\u01c4\u01c6",
    "\u01c7\u01c9\u01c9\u01ce\u01ce\u01d1\u01d2\u01d4\u01d4\u01d8\u01d8\u01da",
    "\u01da\u01e3\u01e3\u01e8\u01e9\u01eb\u01eb\u01f9\u01f9\u01fd\u01fd\u01ff",
    "\u01ff\u0204\u0204\u0208\u0208\u020d\u020e\u0212\u0212\u0219\u021a\u021f",
    "\u021f\u0223\u0223\u0225\u0225\u0229\u0229\u0234\u0235\u0239\u023d\u023f",
    "\u0240\u0247\u0247\u024a\u024a\u024f\u024f\u0257\u0258\u025a\u025a\u025d",
    "\u025d\u025f\u0260\u0262\u0262\u0266\u0266\u0268\u026c\u026e\u026e\u0274",
    "\u0274\u0279\u027a\u027d\u027d\u0282\u0282\u0284\u0285\u0289\u028a\u028c",
    "\u028d\u028f\u028f\u0291\u0292\u0298\u0298\u029a\u029a\u02a0\u02a0\u02a2",
    "\u02a2\u02a6\u02a6\u02a9\u02a9\u02ad\u02af\u02b4\u02b4\u02b7\u02b7\u02b9",
    "\u02b9\u02bb\u02be\u02c1\u02c1\u02c6\u02c6\u02c9\u02c9\u02cd\u02d0\u02d4",
    "\u02d4\u02d9\u02da\u02dc\u02dc\u02df\u02e1\u02ee\u02ee\u02f2\u02f7\u02fb",
    "\u02fb\u0301\u0302\u0304\u0304\u0308\u0308\u030a\u030a\u030c\u030c\u0310",
    "\u0311\u0314\u0314\u031b\u031b\u0322\u0322\u0325\u0325\u0327\u0327\u032a",
    "\u032a\u0331\u0332\u033c\u033c\u033e\u033e\u0342\u0344\u0349\u034b\u034d",
    "\u034d\u0356\u0357\u0359\u0359\u035c\u035c\u0360\u0360\u0363\u0363\u0365",
    "\u0365\u036d\u036e\u0007\u0002::rr\u025e\u025e\u0345\u0345\u0361\u0361",
    "\u0002\u0134\u0002>\u0003\u0002\u0002\u0002\u0004\\\u0003\u0002\u0002",
    "\u0002\u0006_\u0003\u0002\u0002\u0002\bn\u0003\u0002\u0002\u0002\n~",
    "\u0003\u0002\u0002\u0002\f\u00a2\u0003\u0002\u0002\u0002\u000e\u00ab",
    "\u0003\u0002\u0002\u0002\u0010\u00af\u0003\u0002\u0002\u0002\u0012\u00b2",
    "\u0003\u0002\u0002\u0002\u0014\u00b9\u0003\u0002\u0002\u0002\u0016\u00bc",
    "\u0003\u0002\u0002\u0002\u0018\u00d5\u0003\u0002\u0002\u0002\u001a\u00d7",
    "\u0003\u0002\u0002\u0002\u001c\u00e3\u0003\u0002\u0002\u0002\u001e\u00ea",
    "\u0003\u0002\u0002\u0002 \u00f0\u0003\u0002\u0002\u0002\"\u00fa\u0003",
    "\u0002\u0002\u0002$\u00fd\u0003\u0002\u0002\u0002&\u0101\u0003\u0002",
    "\u0002\u0002(\u0103\u0003\u0002\u0002\u0002*\u0106\u0003\u0002\u0002",
    "\u0002,\u010b\u0003\u0002\u0002\u0002.\u010f\u0003\u0002\u0002\u0002",
    "0\u0111\u0003\u0002\u0002\u00022\u0113\u0003\u0002\u0002\u00024\u0115",
    "\u0003\u0002\u0002\u00026\u0117\u0003\u0002\u0002\u00028\u0119\u0003",
    "\u0002\u0002\u0002:\u011b\u0003\u0002\u0002\u0002<\u011d\u0003\u0002",
    "\u0002\u0002>C\u0005\u0004\u0003\u0002?@\u0007\u0007\u0002\u0002@B\u0005",
    "\u0004\u0003\u0002A?\u0003\u0002\u0002\u0002BE\u0003\u0002\u0002\u0002",
    "CA\u0003\u0002\u0002\u0002CD\u0003\u0002\u0002\u0002DG\u0003\u0002\u0002",
    "\u0002EC\u0003\u0002\u0002\u0002FH\u0007\u0007\u0002\u0002GF\u0003\u0002",
    "\u0002\u0002GH\u0003\u0002\u0002\u0002H\u0003\u0003\u0002\u0002\u0002",
    "IM\u0005\b\u0005\u0002JL\u0005\n\u0006\u0002KJ\u0003\u0002\u0002\u0002",
    "LO\u0003\u0002\u0002\u0002MK\u0003\u0002\u0002\u0002MN\u0003\u0002\u0002",
    "\u0002NU\u0003\u0002\u0002\u0002OM\u0003\u0002\u0002\u0002PQ\u0005<",
    "\u001f\u0002QR\u0005\u0004\u0003\u0002RT\u0003\u0002\u0002\u0002SP\u0003",
    "\u0002\u0002\u0002TW\u0003\u0002\u0002\u0002US\u0003\u0002\u0002\u0002",
    "UV\u0003\u0002\u0002\u0002VY\u0003\u0002\u0002\u0002WU\u0003\u0002\u0002",
    "\u0002XZ\u00052\u001a\u0002YX\u0003\u0002\u0002\u0002YZ\u0003\u0002",
    "\u0002\u0002Z]\u0003\u0002\u0002\u0002[]\u0005\u0006\u0004\u0002\\I",
    "\u0003\u0002\u0002\u0002\\[\u0003\u0002\u0002\u0002]\u0005\u0003\u0002",
    "\u0002\u0002^`\u0005\n\u0006\u0002_^\u0003\u0002\u0002\u0002`a\u0003",
    "\u0002\u0002\u0002a_\u0003\u0002\u0002\u0002ab\u0003\u0002\u0002\u0002",
    "bh\u0003\u0002\u0002\u0002cd\u0005<\u001f\u0002de\u0005\u0004\u0003",
    "\u0002eg\u0003\u0002\u0002\u0002fc\u0003\u0002\u0002\u0002gj\u0003\u0002",
    "\u0002\u0002hf\u0003\u0002\u0002\u0002hi\u0003\u0002\u0002\u0002il\u0003",
    "\u0002\u0002\u0002jh\u0003\u0002\u0002\u0002km\u00052\u001a\u0002lk",
    "\u0003\u0002\u0002\u0002lm\u0003\u0002\u0002\u0002m\u0007\u0003\u0002",
    "\u0002\u0002no\u0005\u001a\u000e\u0002o\t\u0003\u0002\u0002\u0002p\u007f",
    "\u0005\u0014\u000b\u0002qs\u0005&\u0014\u0002rq\u0003\u0002\u0002\u0002",
    "rs\u0003\u0002\u0002\u0002st\u0003\u0002\u0002\u0002tx\u0005\u0010\t",
    "\u0002uw\u0005(\u0015\u0002vu\u0003\u0002\u0002\u0002wz\u0003\u0002",
    "\u0002\u0002xv\u0003\u0002\u0002\u0002xy\u0003\u0002\u0002\u0002y|\u0003",
    "\u0002\u0002\u0002zx\u0003\u0002\u0002\u0002{}\u0005\u0018\r\u0002|",
    "{\u0003\u0002\u0002\u0002|}\u0003\u0002\u0002\u0002}\u007f\u0003\u0002",
    "\u0002\u0002~p\u0003\u0002\u0002\u0002~r\u0003\u0002\u0002\u0002\u007f",
    "\u000b\u0003\u0002\u0002\u0002\u0080\u0082\u00073\u0002\u0002\u0081",
    "\u0080\u0003\u0002\u0002\u0002\u0081\u0082\u0003\u0002\u0002\u0002\u0082",
    "\u0083\u0003\u0002\u0002\u0002\u0083\u008c\u0007\u036a\u0002\u0002\u0084",
    "\u0088\u0005 \u0011\u0002\u0085\u0087\u0005\f\u0007\u0002\u0086\u0085",
    "\u0003\u0002\u0002\u0002\u0087\u008a\u0003\u0002\u0002\u0002\u0088\u0086",
    "\u0003\u0002\u0002\u0002\u0088\u0089\u0003\u0002\u0002\u0002\u0089\u008d",
    "\u0003\u0002\u0002\u0002\u008a\u0088\u0003\u0002\u0002\u0002\u008b\u008d",
    "\u0005\u000e\b\u0002\u008c\u0084\u0003\u0002\u0002\u0002\u008c\u008b",
    "\u0003\u0002\u0002\u0002\u008d\u00a3\u0003\u0002\u0002\u0002\u008e\u0097",
    "\u00073\u0002\u0002\u008f\u0093\u0005\u001e\u0010\u0002\u0090\u0092",
    "\u0005\f\u0007\u0002\u0091\u0090\u0003\u0002\u0002\u0002\u0092\u0095",
    "\u0003\u0002\u0002\u0002\u0093\u0091\u0003\u0002\u0002\u0002\u0093\u0094",
    "\u0003\u0002\u0002\u0002\u0094\u0098\u0003\u0002\u0002\u0002\u0095\u0093",
    "\u0003\u0002\u0002\u0002\u0096\u0098\u0005\u000e\b\u0002\u0097\u008f",
    "\u0003\u0002\u0002\u0002\u0097\u0096\u0003\u0002\u0002\u0002\u0098\u00a3",
    "\u0003\u0002\u0002\u0002\u0099\u00a3\u0005\u001e\u0010\u0002\u009a\u009f",
    "\u0005\u000e\b\u0002\u009b\u009d\u00052\u001a\u0002\u009c\u009b\u0003",
    "\u0002\u0002\u0002\u009c\u009d\u0003\u0002\u0002\u0002\u009d\u009e\u0003",
    "\u0002\u0002\u0002\u009e\u00a0\u0007\u0005\u0002\u0002\u009f\u00a0\u0003",
    "\u0002\u0002\u0002\u009f\u009c\u0003\u0002\u0002\u0002\u00a0\u00a3\u0003",
    "\u0002\u0002\u0002\u00a1\u00a3\u0007\u0004\u0002\u0002\u00a2\u0081\u0003",
    "\u0002\u0002\u0002\u00a2\u008e\u0003\u0002\u0002\u0002\u00a2\u0099\u0003",
    "\u0002\u0002\u0002\u00a2\u009a\u0003\u0002\u0002\u0002\u00a2\u00a1\u0003",
    "\u0002\u0002\u0002\u00a3\r\u0003\u0002\u0002\u0002\u00a4\u00a5\u0007",
    "\u0277\u0002\u0002\u00a5\u00a7\u0005\u0004\u0003\u0002\u00a6\u00a8\u0005",
    "\u0016\f\u0002\u00a7\u00a6\u0003\u0002\u0002\u0002\u00a7\u00a8\u0003",
    "\u0002\u0002\u0002\u00a8\u00ac\u0003\u0002\u0002\u0002\u00a9\u00aa\u0007",
    "\u01c3\u0002\u0002\u00aa\u00ac\u0005\u0006\u0004\u0002\u00ab\u00a4\u0003",
    "\u0002\u0002\u0002\u00ab\u00a9\u0003\u0002\u0002\u0002\u00ac\u000f\u0003",
    "\u0002\u0002\u0002\u00ad\u00b0\u0005$\u0013\u0002\u00ae\u00b0\u0007",
    "\u0348\u0002\u0002\u00af\u00ad\u0003\u0002\u0002\u0002\u00af\u00ae\u0003",
    "\u0002\u0002\u0002\u00b0\u0011\u0003\u0002\u0002\u0002\u00b1\u00b3\u0005",
    ".\u0018\u0002\u00b2\u00b1\u0003\u0002\u0002\u0002\u00b2\u00b3\u0003",
    "\u0002\u0002\u0002\u00b3\u00b5\u0003\u0002\u0002\u0002\u00b4\u00b6\u0005",
    "0\u0019\u0002\u00b5\u00b4\u0003\u0002\u0002\u0002\u00b6\u00b7\u0003",
    "\u0002\u0002\u0002\u00b7\u00b5\u0003\u0002\u0002\u0002\u00b7\u00b8\u0003",
    "\u0002\u0002\u0002\u00b8\u0013\u0003\u0002\u0002\u0002\u00b9\u00ba\u0005",
    "\u0016\f\u0002\u00ba\u00bb\u0005\u001a\u000e\u0002\u00bb\u0015\u0003",
    "\u0002\u0002\u0002\u00bc\u00bd\t\u0002\u0002\u0002\u00bd\u0017\u0003",
    "\u0002\u0002\u0002\u00be\u00c0\u0005\u0012\n\u0002\u00bf\u00be\u0003",
    "\u0002\u0002\u0002\u00bf\u00c0\u0003\u0002\u0002\u0002\u00c0\u00c1\u0003",
    "\u0002\u0002\u0002\u00c1\u00c9\u0005\u000e\b\u0002\u00c2\u00c6\u0007",
    "\u0005\u0002\u0002\u00c3\u00c5\u0005\f\u0007\u0002\u00c4\u00c3\u0003",
    "\u0002\u0002\u0002\u00c5\u00c8\u0003\u0002\u0002\u0002\u00c6\u00c4\u0003",
    "\u0002\u0002\u0002\u00c6\u00c7\u0003\u0002\u0002\u0002\u00c7\u00ca\u0003",
    "\u0002\u0002\u0002\u00c8\u00c6\u0003\u0002\u0002\u0002\u00c9\u00c2\u0003",
    "\u0002\u0002\u0002\u00c9\u00ca\u0003\u0002\u0002\u0002\u00ca\u00d6\u0003",
    "\u0002\u0002\u0002\u00cb\u00cd\u0005\u0012\n\u0002\u00cc\u00cb\u0003",
    "\u0002\u0002\u0002\u00cc\u00cd\u0003\u0002\u0002\u0002\u00cd\u00ce\u0003",
    "\u0002\u0002\u0002\u00ce\u00d2\u0005 \u0011\u0002\u00cf\u00d1\u0005",
    "\f\u0007\u0002\u00d0\u00cf\u0003\u0002\u0002\u0002\u00d1\u00d4\u0003",
    "\u0002\u0002\u0002\u00d2\u00d0\u0003\u0002\u0002\u0002\u00d2\u00d3\u0003",
    "\u0002\u0002\u0002\u00d3\u00d6\u0003\u0002\u0002\u0002\u00d4\u00d2\u0003",
    "\u0002\u0002\u0002\u00d5\u00bf\u0003\u0002\u0002\u0002\u00d5\u00cc\u0003",
    "\u0002\u0002\u0002\u00d6\u0019\u0003\u0002\u0002\u0002\u00d7\u00dd\u0005",
    "\u0018\r\u0002\u00d8\u00d9\u0005<\u001f\u0002\u00d9\u00da\u0005\u0018",
    "\r\u0002\u00da\u00dc\u0003\u0002\u0002\u0002\u00db\u00d8\u0003\u0002",
    "\u0002\u0002\u00dc\u00df\u0003\u0002\u0002\u0002\u00dd\u00db\u0003\u0002",
    "\u0002\u0002\u00dd\u00de\u0003\u0002\u0002\u0002\u00de\u001b\u0003\u0002",
    "\u0002\u0002\u00df\u00dd\u0003\u0002\u0002\u0002\u00e0\u00e4\u0005*",
    "\u0016\u0002\u00e1\u00e4\u0005$\u0013\u0002\u00e2\u00e4\u0005,\u0017",
    "\u0002\u00e3\u00e0\u0003\u0002\u0002\u0002\u00e3\u00e1\u0003\u0002\u0002",
    "\u0002\u00e3\u00e2\u0003\u0002\u0002\u0002\u00e4\u001d\u0003\u0002\u0002",
    "\u0002\u00e5\u00eb\u00054\u001b\u0002\u00e6\u00eb\u0005.\u0018\u0002",
    "\u00e7\u00eb\u00050\u0019\u0002\u00e8\u00eb\u0005*\u0016\u0002\u00e9",
    "\u00eb\u0005,\u0017\u0002\u00ea\u00e5\u0003\u0002\u0002\u0002\u00ea",
    "\u00e6\u0003\u0002\u0002\u0002\u00ea\u00e7\u0003\u0002\u0002\u0002\u00ea",
    "\u00e8\u0003\u0002\u0002\u0002\u00ea\u00e9\u0003\u0002\u0002\u0002\u00eb",
    "\u001f\u0003\u0002\u0002\u0002\u00ec\u00f1\u00054\u001b\u0002\u00ed",
    "\u00f1\u0005.\u0018\u0002\u00ee\u00f1\u00050\u0019\u0002\u00ef\u00f1",
    "\u0005\u001c\u000f\u0002\u00f0\u00ec\u0003\u0002\u0002\u0002\u00f0\u00ed",
    "\u0003\u0002\u0002\u0002\u00f0\u00ee\u0003\u0002\u0002\u0002\u00f0\u00ef",
    "\u0003\u0002\u0002\u0002\u00f1!\u0003\u0002\u0002\u0002\u00f2\u00f4",
    "\t\u0003\u0002\u0002\u00f3\u00f5\t\u0004\u0002\u0002\u00f4\u00f3\u0003",
    "\u0002\u0002\u0002\u00f4\u00f5\u0003\u0002\u0002\u0002\u00f5\u00fb\u0003",
    "\u0002\u0002\u0002\u00f6\u00f8\t\u0004\u0002\u0002\u00f7\u00f9\t\u0003",
    "\u0002\u0002\u00f8\u00f7\u0003\u0002\u0002\u0002\u00f8\u00f9\u0003\u0002",
    "\u0002\u0002\u00f9\u00fb\u0003\u0002\u0002\u0002\u00fa\u00f2\u0003\u0002",
    "\u0002\u0002\u00fa\u00f6\u0003\u0002\u0002\u0002\u00fb#\u0003\u0002",
    "\u0002\u0002\u00fc\u00fe\u0005\"\u0012\u0002\u00fd\u00fc\u0003\u0002",
    "\u0002\u0002\u00fd\u00fe\u0003\u0002\u0002\u0002\u00fe\u00ff\u0003\u0002",
    "\u0002\u0002\u00ff\u0100\u00056\u001c\u0002\u0100%\u0003\u0002\u0002",
    "\u0002\u0101\u0102\t\u0005\u0002\u0002\u0102\'\u0003\u0002\u0002\u0002",
    "\u0103\u0104\t\u0006\u0002\u0002\u0104)\u0003\u0002\u0002\u0002\u0105",
    "\u0107\u0005\"\u0012\u0002\u0106\u0105\u0003\u0002\u0002\u0002\u0106",
    "\u0107\u0003\u0002\u0002\u0002\u0107\u0108\u0003\u0002\u0002\u0002\u0108",
    "\u0109\u00058\u001d\u0002\u0109+\u0003\u0002\u0002\u0002\u010a\u010c",
    "\u0005\"\u0012\u0002\u010b\u010a\u0003\u0002\u0002\u0002\u010b\u010c",
    "\u0003\u0002\u0002\u0002\u010c\u010d\u0003\u0002\u0002\u0002\u010d\u010e",
    "\u0005:\u001e\u0002\u010e-\u0003\u0002\u0002\u0002\u010f\u0110\t\u0007",
    "\u0002\u0002\u0110/\u0003\u0002\u0002\u0002\u0111\u0112\t\b\u0002\u0002",
    "\u01121\u0003\u0002\u0002\u0002\u0113\u0114\t\t\u0002\u0002\u01143\u0003",
    "\u0002\u0002\u0002\u0115\u0116\t\n\u0002\u0002\u01165\u0003\u0002\u0002",
    "\u0002\u0117\u0118\t\u000b\u0002\u0002\u01187\u0003\u0002\u0002\u0002",
    "\u0119\u011a\t\f\u0002\u0002\u011a9\u0003\u0002\u0002\u0002\u011b\u011c",
    "\t\r\u0002\u0002\u011c;\u0003\u0002\u0002\u0002\u011d\u011e\t\u000e",
    "\u0002\u0002\u011e=\u0003\u0002\u0002\u0002,CGMUY\\ahlrx|~\u0081\u0088",
    "\u008c\u0093\u0097\u009c\u009f\u00a2\u00a7\u00ab\u00af\u00b2\u00b7\u00bf",
    "\u00c6\u00c9\u00cc\u00d2\u00d5\u00dd\u00e3\u00ea\u00f0\u00f4\u00f8\u00fa",
    "\u00fd\u0106\u010b"].join("");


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

var ruleNames =  [ "sentences", "sentence", "restrictedSentence", "freeAgentConstituent", 
                   "constituent", "modifierClause", "subordinateClause", 
                   "transitiveVerb", "quantity", "preposition", "prepParticle", 
                   "nounPhrase", "prepPhrase", "contentWord", "nonVerbWord", 
                   "expandedWord", "contentParticles", "baseVerb", "verbMarker", 
                   "verbModifier", "baseNoun", "baseModifier", "relativeQuantity", 
                   "nominalQuantity", "postposition", "pronoun", "rawVerbs", 
                   "rawNouns", "rawModifiers", "connector" ];

function HisyeoParser (input) {
	antlr4.Parser.call(this, input);
    this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
    this.ruleNames = ruleNames;
    this.literalNames = literalNames;
    this.symbolicNames = symbolicNames;
    return this;
}

HisyeoParser.prototype = Object.create(antlr4.Parser.prototype);
HisyeoParser.prototype.constructor = HisyeoParser;

Object.defineProperty(HisyeoParser.prototype, "atn", {
	get : function() {
		return atn;
	}
});

HisyeoParser.EOF = antlr4.Token.EOF;
HisyeoParser.WS = 1;
HisyeoParser.ProperNoun = 2;
HisyeoParser.Comma = 3;
HisyeoParser.Colon = 4;
HisyeoParser.Period = 5;
HisyeoParser.Outo = 6;
HisyeoParser.Okulo = 7;
HisyeoParser.Oudi = 8;
HisyeoParser.Okot = 9;
HisyeoParser.Oksios = 10;
HisyeoParser.Oklumun = 11;
HisyeoParser.Oksun = 12;
HisyeoParser.Ogolol = 13;
HisyeoParser.Ogoge = 14;
HisyeoParser.Ocuo = 15;
HisyeoParser.Otos = 16;
HisyeoParser.Okoxu = 17;
HisyeoParser.Ostok = 18;
HisyeoParser.Odigon = 19;
HisyeoParser.Osyen = 20;
HisyeoParser.Ozuul = 21;
HisyeoParser.Oboki = 22;
HisyeoParser.Obo = 23;
HisyeoParser.Obunyun = 24;
HisyeoParser.Obulu = 25;
HisyeoParser.Ofek = 26;
HisyeoParser.Ofine = 27;
HisyeoParser.Omulto = 28;
HisyeoParser.Onkuol = 29;
HisyeoParser.Ono = 30;
HisyeoParser.Onkonu = 31;
HisyeoParser.Oncemon = 32;
HisyeoParser.Ondo = 33;
HisyeoParser.Ongolo = 34;
HisyeoParser.Ohel = 35;
HisyeoParser.Oitun = 36;
HisyeoParser.Onwoni = 37;
HisyeoParser.Otsotot = 38;
HisyeoParser.Onfibi = 39;
HisyeoParser.Osole = 40;
HisyeoParser.Oltu = 41;
HisyeoParser.Osti = 42;
HisyeoParser.Oldis = 43;
HisyeoParser.Ofo = 44;
HisyeoParser.Ozil = 45;
HisyeoParser.Odon = 46;
HisyeoParser.Obok = 47;
HisyeoParser.Oni = 48;
HisyeoParser.Et = 49;
HisyeoParser.Eson = 50;
HisyeoParser.Onton = 51;
HisyeoParser.Onsu = 52;
HisyeoParser.Eswen = 53;
HisyeoParser.Ole = 54;
HisyeoParser.Eloi = 55;
HisyeoParser.En = 56;
HisyeoParser.Eleke = 57;
HisyeoParser.Eo = 58;
HisyeoParser.Etso = 59;
HisyeoParser.Elentet = 60;
HisyeoParser.Elfu = 61;
HisyeoParser.Ebol = 62;
HisyeoParser.Eme = 63;
HisyeoParser.Efun = 64;
HisyeoParser.Itihos = 65;
HisyeoParser.Enbukun = 66;
HisyeoParser.Enkomon = 67;
HisyeoParser.Eleo = 68;
HisyeoParser.Isbulyol = 69;
HisyeoParser.Eto = 70;
HisyeoParser.Iciwu = 71;
HisyeoParser.Icwon = 72;
HisyeoParser.Istihol = 73;
HisyeoParser.Iwote = 74;
HisyeoParser.Isenso = 75;
HisyeoParser.Infultin = 76;
HisyeoParser.Isbonxu = 77;
HisyeoParser.Isko = 78;
HisyeoParser.Ixolo = 79;
HisyeoParser.Imon = 80;
HisyeoParser.Ibudu = 81;
HisyeoParser.Isibo = 82;
HisyeoParser.Ibuwe = 83;
HisyeoParser.Ilik = 84;
HisyeoParser.In = 85;
HisyeoParser.Ibole = 86;
HisyeoParser.Uklo = 87;
HisyeoParser.Usundul = 88;
HisyeoParser.Inboli = 89;
HisyeoParser.Uskifo = 90;
HisyeoParser.Ubolni = 91;
HisyeoParser.Ile = 92;
HisyeoParser.Ilxizuk = 93;
HisyeoParser.Umo = 94;
HisyeoParser.Ubenus = 95;
HisyeoParser.Ufulit = 96;
HisyeoParser.Undofol = 97;
HisyeoParser.Unbol = 98;
HisyeoParser.Uyo = 99;
HisyeoParser.Ulyo = 100;
HisyeoParser.Unon = 101;
HisyeoParser.U = 102;
HisyeoParser.Unbu = 103;
HisyeoParser.Usen = 104;
HisyeoParser.Ucumi = 105;
HisyeoParser.Usowo = 106;
HisyeoParser.Utok = 107;
HisyeoParser.Umomi = 108;
HisyeoParser.Usmon = 109;
HisyeoParser.Uslek = 110;
HisyeoParser.Unidu = 111;
HisyeoParser.Un = 112;
HisyeoParser.Unhilun = 113;
HisyeoParser.Uncoi = 114;
HisyeoParser.Ulkefi = 115;
HisyeoParser.Ulgukin = 116;
HisyeoParser.Ulonfu = 117;
HisyeoParser.Ulogun = 118;
HisyeoParser.Unfuno = 119;
HisyeoParser.Hokiki = 120;
HisyeoParser.Ulzo = 121;
HisyeoParser.Hoi = 122;
HisyeoParser.Hokoli = 123;
HisyeoParser.Hokuxi = 124;
HisyeoParser.Hosoun = 125;
HisyeoParser.Hoxobe = 126;
HisyeoParser.Hobiyo = 127;
HisyeoParser.Homus = 128;
HisyeoParser.Hondon = 129;
HisyeoParser.Hoos = 130;
HisyeoParser.Hosin = 131;
HisyeoParser.Hondot = 132;
HisyeoParser.Hofo = 133;
HisyeoParser.Hoktun = 134;
HisyeoParser.Hofezi = 135;
HisyeoParser.Hon = 136;
HisyeoParser.Honcou = 137;
HisyeoParser.Holuk = 138;
HisyeoParser.Holmo = 139;
HisyeoParser.Hodoku = 140;
HisyeoParser.Hefin = 141;
HisyeoParser.Henonde = 142;
HisyeoParser.Honyo = 143;
HisyeoParser.Helgo = 144;
HisyeoParser.Helxun = 145;
HisyeoParser.Henelo = 146;
HisyeoParser.Hitsu = 147;
HisyeoParser.Hitnodet = 148;
HisyeoParser.Hismo = 149;
HisyeoParser.Hizon = 150;
HisyeoParser.Hunzidu = 151;
HisyeoParser.Huluko = 152;
HisyeoParser.Huunhu = 153;
HisyeoParser.Huke = 154;
HisyeoParser.Hukun = 155;
HisyeoParser.Husku = 156;
HisyeoParser.Hustun = 157;
HisyeoParser.Hudul = 158;
HisyeoParser.Hunsik = 159;
HisyeoParser.Huzon = 160;
HisyeoParser.Hunsuon = 161;
HisyeoParser.Hiyoli = 162;
HisyeoParser.Huwuncul = 163;
HisyeoParser.Huwu = 164;
HisyeoParser.Hiskunco = 165;
HisyeoParser.Hiklihos = 166;
HisyeoParser.Hulodek = 167;
HisyeoParser.Hulu = 168;
HisyeoParser.Kocko = 169;
HisyeoParser.Kon = 170;
HisyeoParser.Kotilmok = 171;
HisyeoParser.Kobut = 172;
HisyeoParser.Kotonhon = 173;
HisyeoParser.Konxo = 174;
HisyeoParser.Ko = 175;
HisyeoParser.Kontol = 176;
HisyeoParser.Koi = 177;
HisyeoParser.Konbokbo = 178;
HisyeoParser.Konwo = 179;
HisyeoParser.Koto = 180;
HisyeoParser.Kolowu = 181;
HisyeoParser.Kokoku = 182;
HisyeoParser.Kos = 183;
HisyeoParser.Koson = 184;
HisyeoParser.Kotfusu = 185;
HisyeoParser.Koxente = 186;
HisyeoParser.Kotikol = 187;
HisyeoParser.Konen = 188;
HisyeoParser.Komu = 189;
HisyeoParser.Kodus = 190;
HisyeoParser.Kondodu = 191;
HisyeoParser.Kontesto = 192;
HisyeoParser.Kondonse = 193;
HisyeoParser.Kolmudul = 194;
HisyeoParser.Kosmo = 195;
HisyeoParser.Konyec = 196;
HisyeoParser.Konbo = 197;
HisyeoParser.Kelo = 198;
HisyeoParser.Ke = 199;
HisyeoParser.Keskin = 200;
HisyeoParser.Kexik = 201;
HisyeoParser.Kelos = 202;
HisyeoParser.Kiungo = 203;
HisyeoParser.Kistose = 204;
HisyeoParser.Kikolo = 205;
HisyeoParser.Kioso = 206;
HisyeoParser.Kiluku = 207;
HisyeoParser.Kisko = 208;
HisyeoParser.Kinoxi = 209;
HisyeoParser.Kino = 210;
HisyeoParser.Kiso = 211;
HisyeoParser.Kinse = 212;
HisyeoParser.Kuunme = 213;
HisyeoParser.Kinyosel = 214;
HisyeoParser.Kinlik = 215;
HisyeoParser.Kildo = 216;
HisyeoParser.Kiyo = 217;
HisyeoParser.Kut = 218;
HisyeoParser.Kutin = 219;
HisyeoParser.Kududo = 220;
HisyeoParser.Kukwon = 221;
HisyeoParser.Kuon = 222;
HisyeoParser.Kuocyo = 223;
HisyeoParser.Kuu = 224;
HisyeoParser.Kuonlon = 225;
HisyeoParser.Kukmut = 226;
HisyeoParser.Kusowi = 227;
HisyeoParser.Kunonti = 228;
HisyeoParser.Kuzou = 229;
HisyeoParser.Kudu = 230;
HisyeoParser.Kumun = 231;
HisyeoParser.Kuoxi = 232;
HisyeoParser.Kunhiun = 233;
HisyeoParser.Kuncien = 234;
HisyeoParser.Kungiyo = 235;
HisyeoParser.Kunbi = 236;
HisyeoParser.Kuldu = 237;
HisyeoParser.Gosil = 238;
HisyeoParser.Gos = 239;
HisyeoParser.Kulunun = 240;
HisyeoParser.Gomi = 241;
HisyeoParser.Kuyo = 242;
HisyeoParser.Goniso = 243;
HisyeoParser.Gonbu = 244;
HisyeoParser.Gonzil = 245;
HisyeoParser.Gongoxi = 246;
HisyeoParser.Golo = 247;
HisyeoParser.Golfon = 248;
HisyeoParser.Golbinus = 249;
HisyeoParser.Golun = 250;
HisyeoParser.Go = 251;
HisyeoParser.Gocidon = 252;
HisyeoParser.Gonyumon = 253;
HisyeoParser.Gowo = 254;
HisyeoParser.Goyu = 255;
HisyeoParser.Gemolen = 256;
HisyeoParser.Goluo = 257;
HisyeoParser.Gelmis = 258;
HisyeoParser.Gitno = 259;
HisyeoParser.Geko = 260;
HisyeoParser.Gion = 261;
HisyeoParser.Gik = 262;
HisyeoParser.Gito = 263;
HisyeoParser.Gubuyo = 264;
HisyeoParser.Gisgul = 265;
HisyeoParser.Gufis = 266;
HisyeoParser.Gueyu = 267;
HisyeoParser.Guexo = 268;
HisyeoParser.Gundole = 269;
HisyeoParser.Gudolo = 270;
HisyeoParser.Guso = 271;
HisyeoParser.Gunokol = 272;
HisyeoParser.Gumi = 273;
HisyeoParser.Guwolo = 274;
HisyeoParser.Gufoxe = 275;
HisyeoParser.Gufio = 276;
HisyeoParser.Gulu = 277;
HisyeoParser.Tou = 278;
HisyeoParser.Gulobi = 279;
HisyeoParser.Totsi = 280;
HisyeoParser.Touyen = 281;
HisyeoParser.Tohilok = 282;
HisyeoParser.Toswil = 283;
HisyeoParser.Toliyo = 284;
HisyeoParser.Towe = 285;
HisyeoParser.Tonbokcut = 286;
HisyeoParser.Tolen = 287;
HisyeoParser.Toliko = 288;
HisyeoParser.Tolxeto = 289;
HisyeoParser.To = 290;
HisyeoParser.Tocit = 291;
HisyeoParser.Toncoi = 292;
HisyeoParser.Tomos = 293;
HisyeoParser.Tolki = 294;
HisyeoParser.Toxutsi = 295;
HisyeoParser.Tenkin = 296;
HisyeoParser.Tetek = 297;
HisyeoParser.Tigoyo = 298;
HisyeoParser.Telo = 299;
HisyeoParser.Tifulci = 300;
HisyeoParser.Tonko = 301;
HisyeoParser.Tiu = 302;
HisyeoParser.Til = 303;
HisyeoParser.Tiku = 304;
HisyeoParser.Tukwos = 305;
HisyeoParser.Tikel = 306;
HisyeoParser.Tixo = 307;
HisyeoParser.Tubo = 308;
HisyeoParser.Titon = 309;
HisyeoParser.Timiok = 310;
HisyeoParser.Tuluti = 311;
HisyeoParser.Tuek = 312;
HisyeoParser.Tulkolyun = 313;
HisyeoParser.Tut = 314;
HisyeoParser.Tundu = 315;
HisyeoParser.Tuu = 316;
HisyeoParser.Tulokon = 317;
HisyeoParser.Tulono = 318;
HisyeoParser.Cok = 319;
HisyeoParser.Comen = 320;
HisyeoParser.Cokwoli = 321;
HisyeoParser.Cokyen = 322;
HisyeoParser.Conoi = 323;
HisyeoParser.Cosni = 324;
HisyeoParser.Conwebo = 325;
HisyeoParser.Colot = 326;
HisyeoParser.Coufon = 327;
HisyeoParser.Conzodo = 328;
HisyeoParser.Cot = 329;
HisyeoParser.Counton = 330;
HisyeoParser.Cocko = 331;
HisyeoParser.Comel = 332;
HisyeoParser.Conkok = 333;
HisyeoParser.Centik = 334;
HisyeoParser.Ceo = 335;
HisyeoParser.Cenci = 336;
HisyeoParser.Cenbo = 337;
HisyeoParser.Cen = 338;
HisyeoParser.Cixin = 339;
HisyeoParser.Cihou = 340;
HisyeoParser.Cifu = 341;
HisyeoParser.Cizi = 342;
HisyeoParser.Cifulo = 343;
HisyeoParser.Cino = 344;
HisyeoParser.Cingi = 345;
HisyeoParser.Cinobu = 346;
HisyeoParser.Ciwindi = 347;
HisyeoParser.Cies = 348;
HisyeoParser.Ci = 349;
HisyeoParser.Cienxin = 350;
HisyeoParser.Cihun = 351;
HisyeoParser.Cikinil = 352;
HisyeoParser.Cibon = 353;
HisyeoParser.Cigilsu = 354;
HisyeoParser.Citse = 355;
HisyeoParser.Cinzon = 356;
HisyeoParser.Cinli = 357;
HisyeoParser.Cuskido = 358;
HisyeoParser.Cukto = 359;
HisyeoParser.Cunliu = 360;
HisyeoParser.Cuncion = 361;
HisyeoParser.Cuonwun = 362;
HisyeoParser.Cunyu = 363;
HisyeoParser.Cutne = 364;
HisyeoParser.Culono = 365;
HisyeoParser.Cuti = 366;
HisyeoParser.Cui = 367;
HisyeoParser.Cubu = 368;
HisyeoParser.Cuxien = 369;
HisyeoParser.Cudo = 370;
HisyeoParser.Cufo = 371;
HisyeoParser.Cunfu = 372;
HisyeoParser.Cungo = 373;
HisyeoParser.Cundol = 374;
HisyeoParser.Culosun = 375;
HisyeoParser.Sokofu = 376;
HisyeoParser.Sohou = 377;
HisyeoParser.Sokol = 378;
HisyeoParser.Culci = 379;
HisyeoParser.Sotnin = 380;
HisyeoParser.Culul = 381;
HisyeoParser.Soden = 382;
HisyeoParser.Sodolun = 383;
HisyeoParser.Socok = 384;
HisyeoParser.Sodilu = 385;
HisyeoParser.Sobole = 386;
HisyeoParser.Sobuni = 387;
HisyeoParser.Sobis = 388;
HisyeoParser.Sonkon = 389;
HisyeoParser.Somo = 390;
HisyeoParser.Sofin = 391;
HisyeoParser.Sonti = 392;
HisyeoParser.Solilo = 393;
HisyeoParser.Solwoc = 394;
HisyeoParser.Sotun = 395;
HisyeoParser.Sonsus = 396;
HisyeoParser.Sohouk = 397;
HisyeoParser.Sobo = 398;
HisyeoParser.Solu = 399;
HisyeoParser.Ses = 400;
HisyeoParser.Sondonos = 401;
HisyeoParser.Soltustik = 402;
HisyeoParser.Senwic = 403;
HisyeoParser.Seki = 404;
HisyeoParser.Seloho = 405;
HisyeoParser.Sedu = 406;
HisyeoParser.Semoi = 407;
HisyeoParser.Sekiton = 408;
HisyeoParser.Selbo = 409;
HisyeoParser.Siskin = 410;
HisyeoParser.Senzo = 411;
HisyeoParser.Sel = 412;
HisyeoParser.Sityo = 413;
HisyeoParser.Si = 414;
HisyeoParser.Siokbi = 415;
HisyeoParser.Sieto = 416;
HisyeoParser.Sinsi = 417;
HisyeoParser.Sikot = 418;
HisyeoParser.Siufo = 419;
HisyeoParser.Sinexis = 420;
HisyeoParser.Sintokmo = 421;
HisyeoParser.Sikin = 422;
HisyeoParser.Suhot = 423;
HisyeoParser.Sukyunik = 424;
HisyeoParser.Sufoun = 425;
HisyeoParser.Sumon = 426;
HisyeoParser.Sundibot = 427;
HisyeoParser.Sunbulno = 428;
HisyeoParser.Sunyotni = 429;
HisyeoParser.Suit = 430;
HisyeoParser.Sutuo = 431;
HisyeoParser.Suoxic = 432;
HisyeoParser.Suson = 433;
HisyeoParser.Xoinbo = 434;
HisyeoParser.Subol = 435;
HisyeoParser.Xohofec = 436;
HisyeoParser.Sunbidu = 437;
HisyeoParser.Suko = 438;
HisyeoParser.Sun = 439;
HisyeoParser.Xofo = 440;
HisyeoParser.Xokulu = 441;
HisyeoParser.Xobo = 442;
HisyeoParser.Xontun = 443;
HisyeoParser.Xobek = 444;
HisyeoParser.Xokon = 445;
HisyeoParser.Xonluk = 446;
HisyeoParser.Xoboi = 447;
HisyeoParser.Xomutlo = 448;
HisyeoParser.Xe = 449;
HisyeoParser.Xowose = 450;
HisyeoParser.Xolu = 451;
HisyeoParser.Xecinoc = 452;
HisyeoParser.Xolxili = 453;
HisyeoParser.Xemetsen = 454;
HisyeoParser.Xon = 455;
HisyeoParser.Xeti = 456;
HisyeoParser.Xefizec = 457;
HisyeoParser.Xingo = 458;
HisyeoParser.Xifon = 459;
HisyeoParser.Xentil = 460;
HisyeoParser.Xiufu = 461;
HisyeoParser.Xiulo = 462;
HisyeoParser.Xiko = 463;
HisyeoParser.Xidetli = 464;
HisyeoParser.Xixulko = 465;
HisyeoParser.Xisu = 466;
HisyeoParser.Ximol = 467;
HisyeoParser.Xincuon = 468;
HisyeoParser.Ximu = 469;
HisyeoParser.Xulmindo = 470;
HisyeoParser.Xiwon = 471;
HisyeoParser.Xiyocu = 472;
HisyeoParser.Xuto = 473;
HisyeoParser.Xuk = 474;
HisyeoParser.Xusten = 475;
HisyeoParser.Doi = 476;
HisyeoParser.Xunyu = 477;
HisyeoParser.Xuxok = 478;
HisyeoParser.Doinbi = 479;
HisyeoParser.Doho = 480;
HisyeoParser.Dohil = 481;
HisyeoParser.Doicel = 482;
HisyeoParser.Dokdogo = 483;
HisyeoParser.Dodou = 484;
HisyeoParser.Doknu = 485;
HisyeoParser.Dondun = 486;
HisyeoParser.Dokcon = 487;
HisyeoParser.Donus = 488;
HisyeoParser.Dode = 489;
HisyeoParser.Docui = 490;
HisyeoParser.Dostoc = 491;
HisyeoParser.Donuxin = 492;
HisyeoParser.Deku = 493;
HisyeoParser.Deko = 494;
HisyeoParser.Des = 495;
HisyeoParser.Den = 496;
HisyeoParser.Di = 497;
HisyeoParser.Dibo = 498;
HisyeoParser.Dizel = 499;
HisyeoParser.Detoi = 500;
HisyeoParser.Denemek = 501;
HisyeoParser.Dinci = 502;
HisyeoParser.Didozu = 503;
HisyeoParser.Dinzou = 504;
HisyeoParser.Diyonde = 505;
HisyeoParser.Duuhon = 506;
HisyeoParser.Dile = 507;
HisyeoParser.Dus = 508;
HisyeoParser.Dukwelit = 509;
HisyeoParser.Dumoko = 510;
HisyeoParser.Duwoni = 511;
HisyeoParser.Dui = 512;
HisyeoParser.Duuncit = 513;
HisyeoParser.Dusul = 514;
HisyeoParser.Dubono = 515;
HisyeoParser.Dustu = 516;
HisyeoParser.Dungo = 517;
HisyeoParser.Dundon = 518;
HisyeoParser.Zoso = 519;
HisyeoParser.Zomo = 520;
HisyeoParser.Zoston = 521;
HisyeoParser.Zomi = 522;
HisyeoParser.Zonubi = 523;
HisyeoParser.Zomuni = 524;
HisyeoParser.Zonwul = 525;
HisyeoParser.Zowo = 526;
HisyeoParser.Zohit = 527;
HisyeoParser.Zoi = 528;
HisyeoParser.Zoloni = 529;
HisyeoParser.Zohun = 530;
HisyeoParser.Zoli = 531;
HisyeoParser.Zogoc = 532;
HisyeoParser.Zotesto = 533;
HisyeoParser.Ze = 534;
HisyeoParser.Zelen = 535;
HisyeoParser.Zensi = 536;
HisyeoParser.Zesto = 537;
HisyeoParser.Zik = 538;
HisyeoParser.Zizime = 539;
HisyeoParser.Ziyon = 540;
HisyeoParser.Zigil = 541;
HisyeoParser.Zinkon = 542;
HisyeoParser.Zicou = 543;
HisyeoParser.Zixitu = 544;
HisyeoParser.Zingu = 545;
HisyeoParser.Ziziyo = 546;
HisyeoParser.Ziwit = 547;
HisyeoParser.Zuko = 548;
HisyeoParser.Zusbot = 549;
HisyeoParser.Zuwobu = 550;
HisyeoParser.Zilyois = 551;
HisyeoParser.Zungo = 552;
HisyeoParser.Zuto = 553;
HisyeoParser.Zuntulu = 554;
HisyeoParser.Zuhu = 555;
HisyeoParser.Zuyi = 556;
HisyeoParser.Boifon = 557;
HisyeoParser.Zunlo = 558;
HisyeoParser.Boit = 559;
HisyeoParser.Boholon = 560;
HisyeoParser.Bogo = 561;
HisyeoParser.Botuk = 562;
HisyeoParser.Bodi = 563;
HisyeoParser.Bostofis = 564;
HisyeoParser.Boxo = 565;
HisyeoParser.Boboun = 566;
HisyeoParser.Bono = 567;
HisyeoParser.Botyoto = 568;
HisyeoParser.Bonoxo = 569;
HisyeoParser.Bolimot = 570;
HisyeoParser.Bongosi = 571;
HisyeoParser.Bole = 572;
HisyeoParser.Boyok = 573;
HisyeoParser.Bomoge = 574;
HisyeoParser.Bokofoc = 575;
HisyeoParser.Bolce = 576;
HisyeoParser.Boklon = 577;
HisyeoParser.Bosol = 578;
HisyeoParser.Bonti = 579;
HisyeoParser.Bokbun = 580;
HisyeoParser.Bolute = 581;
HisyeoParser.Bolfele = 582;
HisyeoParser.Betido = 583;
HisyeoParser.Belisis = 584;
HisyeoParser.Besol = 585;
HisyeoParser.Belexu = 586;
HisyeoParser.Beudo = 587;
HisyeoParser.Beiku = 588;
HisyeoParser.Besu = 589;
HisyeoParser.Belete = 590;
HisyeoParser.Besnehot = 591;
HisyeoParser.Bindu = 592;
HisyeoParser.Bi = 593;
HisyeoParser.Binleo = 594;
HisyeoParser.Bitun = 595;
HisyeoParser.Bioli = 596;
HisyeoParser.Bilit = 597;
HisyeoParser.Bikonte = 598;
HisyeoParser.Biomu = 599;
HisyeoParser.Bicuon = 600;
HisyeoParser.Biek = 601;
HisyeoParser.Bit = 602;
HisyeoParser.Bisu = 603;
HisyeoParser.Bine = 604;
HisyeoParser.Bibok = 605;
HisyeoParser.Binhun = 606;
HisyeoParser.Binton = 607;
HisyeoParser.Buku = 608;
HisyeoParser.Bucono = 609;
HisyeoParser.Buswelin = 610;
HisyeoParser.Buswen = 611;
HisyeoParser.Bunxin = 612;
HisyeoParser.Buyencok = 613;
HisyeoParser.Bundu = 614;
HisyeoParser.Bugot = 615;
HisyeoParser.Buihi = 616;
HisyeoParser.Busin = 617;
HisyeoParser.Buslu = 618;
HisyeoParser.Budogo = 619;
HisyeoParser.Budiko = 620;
HisyeoParser.Buzok = 621;
HisyeoParser.Bumi = 622;
HisyeoParser.Buntut = 623;
HisyeoParser.Bunduki = 624;
HisyeoParser.Fout = 625;
HisyeoParser.Bulo = 626;
HisyeoParser.Fohoso = 627;
HisyeoParser.Bulusi = 628;
HisyeoParser.Fos = 629;
HisyeoParser.Bemon = 630;
HisyeoParser.Bilus = 631;
HisyeoParser.But = 632;
HisyeoParser.Fonolon = 633;
HisyeoParser.Foxo = 634;
HisyeoParser.Fonmot = 635;
HisyeoParser.Fonxin = 636;
HisyeoParser.Folo = 637;
HisyeoParser.Foko = 638;
HisyeoParser.Fohon = 639;
HisyeoParser.Fogicin = 640;
HisyeoParser.Fodoloc = 641;
HisyeoParser.Folni = 642;
HisyeoParser.Fonfuk = 643;
HisyeoParser.Folun = 644;
HisyeoParser.Fecko = 645;
HisyeoParser.Fikwun = 646;
HisyeoParser.Felkono = 647;
HisyeoParser.Felcin = 648;
HisyeoParser.Fenuo = 649;
HisyeoParser.Fildonbun = 650;
HisyeoParser.Fiectu = 651;
HisyeoParser.Fisun = 652;
HisyeoParser.Fitikos = 653;
HisyeoParser.Fiyuxit = 654;
HisyeoParser.Fimosyos = 655;
HisyeoParser.Ficwo = 656;
HisyeoParser.Filo = 657;
HisyeoParser.Fizi = 658;
HisyeoParser.Fui = 659;
HisyeoParser.Fiyen = 660;
HisyeoParser.Fun = 661;
HisyeoParser.Funsut = 662;
HisyeoParser.Fulkoi = 663;
HisyeoParser.Funlit = 664;
HisyeoParser.Futsun = 665;
HisyeoParser.Fuongok = 666;
HisyeoParser.Fukuxi = 667;
HisyeoParser.Fuus = 668;
HisyeoParser.Fuxubin = 669;
HisyeoParser.Funbetsi = 670;
HisyeoParser.Funlok = 671;
HisyeoParser.Fiki = 672;
HisyeoParser.Mokon = 673;
HisyeoParser.Funbo = 674;
HisyeoParser.Motuo = 675;
HisyeoParser.Moskul = 676;
HisyeoParser.Mocko = 677;
HisyeoParser.Mozulis = 678;
HisyeoParser.Moziko = 679;
HisyeoParser.Motsi = 680;
HisyeoParser.Mozun = 681;
HisyeoParser.Monodo = 682;
HisyeoParser.Momoki = 683;
HisyeoParser.Moxo = 684;
HisyeoParser.Montuksol = 685;
HisyeoParser.Mongo = 686;
HisyeoParser.Moi = 687;
HisyeoParser.Mokofo = 688;
HisyeoParser.Moto = 689;
HisyeoParser.Mokwon = 690;
HisyeoParser.Motowo = 691;
HisyeoParser.Motifo = 692;
HisyeoParser.Mocibo = 693;
HisyeoParser.Motsile = 694;
HisyeoParser.Mofi = 695;
HisyeoParser.Moniso = 696;
HisyeoParser.Mefus = 697;
HisyeoParser.Metlios = 698;
HisyeoParser.Meduson = 699;
HisyeoParser.Monbili = 700;
HisyeoParser.Menyuu = 701;
HisyeoParser.Menus = 702;
HisyeoParser.Mixofo = 703;
HisyeoParser.Meloc = 704;
HisyeoParser.Misli = 705;
HisyeoParser.Minyoto = 706;
HisyeoParser.Minyo = 707;
HisyeoParser.Miou = 708;
HisyeoParser.Mikdol = 709;
HisyeoParser.Miebil = 710;
HisyeoParser.Miteten = 711;
HisyeoParser.Mitmo = 712;
HisyeoParser.Micin = 713;
HisyeoParser.Miencok = 714;
HisyeoParser.Mile = 715;
HisyeoParser.Mihuon = 716;
HisyeoParser.Muilo = 717;
HisyeoParser.Mistu = 718;
HisyeoParser.Muni = 719;
HisyeoParser.Munyufo = 720;
HisyeoParser.Mutyu = 721;
HisyeoParser.Muun = 722;
HisyeoParser.Muesi = 723;
HisyeoParser.Mukonun = 724;
HisyeoParser.Mut = 725;
HisyeoParser.Muhoyon = 726;
HisyeoParser.Mukno = 727;
HisyeoParser.Mustokin = 728;
HisyeoParser.Muxi = 729;
HisyeoParser.Mufeu = 730;
HisyeoParser.Noi = 731;
HisyeoParser.Noo = 732;
HisyeoParser.Mulu = 733;
HisyeoParser.Nokdo = 734;
HisyeoParser.Muncu = 735;
HisyeoParser.Muncoti = 736;
HisyeoParser.Nouku = 737;
HisyeoParser.Nocido = 738;
HisyeoParser.Nozi = 739;
HisyeoParser.Non = 740;
HisyeoParser.Nomu = 741;
HisyeoParser.Noso = 742;
HisyeoParser.Nonku = 743;
HisyeoParser.Nodu = 744;
HisyeoParser.Noyo = 745;
HisyeoParser.Nonto = 746;
HisyeoParser.Neigin = 747;
HisyeoParser.No = 748;
HisyeoParser.Nokso = 749;
HisyeoParser.Noilu = 750;
HisyeoParser.Nec = 751;
HisyeoParser.Nexe = 752;
HisyeoParser.Nebu = 753;
HisyeoParser.Nendol = 754;
HisyeoParser.Nexodi = 755;
HisyeoParser.Neos = 756;
HisyeoParser.Nelo = 757;
HisyeoParser.Ni = 758;
HisyeoParser.Nenko = 759;
HisyeoParser.Nicu = 760;
HisyeoParser.Nikful = 761;
HisyeoParser.Niswi = 762;
HisyeoParser.Niwos = 763;
HisyeoParser.Nixin = 764;
HisyeoParser.Nilol = 765;
HisyeoParser.Nio = 766;
HisyeoParser.Niok = 767;
HisyeoParser.Niecni = 768;
HisyeoParser.Nimu = 769;
HisyeoParser.Nubuso = 770;
HisyeoParser.Nucoto = 771;
HisyeoParser.Nukulo = 772;
HisyeoParser.Niltugu = 773;
HisyeoParser.Nungo = 774;
HisyeoParser.Numuno = 775;
HisyeoParser.Nulto = 776;
HisyeoParser.Nuluhu = 777;
HisyeoParser.Wohi = 778;
HisyeoParser.Nuyo = 779;
HisyeoParser.Wokut = 780;
HisyeoParser.Nus = 781;
HisyeoParser.Nulun = 782;
HisyeoParser.Wodino = 783;
HisyeoParser.Wokto = 784;
HisyeoParser.Wofok = 785;
HisyeoParser.Wonkuk = 786;
HisyeoParser.Wobi = 787;
HisyeoParser.Woyu = 788;
HisyeoParser.Woloko = 789;
HisyeoParser.Wedo = 790;
HisyeoParser.Wowoe = 791;
HisyeoParser.Weilun = 792;
HisyeoParser.Welto = 793;
HisyeoParser.Wolik = 794;
HisyeoParser.Weko = 795;
HisyeoParser.Wetodu = 796;
HisyeoParser.Wekeso = 797;
HisyeoParser.Wexon = 798;
HisyeoParser.Wikse = 799;
HisyeoParser.Winit = 800;
HisyeoParser.Wetu = 801;
HisyeoParser.Wixonu = 802;
HisyeoParser.Wixes = 803;
HisyeoParser.Wibolo = 804;
HisyeoParser.Wili = 805;
HisyeoParser.Weloi = 806;
HisyeoParser.Wuitsi = 807;
HisyeoParser.Wuktomu = 808;
HisyeoParser.Wuto = 809;
HisyeoParser.Wutun = 810;
HisyeoParser.Wik = 811;
HisyeoParser.Wiluwo = 812;
HisyeoParser.Wulus = 813;
HisyeoParser.Wuot = 814;
HisyeoParser.Losol = 815;
HisyeoParser.Lohot = 816;
HisyeoParser.Lozido = 817;
HisyeoParser.Lobotol = 818;
HisyeoParser.Longi = 819;
HisyeoParser.Lozo = 820;
HisyeoParser.Lon = 821;
HisyeoParser.Loicok = 822;
HisyeoParser.Lono = 823;
HisyeoParser.Lotfen = 824;
HisyeoParser.Lolu = 825;
HisyeoParser.Londuluk = 826;
HisyeoParser.Lozic = 827;
HisyeoParser.Loc = 828;
HisyeoParser.Lonkin = 829;
HisyeoParser.Leknek = 830;
HisyeoParser.Lexetko = 831;
HisyeoParser.Legefu = 832;
HisyeoParser.Lefotol = 833;
HisyeoParser.Lionxin = 834;
HisyeoParser.Lekin = 835;
HisyeoParser.Liun = 836;
HisyeoParser.Liubit = 837;
HisyeoParser.Li = 838;
HisyeoParser.Liule = 839;
HisyeoParser.Lis = 840;
HisyeoParser.Lito = 841;
HisyeoParser.Libu = 842;
HisyeoParser.Litiwe = 843;
HisyeoParser.Listo = 844;
HisyeoParser.Luhu = 845;
HisyeoParser.Limien = 846;
HisyeoParser.Lufono = 847;
HisyeoParser.Lismu = 848;
HisyeoParser.Luicu = 849;
HisyeoParser.Lunsol = 850;
HisyeoParser.Luok = 851;
HisyeoParser.Luko = 852;
HisyeoParser.Lucik = 853;
HisyeoParser.Lucku = 854;
HisyeoParser.Youmok = 855;
HisyeoParser.Youti = 856;
HisyeoParser.Yokuntik = 857;
HisyeoParser.Lunti = 858;
HisyeoParser.Yoskinyo = 859;
HisyeoParser.Yogo = 860;
HisyeoParser.Yosten = 861;
HisyeoParser.Yobe = 862;
HisyeoParser.Yodo = 863;
HisyeoParser.Yofuk = 864;
HisyeoParser.Youli = 865;
HisyeoParser.Yoldun = 866;
HisyeoParser.Yonlus = 867;
HisyeoParser.Youxin = 868;
HisyeoParser.Yok = 869;
HisyeoParser.Yocno = 870;
HisyeoParser.Yon = 871;
HisyeoParser.Ye = 872;
HisyeoParser.Yone = 873;
HisyeoParser.Yinyunci = 874;
HisyeoParser.Yinsuk = 875;
HisyeoParser.Yumon = 876;
HisyeoParser.Yundou = 877;
HisyeoParser.Yukwoi = 878;
HisyeoParser.Yunlon = 879;

HisyeoParser.RULE_sentences = 0;
HisyeoParser.RULE_sentence = 1;
HisyeoParser.RULE_restrictedSentence = 2;
HisyeoParser.RULE_freeAgentConstituent = 3;
HisyeoParser.RULE_constituent = 4;
HisyeoParser.RULE_modifierClause = 5;
HisyeoParser.RULE_subordinateClause = 6;
HisyeoParser.RULE_transitiveVerb = 7;
HisyeoParser.RULE_quantity = 8;
HisyeoParser.RULE_preposition = 9;
HisyeoParser.RULE_prepParticle = 10;
HisyeoParser.RULE_nounPhrase = 11;
HisyeoParser.RULE_prepPhrase = 12;
HisyeoParser.RULE_contentWord = 13;
HisyeoParser.RULE_nonVerbWord = 14;
HisyeoParser.RULE_expandedWord = 15;
HisyeoParser.RULE_contentParticles = 16;
HisyeoParser.RULE_baseVerb = 17;
HisyeoParser.RULE_verbMarker = 18;
HisyeoParser.RULE_verbModifier = 19;
HisyeoParser.RULE_baseNoun = 20;
HisyeoParser.RULE_baseModifier = 21;
HisyeoParser.RULE_relativeQuantity = 22;
HisyeoParser.RULE_nominalQuantity = 23;
HisyeoParser.RULE_postposition = 24;
HisyeoParser.RULE_pronoun = 25;
HisyeoParser.RULE_rawVerbs = 26;
HisyeoParser.RULE_rawNouns = 27;
HisyeoParser.RULE_rawModifiers = 28;
HisyeoParser.RULE_connector = 29;


function SentencesContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_sentences;
    return this;
}

SentencesContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
SentencesContext.prototype.constructor = SentencesContext;

SentencesContext.prototype.sentence = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(SentenceContext);
    } else {
        return this.getTypedRuleContext(SentenceContext,i);
    }
};

SentencesContext.prototype.Period = function(i) {
	if(i===undefined) {
		i = null;
	}
    if(i===null) {
        return this.getTokens(HisyeoParser.Period);
    } else {
        return this.getToken(HisyeoParser.Period, i);
    }
};


SentencesContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterSentences(this);
	}
};

SentencesContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitSentences(this);
	}
};

SentencesContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitSentences(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.SentencesContext = SentencesContext;

HisyeoParser.prototype.sentences = function() {

    var localctx = new SentencesContext(this, this._ctx, this.state);
    this.enterRule(localctx, 0, HisyeoParser.RULE_sentences);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 60;
        this.sentence();
        this.state = 65;
        this._errHandler.sync(this);
        var _alt = this._interp.adaptivePredict(this._input,0,this._ctx)
        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
            if(_alt===1) {
                this.state = 61;
                this.match(HisyeoParser.Period);
                this.state = 62;
                this.sentence(); 
            }
            this.state = 67;
            this._errHandler.sync(this);
            _alt = this._interp.adaptivePredict(this._input,0,this._ctx);
        }

        this.state = 69;
        this._errHandler.sync(this);
        _la = this._input.LA(1);
        if(_la===HisyeoParser.Period) {
            this.state = 68;
            this.match(HisyeoParser.Period);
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


function SentenceContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_sentence;
    return this;
}

SentenceContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
SentenceContext.prototype.constructor = SentenceContext;

SentenceContext.prototype.freeAgentConstituent = function() {
    return this.getTypedRuleContext(FreeAgentConstituentContext,0);
};

SentenceContext.prototype.constituent = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(ConstituentContext);
    } else {
        return this.getTypedRuleContext(ConstituentContext,i);
    }
};

SentenceContext.prototype.connector = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(ConnectorContext);
    } else {
        return this.getTypedRuleContext(ConnectorContext,i);
    }
};

SentenceContext.prototype.sentence = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(SentenceContext);
    } else {
        return this.getTypedRuleContext(SentenceContext,i);
    }
};

SentenceContext.prototype.postposition = function() {
    return this.getTypedRuleContext(PostpositionContext,0);
};

SentenceContext.prototype.restrictedSentence = function() {
    return this.getTypedRuleContext(RestrictedSentenceContext,0);
};

SentenceContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterSentence(this);
	}
};

SentenceContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitSentence(this);
	}
};

SentenceContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitSentence(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.SentenceContext = SentenceContext;

HisyeoParser.prototype.sentence = function() {

    var localctx = new SentenceContext(this, this._ctx, this.state);
    this.enterRule(localctx, 2, HisyeoParser.RULE_sentence);
    try {
        this.state = 90;
        this._errHandler.sync(this);
        var la_ = this._interp.adaptivePredict(this._input,5,this._ctx);
        switch(la_) {
        case 1:
            this.enterOuterAlt(localctx, 1);
            this.state = 71;
            this.freeAgentConstituent();
            this.state = 75;
            this._errHandler.sync(this);
            var _alt = this._interp.adaptivePredict(this._input,2,this._ctx)
            while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
                if(_alt===1) {
                    this.state = 72;
                    this.constituent(); 
                }
                this.state = 77;
                this._errHandler.sync(this);
                _alt = this._interp.adaptivePredict(this._input,2,this._ctx);
            }

            this.state = 83;
            this._errHandler.sync(this);
            var _alt = this._interp.adaptivePredict(this._input,3,this._ctx)
            while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
                if(_alt===1) {
                    this.state = 78;
                    this.connector();
                    this.state = 79;
                    this.sentence(); 
                }
                this.state = 85;
                this._errHandler.sync(this);
                _alt = this._interp.adaptivePredict(this._input,3,this._ctx);
            }

            this.state = 87;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,4,this._ctx);
            if(la_===1) {
                this.state = 86;
                this.postposition();

            }
            break;

        case 2:
            this.enterOuterAlt(localctx, 2);
            this.state = 89;
            this.restrictedSentence();
            break;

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


function RestrictedSentenceContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_restrictedSentence;
    return this;
}

RestrictedSentenceContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
RestrictedSentenceContext.prototype.constructor = RestrictedSentenceContext;

RestrictedSentenceContext.prototype.constituent = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(ConstituentContext);
    } else {
        return this.getTypedRuleContext(ConstituentContext,i);
    }
};

RestrictedSentenceContext.prototype.connector = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(ConnectorContext);
    } else {
        return this.getTypedRuleContext(ConnectorContext,i);
    }
};

RestrictedSentenceContext.prototype.sentence = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(SentenceContext);
    } else {
        return this.getTypedRuleContext(SentenceContext,i);
    }
};

RestrictedSentenceContext.prototype.postposition = function() {
    return this.getTypedRuleContext(PostpositionContext,0);
};

RestrictedSentenceContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterRestrictedSentence(this);
	}
};

RestrictedSentenceContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitRestrictedSentence(this);
	}
};

RestrictedSentenceContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitRestrictedSentence(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.RestrictedSentenceContext = RestrictedSentenceContext;

HisyeoParser.prototype.restrictedSentence = function() {

    var localctx = new RestrictedSentenceContext(this, this._ctx, this.state);
    this.enterRule(localctx, 4, HisyeoParser.RULE_restrictedSentence);
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 93; 
        this._errHandler.sync(this);
        var _alt = 1;
        do {
        	switch (_alt) {
        	case 1:
        		this.state = 92;
        		this.constituent();
        		break;
        	default:
        		throw new antlr4.error.NoViableAltException(this);
        	}
        	this.state = 95; 
        	this._errHandler.sync(this);
        	_alt = this._interp.adaptivePredict(this._input,6, this._ctx);
        } while ( _alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER );
        this.state = 102;
        this._errHandler.sync(this);
        var _alt = this._interp.adaptivePredict(this._input,7,this._ctx)
        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
            if(_alt===1) {
                this.state = 97;
                this.connector();
                this.state = 98;
                this.sentence(); 
            }
            this.state = 104;
            this._errHandler.sync(this);
            _alt = this._interp.adaptivePredict(this._input,7,this._ctx);
        }

        this.state = 106;
        this._errHandler.sync(this);
        var la_ = this._interp.adaptivePredict(this._input,8,this._ctx);
        if(la_===1) {
            this.state = 105;
            this.postposition();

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


function FreeAgentConstituentContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_freeAgentConstituent;
    return this;
}

FreeAgentConstituentContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
FreeAgentConstituentContext.prototype.constructor = FreeAgentConstituentContext;

FreeAgentConstituentContext.prototype.prepPhrase = function() {
    return this.getTypedRuleContext(PrepPhraseContext,0);
};

FreeAgentConstituentContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterFreeAgentConstituent(this);
	}
};

FreeAgentConstituentContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitFreeAgentConstituent(this);
	}
};

FreeAgentConstituentContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitFreeAgentConstituent(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.FreeAgentConstituentContext = FreeAgentConstituentContext;

HisyeoParser.prototype.freeAgentConstituent = function() {

    var localctx = new FreeAgentConstituentContext(this, this._ctx, this.state);
    this.enterRule(localctx, 6, HisyeoParser.RULE_freeAgentConstituent);
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 108;
        this.prepPhrase();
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


function ConstituentContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_constituent;
    return this;
}

ConstituentContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
ConstituentContext.prototype.constructor = ConstituentContext;

ConstituentContext.prototype.preposition = function() {
    return this.getTypedRuleContext(PrepositionContext,0);
};

ConstituentContext.prototype.transitiveVerb = function() {
    return this.getTypedRuleContext(TransitiveVerbContext,0);
};

ConstituentContext.prototype.verbMarker = function() {
    return this.getTypedRuleContext(VerbMarkerContext,0);
};

ConstituentContext.prototype.verbModifier = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(VerbModifierContext);
    } else {
        return this.getTypedRuleContext(VerbModifierContext,i);
    }
};

ConstituentContext.prototype.nounPhrase = function() {
    return this.getTypedRuleContext(NounPhraseContext,0);
};

ConstituentContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterConstituent(this);
	}
};

ConstituentContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitConstituent(this);
	}
};

ConstituentContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitConstituent(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.ConstituentContext = ConstituentContext;

HisyeoParser.prototype.constituent = function() {

    var localctx = new ConstituentContext(this, this._ctx, this.state);
    this.enterRule(localctx, 8, HisyeoParser.RULE_constituent);
    var _la = 0; // Token type
    try {
        this.state = 124;
        this._errHandler.sync(this);
        switch(this._input.LA(1)) {
        case HisyeoParser.Ofek:
        case HisyeoParser.Oldis:
        case HisyeoParser.Ole:
        case HisyeoParser.Ilik:
        case HisyeoParser.U:
        case HisyeoParser.Hoi:
        case HisyeoParser.Hon:
        case HisyeoParser.Gitno:
        case HisyeoParser.To:
        case HisyeoParser.Til:
        case HisyeoParser.Cihou:
        case HisyeoParser.Sun:
        case HisyeoParser.Den:
        case HisyeoParser.Bi:
        case HisyeoParser.Misli:
        case HisyeoParser.Mut:
        case HisyeoParser.Nenko:
        case HisyeoParser.Lon:
            this.enterOuterAlt(localctx, 1);
            this.state = 110;
            this.preposition();
            break;
        case HisyeoParser.Outo:
        case HisyeoParser.Okulo:
        case HisyeoParser.Okot:
        case HisyeoParser.Ogolol:
        case HisyeoParser.Obulu:
        case HisyeoParser.Onkuol:
        case HisyeoParser.Onkonu:
        case HisyeoParser.Oncemon:
        case HisyeoParser.Ondo:
        case HisyeoParser.Oitun:
        case HisyeoParser.Oni:
        case HisyeoParser.Onton:
        case HisyeoParser.Icwon:
        case HisyeoParser.Isko:
        case HisyeoParser.Imon:
        case HisyeoParser.In:
        case HisyeoParser.Uskifo:
        case HisyeoParser.Unon:
        case HisyeoParser.Uslek:
        case HisyeoParser.Unhilun:
        case HisyeoParser.Hobiyo:
        case HisyeoParser.Hofo:
        case HisyeoParser.Hodoku:
        case HisyeoParser.Hefin:
        case HisyeoParser.Helgo:
        case HisyeoParser.Huke:
        case HisyeoParser.Hukun:
        case HisyeoParser.Husku:
        case HisyeoParser.Kon:
        case HisyeoParser.Kontol:
        case HisyeoParser.Koi:
        case HisyeoParser.Koto:
        case HisyeoParser.Kos:
        case HisyeoParser.Koson:
        case HisyeoParser.Kondodu:
        case HisyeoParser.Kontesto:
        case HisyeoParser.Kelo:
        case HisyeoParser.Ke:
        case HisyeoParser.Kiso:
        case HisyeoParser.Kududo:
        case HisyeoParser.Kuu:
        case HisyeoParser.Gomi:
        case HisyeoParser.Goniso:
        case HisyeoParser.Golo:
        case HisyeoParser.Golun:
        case HisyeoParser.Gocidon:
        case HisyeoParser.Guwolo:
        case HisyeoParser.Gufio:
        case HisyeoParser.Touyen:
        case HisyeoParser.Toswil:
        case HisyeoParser.Tenkin:
        case HisyeoParser.Tuluti:
        case HisyeoParser.Tuek:
        case HisyeoParser.Tuu:
        case HisyeoParser.Tulokon:
        case HisyeoParser.Conwebo:
        case HisyeoParser.Coufon:
        case HisyeoParser.Cixin:
        case HisyeoParser.Cifu:
        case HisyeoParser.Cihun:
        case HisyeoParser.Citse:
        case HisyeoParser.Cinli:
        case HisyeoParser.Cukto:
        case HisyeoParser.Cunliu:
        case HisyeoParser.Cuncion:
        case HisyeoParser.Cutne:
        case HisyeoParser.Culono:
        case HisyeoParser.Cudo:
        case HisyeoParser.Cufo:
        case HisyeoParser.Cungo:
        case HisyeoParser.Culosun:
        case HisyeoParser.Socok:
        case HisyeoParser.Sobole:
        case HisyeoParser.Sobis:
        case HisyeoParser.Somo:
        case HisyeoParser.Solu:
        case HisyeoParser.Seloho:
        case HisyeoParser.Sityo:
        case HisyeoParser.Siufo:
        case HisyeoParser.Suoxic:
        case HisyeoParser.Suko:
        case HisyeoParser.Xokulu:
        case HisyeoParser.Xobo:
        case HisyeoParser.Xontun:
        case HisyeoParser.Xefizec:
        case HisyeoParser.Xiufu:
        case HisyeoParser.Xiwon:
        case HisyeoParser.Xusten:
        case HisyeoParser.Doho:
        case HisyeoParser.Doicel:
        case HisyeoParser.Dokdogo:
        case HisyeoParser.Dodou:
        case HisyeoParser.Doknu:
        case HisyeoParser.Dostoc:
        case HisyeoParser.Deko:
        case HisyeoParser.Des:
        case HisyeoParser.Di:
        case HisyeoParser.Denemek:
        case HisyeoParser.Diyonde:
        case HisyeoParser.Duuhon:
        case HisyeoParser.Dubono:
        case HisyeoParser.Dustu:
        case HisyeoParser.Dungo:
        case HisyeoParser.Zohit:
        case HisyeoParser.Zicou:
        case HisyeoParser.Zuwobu:
        case HisyeoParser.Zuto:
        case HisyeoParser.Zuyi:
        case HisyeoParser.Boifon:
        case HisyeoParser.Bokofoc:
        case HisyeoParser.Boklon:
        case HisyeoParser.Bosol:
        case HisyeoParser.Betido:
        case HisyeoParser.Besol:
        case HisyeoParser.Belexu:
        case HisyeoParser.Beudo:
        case HisyeoParser.Besnehot:
        case HisyeoParser.Biek:
        case HisyeoParser.Bit:
        case HisyeoParser.Bucono:
        case HisyeoParser.Buswen:
        case HisyeoParser.Fohoso:
        case HisyeoParser.Bemon:
        case HisyeoParser.Foko:
        case HisyeoParser.Folun:
        case HisyeoParser.Fisun:
        case HisyeoParser.Fiyuxit:
        case HisyeoParser.Fizi:
        case HisyeoParser.Fui:
        case HisyeoParser.Fulkoi:
        case HisyeoParser.Futsun:
        case HisyeoParser.Mokon:
        case HisyeoParser.Funbo:
        case HisyeoParser.Motsi:
        case HisyeoParser.Monodo:
        case HisyeoParser.Motsile:
        case HisyeoParser.Moniso:
        case HisyeoParser.Munyufo:
        case HisyeoParser.Muncoti:
        case HisyeoParser.Nocido:
        case HisyeoParser.Niwos:
        case HisyeoParser.Niltugu:
        case HisyeoParser.Wofok:
        case HisyeoParser.Wedo:
        case HisyeoParser.Weilun:
        case HisyeoParser.Weko:
        case HisyeoParser.Wetodu:
        case HisyeoParser.Wekeso:
        case HisyeoParser.Wetu:
        case HisyeoParser.Weloi:
        case HisyeoParser.Wuitsi:
        case HisyeoParser.Lobotol:
        case HisyeoParser.Lozic:
        case HisyeoParser.Liun:
        case HisyeoParser.Liubit:
        case HisyeoParser.Li:
        case HisyeoParser.Lufono:
        case HisyeoParser.Lunsol:
        case HisyeoParser.Yosten:
        case HisyeoParser.Yon:
        case HisyeoParser.Yundou:
        case HisyeoParser.Yunlon:
            this.enterOuterAlt(localctx, 2);
            this.state = 112;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===HisyeoParser.Koi || _la===HisyeoParser.Ke || _la===HisyeoParser.Kuu || _la===HisyeoParser.Bit) {
                this.state = 111;
                this.verbMarker();
            }

            this.state = 114;
            this.transitiveVerb();
            this.state = 118;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            while(_la===HisyeoParser.Eo || _la===HisyeoParser.Si || _la===HisyeoParser.Yok) {
                this.state = 115;
                this.verbModifier();
                this.state = 120;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
            }
            this.state = 122;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,11,this._ctx);
            if(la_===1) {
                this.state = 121;
                this.nounPhrase();

            }
            break;
        default:
            throw new antlr4.error.NoViableAltException(this);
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


function ModifierClauseContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_modifierClause;
    return this;
}

ModifierClauseContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
ModifierClauseContext.prototype.constructor = ModifierClauseContext;

ModifierClauseContext.prototype.Ye = function() {
    return this.getToken(HisyeoParser.Ye, 0);
};

ModifierClauseContext.prototype.expandedWord = function() {
    return this.getTypedRuleContext(ExpandedWordContext,0);
};

ModifierClauseContext.prototype.subordinateClause = function() {
    return this.getTypedRuleContext(SubordinateClauseContext,0);
};

ModifierClauseContext.prototype.Et = function() {
    return this.getToken(HisyeoParser.Et, 0);
};

ModifierClauseContext.prototype.modifierClause = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(ModifierClauseContext);
    } else {
        return this.getTypedRuleContext(ModifierClauseContext,i);
    }
};

ModifierClauseContext.prototype.nonVerbWord = function() {
    return this.getTypedRuleContext(NonVerbWordContext,0);
};

ModifierClauseContext.prototype.Comma = function() {
    return this.getToken(HisyeoParser.Comma, 0);
};

ModifierClauseContext.prototype.postposition = function() {
    return this.getTypedRuleContext(PostpositionContext,0);
};

ModifierClauseContext.prototype.ProperNoun = function() {
    return this.getToken(HisyeoParser.ProperNoun, 0);
};

ModifierClauseContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterModifierClause(this);
	}
};

ModifierClauseContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitModifierClause(this);
	}
};

ModifierClauseContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitModifierClause(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.ModifierClauseContext = ModifierClauseContext;

HisyeoParser.prototype.modifierClause = function() {

    var localctx = new ModifierClauseContext(this, this._ctx, this.state);
    this.enterRule(localctx, 10, HisyeoParser.RULE_modifierClause);
    var _la = 0; // Token type
    try {
        this.state = 160;
        this._errHandler.sync(this);
        var la_ = this._interp.adaptivePredict(this._input,20,this._ctx);
        switch(la_) {
        case 1:
            this.enterOuterAlt(localctx, 1);
            this.state = 127;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===HisyeoParser.Et) {
                this.state = 126;
                this.match(HisyeoParser.Et);
            }

            this.state = 129;
            this.match(HisyeoParser.Ye);
            this.state = 138;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case HisyeoParser.Outo:
            case HisyeoParser.Okulo:
            case HisyeoParser.Oudi:
            case HisyeoParser.Okot:
            case HisyeoParser.Oksios:
            case HisyeoParser.Oklumun:
            case HisyeoParser.Oksun:
            case HisyeoParser.Ogolol:
            case HisyeoParser.Ogoge:
            case HisyeoParser.Ocuo:
            case HisyeoParser.Otos:
            case HisyeoParser.Okoxu:
            case HisyeoParser.Ostok:
            case HisyeoParser.Odigon:
            case HisyeoParser.Osyen:
            case HisyeoParser.Ozuul:
            case HisyeoParser.Oboki:
            case HisyeoParser.Obo:
            case HisyeoParser.Obunyun:
            case HisyeoParser.Obulu:
            case HisyeoParser.Ofine:
            case HisyeoParser.Omulto:
            case HisyeoParser.Onkuol:
            case HisyeoParser.Ono:
            case HisyeoParser.Onkonu:
            case HisyeoParser.Oncemon:
            case HisyeoParser.Ondo:
            case HisyeoParser.Ongolo:
            case HisyeoParser.Ohel:
            case HisyeoParser.Oitun:
            case HisyeoParser.Onwoni:
            case HisyeoParser.Otsotot:
            case HisyeoParser.Onfibi:
            case HisyeoParser.Osole:
            case HisyeoParser.Oltu:
            case HisyeoParser.Osti:
            case HisyeoParser.Ofo:
            case HisyeoParser.Ozil:
            case HisyeoParser.Odon:
            case HisyeoParser.Obok:
            case HisyeoParser.Oni:
            case HisyeoParser.Eson:
            case HisyeoParser.Onton:
            case HisyeoParser.Onsu:
            case HisyeoParser.Eswen:
            case HisyeoParser.Eloi:
            case HisyeoParser.Eleke:
            case HisyeoParser.Etso:
            case HisyeoParser.Elentet:
            case HisyeoParser.Elfu:
            case HisyeoParser.Ebol:
            case HisyeoParser.Eme:
            case HisyeoParser.Efun:
            case HisyeoParser.Itihos:
            case HisyeoParser.Enbukun:
            case HisyeoParser.Enkomon:
            case HisyeoParser.Eleo:
            case HisyeoParser.Isbulyol:
            case HisyeoParser.Eto:
            case HisyeoParser.Iciwu:
            case HisyeoParser.Icwon:
            case HisyeoParser.Istihol:
            case HisyeoParser.Iwote:
            case HisyeoParser.Isenso:
            case HisyeoParser.Infultin:
            case HisyeoParser.Isbonxu:
            case HisyeoParser.Isko:
            case HisyeoParser.Ixolo:
            case HisyeoParser.Imon:
            case HisyeoParser.Ibudu:
            case HisyeoParser.Isibo:
            case HisyeoParser.Ibuwe:
            case HisyeoParser.Ilik:
            case HisyeoParser.In:
            case HisyeoParser.Ibole:
            case HisyeoParser.Uklo:
            case HisyeoParser.Usundul:
            case HisyeoParser.Inboli:
            case HisyeoParser.Uskifo:
            case HisyeoParser.Ubolni:
            case HisyeoParser.Ile:
            case HisyeoParser.Ilxizuk:
            case HisyeoParser.Umo:
            case HisyeoParser.Ubenus:
            case HisyeoParser.Ufulit:
            case HisyeoParser.Undofol:
            case HisyeoParser.Unbol:
            case HisyeoParser.Uyo:
            case HisyeoParser.Ulyo:
            case HisyeoParser.Unon:
            case HisyeoParser.Unbu:
            case HisyeoParser.Usen:
            case HisyeoParser.Ucumi:
            case HisyeoParser.Usowo:
            case HisyeoParser.Utok:
            case HisyeoParser.Umomi:
            case HisyeoParser.Usmon:
            case HisyeoParser.Uslek:
            case HisyeoParser.Unidu:
            case HisyeoParser.Unhilun:
            case HisyeoParser.Uncoi:
            case HisyeoParser.Ulkefi:
            case HisyeoParser.Ulgukin:
            case HisyeoParser.Ulonfu:
            case HisyeoParser.Ulogun:
            case HisyeoParser.Unfuno:
            case HisyeoParser.Hokiki:
            case HisyeoParser.Ulzo:
            case HisyeoParser.Hokoli:
            case HisyeoParser.Hokuxi:
            case HisyeoParser.Hosoun:
            case HisyeoParser.Hoxobe:
            case HisyeoParser.Hobiyo:
            case HisyeoParser.Homus:
            case HisyeoParser.Hondon:
            case HisyeoParser.Hoos:
            case HisyeoParser.Hosin:
            case HisyeoParser.Hondot:
            case HisyeoParser.Hofo:
            case HisyeoParser.Hoktun:
            case HisyeoParser.Hofezi:
            case HisyeoParser.Honcou:
            case HisyeoParser.Holuk:
            case HisyeoParser.Holmo:
            case HisyeoParser.Hodoku:
            case HisyeoParser.Hefin:
            case HisyeoParser.Henonde:
            case HisyeoParser.Honyo:
            case HisyeoParser.Helgo:
            case HisyeoParser.Helxun:
            case HisyeoParser.Henelo:
            case HisyeoParser.Hitsu:
            case HisyeoParser.Hitnodet:
            case HisyeoParser.Hismo:
            case HisyeoParser.Hizon:
            case HisyeoParser.Hunzidu:
            case HisyeoParser.Huluko:
            case HisyeoParser.Huunhu:
            case HisyeoParser.Huke:
            case HisyeoParser.Hukun:
            case HisyeoParser.Husku:
            case HisyeoParser.Hustun:
            case HisyeoParser.Hudul:
            case HisyeoParser.Hunsik:
            case HisyeoParser.Huzon:
            case HisyeoParser.Hunsuon:
            case HisyeoParser.Hiyoli:
            case HisyeoParser.Huwuncul:
            case HisyeoParser.Huwu:
            case HisyeoParser.Hiskunco:
            case HisyeoParser.Hiklihos:
            case HisyeoParser.Hulodek:
            case HisyeoParser.Hulu:
            case HisyeoParser.Kocko:
            case HisyeoParser.Kon:
            case HisyeoParser.Kotilmok:
            case HisyeoParser.Kobut:
            case HisyeoParser.Kotonhon:
            case HisyeoParser.Konxo:
            case HisyeoParser.Kontol:
            case HisyeoParser.Konbokbo:
            case HisyeoParser.Konwo:
            case HisyeoParser.Koto:
            case HisyeoParser.Kolowu:
            case HisyeoParser.Kokoku:
            case HisyeoParser.Kos:
            case HisyeoParser.Koson:
            case HisyeoParser.Kotfusu:
            case HisyeoParser.Koxente:
            case HisyeoParser.Kotikol:
            case HisyeoParser.Konen:
            case HisyeoParser.Komu:
            case HisyeoParser.Kodus:
            case HisyeoParser.Kondodu:
            case HisyeoParser.Kontesto:
            case HisyeoParser.Kondonse:
            case HisyeoParser.Kolmudul:
            case HisyeoParser.Kosmo:
            case HisyeoParser.Konyec:
            case HisyeoParser.Konbo:
            case HisyeoParser.Kelo:
            case HisyeoParser.Keskin:
            case HisyeoParser.Kexik:
            case HisyeoParser.Kelos:
            case HisyeoParser.Kiungo:
            case HisyeoParser.Kistose:
            case HisyeoParser.Kikolo:
            case HisyeoParser.Kioso:
            case HisyeoParser.Kiluku:
            case HisyeoParser.Kisko:
            case HisyeoParser.Kinoxi:
            case HisyeoParser.Kino:
            case HisyeoParser.Kiso:
            case HisyeoParser.Kinse:
            case HisyeoParser.Kuunme:
            case HisyeoParser.Kinyosel:
            case HisyeoParser.Kinlik:
            case HisyeoParser.Kildo:
            case HisyeoParser.Kiyo:
            case HisyeoParser.Kut:
            case HisyeoParser.Kutin:
            case HisyeoParser.Kududo:
            case HisyeoParser.Kukwon:
            case HisyeoParser.Kuon:
            case HisyeoParser.Kuocyo:
            case HisyeoParser.Kuonlon:
            case HisyeoParser.Kukmut:
            case HisyeoParser.Kusowi:
            case HisyeoParser.Kunonti:
            case HisyeoParser.Kuzou:
            case HisyeoParser.Kudu:
            case HisyeoParser.Kumun:
            case HisyeoParser.Kuoxi:
            case HisyeoParser.Kunhiun:
            case HisyeoParser.Kuncien:
            case HisyeoParser.Kungiyo:
            case HisyeoParser.Kunbi:
            case HisyeoParser.Kuldu:
            case HisyeoParser.Gosil:
            case HisyeoParser.Gos:
            case HisyeoParser.Kulunun:
            case HisyeoParser.Gomi:
            case HisyeoParser.Kuyo:
            case HisyeoParser.Goniso:
            case HisyeoParser.Gonbu:
            case HisyeoParser.Gonzil:
            case HisyeoParser.Gongoxi:
            case HisyeoParser.Golo:
            case HisyeoParser.Golfon:
            case HisyeoParser.Golbinus:
            case HisyeoParser.Golun:
            case HisyeoParser.Go:
            case HisyeoParser.Gocidon:
            case HisyeoParser.Gonyumon:
            case HisyeoParser.Gowo:
            case HisyeoParser.Goyu:
            case HisyeoParser.Gemolen:
            case HisyeoParser.Goluo:
            case HisyeoParser.Gelmis:
            case HisyeoParser.Geko:
            case HisyeoParser.Gion:
            case HisyeoParser.Gik:
            case HisyeoParser.Gito:
            case HisyeoParser.Gubuyo:
            case HisyeoParser.Gisgul:
            case HisyeoParser.Gufis:
            case HisyeoParser.Gueyu:
            case HisyeoParser.Guexo:
            case HisyeoParser.Gundole:
            case HisyeoParser.Gudolo:
            case HisyeoParser.Guso:
            case HisyeoParser.Gunokol:
            case HisyeoParser.Gumi:
            case HisyeoParser.Guwolo:
            case HisyeoParser.Gufoxe:
            case HisyeoParser.Gufio:
            case HisyeoParser.Gulu:
            case HisyeoParser.Tou:
            case HisyeoParser.Gulobi:
            case HisyeoParser.Totsi:
            case HisyeoParser.Touyen:
            case HisyeoParser.Tohilok:
            case HisyeoParser.Toswil:
            case HisyeoParser.Toliyo:
            case HisyeoParser.Towe:
            case HisyeoParser.Tonbokcut:
            case HisyeoParser.Tolen:
            case HisyeoParser.Toliko:
            case HisyeoParser.Tolxeto:
            case HisyeoParser.Tocit:
            case HisyeoParser.Toncoi:
            case HisyeoParser.Tomos:
            case HisyeoParser.Tolki:
            case HisyeoParser.Toxutsi:
            case HisyeoParser.Tenkin:
            case HisyeoParser.Tetek:
            case HisyeoParser.Tigoyo:
            case HisyeoParser.Telo:
            case HisyeoParser.Tifulci:
            case HisyeoParser.Tonko:
            case HisyeoParser.Tiu:
            case HisyeoParser.Tiku:
            case HisyeoParser.Tukwos:
            case HisyeoParser.Tikel:
            case HisyeoParser.Tixo:
            case HisyeoParser.Tubo:
            case HisyeoParser.Titon:
            case HisyeoParser.Timiok:
            case HisyeoParser.Tuluti:
            case HisyeoParser.Tuek:
            case HisyeoParser.Tulkolyun:
            case HisyeoParser.Tut:
            case HisyeoParser.Tundu:
            case HisyeoParser.Tuu:
            case HisyeoParser.Tulokon:
            case HisyeoParser.Tulono:
            case HisyeoParser.Cok:
            case HisyeoParser.Comen:
            case HisyeoParser.Cokwoli:
            case HisyeoParser.Cokyen:
            case HisyeoParser.Conoi:
            case HisyeoParser.Cosni:
            case HisyeoParser.Conwebo:
            case HisyeoParser.Colot:
            case HisyeoParser.Coufon:
            case HisyeoParser.Conzodo:
            case HisyeoParser.Cot:
            case HisyeoParser.Counton:
            case HisyeoParser.Cocko:
            case HisyeoParser.Comel:
            case HisyeoParser.Conkok:
            case HisyeoParser.Centik:
            case HisyeoParser.Ceo:
            case HisyeoParser.Cenci:
            case HisyeoParser.Cenbo:
            case HisyeoParser.Cen:
            case HisyeoParser.Cixin:
            case HisyeoParser.Cihou:
            case HisyeoParser.Cifu:
            case HisyeoParser.Cizi:
            case HisyeoParser.Cifulo:
            case HisyeoParser.Cino:
            case HisyeoParser.Cingi:
            case HisyeoParser.Cinobu:
            case HisyeoParser.Ciwindi:
            case HisyeoParser.Cies:
            case HisyeoParser.Cienxin:
            case HisyeoParser.Cihun:
            case HisyeoParser.Cikinil:
            case HisyeoParser.Cibon:
            case HisyeoParser.Cigilsu:
            case HisyeoParser.Citse:
            case HisyeoParser.Cinzon:
            case HisyeoParser.Cinli:
            case HisyeoParser.Cuskido:
            case HisyeoParser.Cukto:
            case HisyeoParser.Cunliu:
            case HisyeoParser.Cuncion:
            case HisyeoParser.Cuonwun:
            case HisyeoParser.Cunyu:
            case HisyeoParser.Cutne:
            case HisyeoParser.Culono:
            case HisyeoParser.Cuti:
            case HisyeoParser.Cui:
            case HisyeoParser.Cubu:
            case HisyeoParser.Cuxien:
            case HisyeoParser.Cudo:
            case HisyeoParser.Cufo:
            case HisyeoParser.Cunfu:
            case HisyeoParser.Cungo:
            case HisyeoParser.Cundol:
            case HisyeoParser.Culosun:
            case HisyeoParser.Sokofu:
            case HisyeoParser.Sohou:
            case HisyeoParser.Sokol:
            case HisyeoParser.Culci:
            case HisyeoParser.Sotnin:
            case HisyeoParser.Culul:
            case HisyeoParser.Soden:
            case HisyeoParser.Sodolun:
            case HisyeoParser.Socok:
            case HisyeoParser.Sodilu:
            case HisyeoParser.Sobole:
            case HisyeoParser.Sobuni:
            case HisyeoParser.Sobis:
            case HisyeoParser.Sonkon:
            case HisyeoParser.Somo:
            case HisyeoParser.Sofin:
            case HisyeoParser.Sonti:
            case HisyeoParser.Solilo:
            case HisyeoParser.Solwoc:
            case HisyeoParser.Sotun:
            case HisyeoParser.Sonsus:
            case HisyeoParser.Sohouk:
            case HisyeoParser.Sobo:
            case HisyeoParser.Solu:
            case HisyeoParser.Ses:
            case HisyeoParser.Sondonos:
            case HisyeoParser.Soltustik:
            case HisyeoParser.Senwic:
            case HisyeoParser.Seki:
            case HisyeoParser.Seloho:
            case HisyeoParser.Sedu:
            case HisyeoParser.Semoi:
            case HisyeoParser.Sekiton:
            case HisyeoParser.Selbo:
            case HisyeoParser.Siskin:
            case HisyeoParser.Senzo:
            case HisyeoParser.Sel:
            case HisyeoParser.Sityo:
            case HisyeoParser.Siokbi:
            case HisyeoParser.Sieto:
            case HisyeoParser.Sinsi:
            case HisyeoParser.Sikot:
            case HisyeoParser.Siufo:
            case HisyeoParser.Sinexis:
            case HisyeoParser.Sintokmo:
            case HisyeoParser.Sikin:
            case HisyeoParser.Suhot:
            case HisyeoParser.Sukyunik:
            case HisyeoParser.Sufoun:
            case HisyeoParser.Sumon:
            case HisyeoParser.Sundibot:
            case HisyeoParser.Sunbulno:
            case HisyeoParser.Sunyotni:
            case HisyeoParser.Suit:
            case HisyeoParser.Sutuo:
            case HisyeoParser.Suoxic:
            case HisyeoParser.Suson:
            case HisyeoParser.Xoinbo:
            case HisyeoParser.Subol:
            case HisyeoParser.Xohofec:
            case HisyeoParser.Sunbidu:
            case HisyeoParser.Suko:
            case HisyeoParser.Xofo:
            case HisyeoParser.Xokulu:
            case HisyeoParser.Xobo:
            case HisyeoParser.Xontun:
            case HisyeoParser.Xobek:
            case HisyeoParser.Xokon:
            case HisyeoParser.Xonluk:
            case HisyeoParser.Xoboi:
            case HisyeoParser.Xomutlo:
            case HisyeoParser.Xowose:
            case HisyeoParser.Xolu:
            case HisyeoParser.Xecinoc:
            case HisyeoParser.Xolxili:
            case HisyeoParser.Xemetsen:
            case HisyeoParser.Xon:
            case HisyeoParser.Xeti:
            case HisyeoParser.Xefizec:
            case HisyeoParser.Xingo:
            case HisyeoParser.Xifon:
            case HisyeoParser.Xentil:
            case HisyeoParser.Xiufu:
            case HisyeoParser.Xiulo:
            case HisyeoParser.Xiko:
            case HisyeoParser.Xidetli:
            case HisyeoParser.Xixulko:
            case HisyeoParser.Xisu:
            case HisyeoParser.Ximol:
            case HisyeoParser.Xincuon:
            case HisyeoParser.Ximu:
            case HisyeoParser.Xulmindo:
            case HisyeoParser.Xiwon:
            case HisyeoParser.Xiyocu:
            case HisyeoParser.Xuto:
            case HisyeoParser.Xuk:
            case HisyeoParser.Xusten:
            case HisyeoParser.Doi:
            case HisyeoParser.Xunyu:
            case HisyeoParser.Xuxok:
            case HisyeoParser.Doinbi:
            case HisyeoParser.Doho:
            case HisyeoParser.Dohil:
            case HisyeoParser.Doicel:
            case HisyeoParser.Dokdogo:
            case HisyeoParser.Dodou:
            case HisyeoParser.Doknu:
            case HisyeoParser.Dondun:
            case HisyeoParser.Dokcon:
            case HisyeoParser.Donus:
            case HisyeoParser.Dode:
            case HisyeoParser.Docui:
            case HisyeoParser.Dostoc:
            case HisyeoParser.Donuxin:
            case HisyeoParser.Deku:
            case HisyeoParser.Deko:
            case HisyeoParser.Des:
            case HisyeoParser.Di:
            case HisyeoParser.Dibo:
            case HisyeoParser.Dizel:
            case HisyeoParser.Detoi:
            case HisyeoParser.Denemek:
            case HisyeoParser.Dinci:
            case HisyeoParser.Didozu:
            case HisyeoParser.Dinzou:
            case HisyeoParser.Diyonde:
            case HisyeoParser.Duuhon:
            case HisyeoParser.Dile:
            case HisyeoParser.Dus:
            case HisyeoParser.Dukwelit:
            case HisyeoParser.Dumoko:
            case HisyeoParser.Duwoni:
            case HisyeoParser.Dui:
            case HisyeoParser.Duuncit:
            case HisyeoParser.Dusul:
            case HisyeoParser.Dubono:
            case HisyeoParser.Dustu:
            case HisyeoParser.Dungo:
            case HisyeoParser.Dundon:
            case HisyeoParser.Zoso:
            case HisyeoParser.Zomo:
            case HisyeoParser.Zoston:
            case HisyeoParser.Zomi:
            case HisyeoParser.Zonubi:
            case HisyeoParser.Zomuni:
            case HisyeoParser.Zonwul:
            case HisyeoParser.Zowo:
            case HisyeoParser.Zohit:
            case HisyeoParser.Zoi:
            case HisyeoParser.Zoloni:
            case HisyeoParser.Zohun:
            case HisyeoParser.Zoli:
            case HisyeoParser.Zogoc:
            case HisyeoParser.Zotesto:
            case HisyeoParser.Zelen:
            case HisyeoParser.Zensi:
            case HisyeoParser.Zesto:
            case HisyeoParser.Zik:
            case HisyeoParser.Zizime:
            case HisyeoParser.Ziyon:
            case HisyeoParser.Zigil:
            case HisyeoParser.Zinkon:
            case HisyeoParser.Zicou:
            case HisyeoParser.Zixitu:
            case HisyeoParser.Zingu:
            case HisyeoParser.Ziziyo:
            case HisyeoParser.Ziwit:
            case HisyeoParser.Zuko:
            case HisyeoParser.Zusbot:
            case HisyeoParser.Zuwobu:
            case HisyeoParser.Zilyois:
            case HisyeoParser.Zungo:
            case HisyeoParser.Zuto:
            case HisyeoParser.Zuntulu:
            case HisyeoParser.Zuhu:
            case HisyeoParser.Zuyi:
            case HisyeoParser.Boifon:
            case HisyeoParser.Zunlo:
            case HisyeoParser.Boholon:
            case HisyeoParser.Bogo:
            case HisyeoParser.Botuk:
            case HisyeoParser.Bodi:
            case HisyeoParser.Bostofis:
            case HisyeoParser.Boxo:
            case HisyeoParser.Boboun:
            case HisyeoParser.Bono:
            case HisyeoParser.Botyoto:
            case HisyeoParser.Bonoxo:
            case HisyeoParser.Bolimot:
            case HisyeoParser.Bongosi:
            case HisyeoParser.Bole:
            case HisyeoParser.Boyok:
            case HisyeoParser.Bomoge:
            case HisyeoParser.Bokofoc:
            case HisyeoParser.Bolce:
            case HisyeoParser.Boklon:
            case HisyeoParser.Bosol:
            case HisyeoParser.Bonti:
            case HisyeoParser.Bokbun:
            case HisyeoParser.Bolute:
            case HisyeoParser.Bolfele:
            case HisyeoParser.Betido:
            case HisyeoParser.Belisis:
            case HisyeoParser.Besol:
            case HisyeoParser.Belexu:
            case HisyeoParser.Beudo:
            case HisyeoParser.Beiku:
            case HisyeoParser.Besu:
            case HisyeoParser.Belete:
            case HisyeoParser.Besnehot:
            case HisyeoParser.Bindu:
            case HisyeoParser.Binleo:
            case HisyeoParser.Bitun:
            case HisyeoParser.Bilit:
            case HisyeoParser.Bikonte:
            case HisyeoParser.Biomu:
            case HisyeoParser.Bicuon:
            case HisyeoParser.Biek:
            case HisyeoParser.Bisu:
            case HisyeoParser.Bibok:
            case HisyeoParser.Binhun:
            case HisyeoParser.Binton:
            case HisyeoParser.Buku:
            case HisyeoParser.Bucono:
            case HisyeoParser.Buswelin:
            case HisyeoParser.Buswen:
            case HisyeoParser.Bunxin:
            case HisyeoParser.Buyencok:
            case HisyeoParser.Bundu:
            case HisyeoParser.Bugot:
            case HisyeoParser.Buihi:
            case HisyeoParser.Busin:
            case HisyeoParser.Buslu:
            case HisyeoParser.Budogo:
            case HisyeoParser.Budiko:
            case HisyeoParser.Buzok:
            case HisyeoParser.Bumi:
            case HisyeoParser.Buntut:
            case HisyeoParser.Bunduki:
            case HisyeoParser.Fout:
            case HisyeoParser.Bulo:
            case HisyeoParser.Fohoso:
            case HisyeoParser.Bulusi:
            case HisyeoParser.Bemon:
            case HisyeoParser.Bilus:
            case HisyeoParser.But:
            case HisyeoParser.Fonolon:
            case HisyeoParser.Fonmot:
            case HisyeoParser.Fonxin:
            case HisyeoParser.Folo:
            case HisyeoParser.Foko:
            case HisyeoParser.Fohon:
            case HisyeoParser.Fogicin:
            case HisyeoParser.Fodoloc:
            case HisyeoParser.Folni:
            case HisyeoParser.Fonfuk:
            case HisyeoParser.Folun:
            case HisyeoParser.Fecko:
            case HisyeoParser.Fikwun:
            case HisyeoParser.Felkono:
            case HisyeoParser.Felcin:
            case HisyeoParser.Fenuo:
            case HisyeoParser.Fildonbun:
            case HisyeoParser.Fiectu:
            case HisyeoParser.Fisun:
            case HisyeoParser.Fitikos:
            case HisyeoParser.Fiyuxit:
            case HisyeoParser.Fimosyos:
            case HisyeoParser.Ficwo:
            case HisyeoParser.Filo:
            case HisyeoParser.Fizi:
            case HisyeoParser.Fui:
            case HisyeoParser.Fiyen:
            case HisyeoParser.Fun:
            case HisyeoParser.Funsut:
            case HisyeoParser.Fulkoi:
            case HisyeoParser.Funlit:
            case HisyeoParser.Futsun:
            case HisyeoParser.Fuongok:
            case HisyeoParser.Fukuxi:
            case HisyeoParser.Fuus:
            case HisyeoParser.Fuxubin:
            case HisyeoParser.Funbetsi:
            case HisyeoParser.Funlok:
            case HisyeoParser.Fiki:
            case HisyeoParser.Mokon:
            case HisyeoParser.Funbo:
            case HisyeoParser.Motuo:
            case HisyeoParser.Moskul:
            case HisyeoParser.Mocko:
            case HisyeoParser.Mozulis:
            case HisyeoParser.Moziko:
            case HisyeoParser.Motsi:
            case HisyeoParser.Mozun:
            case HisyeoParser.Monodo:
            case HisyeoParser.Momoki:
            case HisyeoParser.Moxo:
            case HisyeoParser.Montuksol:
            case HisyeoParser.Mongo:
            case HisyeoParser.Moi:
            case HisyeoParser.Mokofo:
            case HisyeoParser.Moto:
            case HisyeoParser.Mokwon:
            case HisyeoParser.Motowo:
            case HisyeoParser.Motifo:
            case HisyeoParser.Mocibo:
            case HisyeoParser.Motsile:
            case HisyeoParser.Mofi:
            case HisyeoParser.Moniso:
            case HisyeoParser.Mefus:
            case HisyeoParser.Metlios:
            case HisyeoParser.Meduson:
            case HisyeoParser.Monbili:
            case HisyeoParser.Menyuu:
            case HisyeoParser.Menus:
            case HisyeoParser.Mixofo:
            case HisyeoParser.Meloc:
            case HisyeoParser.Minyoto:
            case HisyeoParser.Minyo:
            case HisyeoParser.Miou:
            case HisyeoParser.Mikdol:
            case HisyeoParser.Miebil:
            case HisyeoParser.Miteten:
            case HisyeoParser.Mitmo:
            case HisyeoParser.Micin:
            case HisyeoParser.Miencok:
            case HisyeoParser.Mile:
            case HisyeoParser.Mihuon:
            case HisyeoParser.Muilo:
            case HisyeoParser.Mistu:
            case HisyeoParser.Muni:
            case HisyeoParser.Munyufo:
            case HisyeoParser.Mutyu:
            case HisyeoParser.Muun:
            case HisyeoParser.Muesi:
            case HisyeoParser.Mukonun:
            case HisyeoParser.Muhoyon:
            case HisyeoParser.Mukno:
            case HisyeoParser.Mustokin:
            case HisyeoParser.Muxi:
            case HisyeoParser.Mufeu:
            case HisyeoParser.Noo:
            case HisyeoParser.Mulu:
            case HisyeoParser.Nokdo:
            case HisyeoParser.Muncu:
            case HisyeoParser.Muncoti:
            case HisyeoParser.Nouku:
            case HisyeoParser.Nocido:
            case HisyeoParser.Nozi:
            case HisyeoParser.Non:
            case HisyeoParser.Nomu:
            case HisyeoParser.Noso:
            case HisyeoParser.Nonku:
            case HisyeoParser.Nodu:
            case HisyeoParser.Noyo:
            case HisyeoParser.Nonto:
            case HisyeoParser.Neigin:
            case HisyeoParser.No:
            case HisyeoParser.Nokso:
            case HisyeoParser.Noilu:
            case HisyeoParser.Nec:
            case HisyeoParser.Nexe:
            case HisyeoParser.Nebu:
            case HisyeoParser.Nendol:
            case HisyeoParser.Nexodi:
            case HisyeoParser.Neos:
            case HisyeoParser.Nelo:
            case HisyeoParser.Ni:
            case HisyeoParser.Nicu:
            case HisyeoParser.Nikful:
            case HisyeoParser.Niswi:
            case HisyeoParser.Niwos:
            case HisyeoParser.Nixin:
            case HisyeoParser.Nilol:
            case HisyeoParser.Nio:
            case HisyeoParser.Niok:
            case HisyeoParser.Niecni:
            case HisyeoParser.Nimu:
            case HisyeoParser.Nubuso:
            case HisyeoParser.Nucoto:
            case HisyeoParser.Nukulo:
            case HisyeoParser.Niltugu:
            case HisyeoParser.Nungo:
            case HisyeoParser.Numuno:
            case HisyeoParser.Nulto:
            case HisyeoParser.Nuluhu:
            case HisyeoParser.Wohi:
            case HisyeoParser.Nuyo:
            case HisyeoParser.Wokut:
            case HisyeoParser.Nus:
            case HisyeoParser.Nulun:
            case HisyeoParser.Wodino:
            case HisyeoParser.Wokto:
            case HisyeoParser.Wofok:
            case HisyeoParser.Wonkuk:
            case HisyeoParser.Wobi:
            case HisyeoParser.Woyu:
            case HisyeoParser.Woloko:
            case HisyeoParser.Wedo:
            case HisyeoParser.Wowoe:
            case HisyeoParser.Weilun:
            case HisyeoParser.Welto:
            case HisyeoParser.Wolik:
            case HisyeoParser.Weko:
            case HisyeoParser.Wetodu:
            case HisyeoParser.Wekeso:
            case HisyeoParser.Wexon:
            case HisyeoParser.Wikse:
            case HisyeoParser.Winit:
            case HisyeoParser.Wetu:
            case HisyeoParser.Wixonu:
            case HisyeoParser.Wixes:
            case HisyeoParser.Wibolo:
            case HisyeoParser.Wili:
            case HisyeoParser.Weloi:
            case HisyeoParser.Wuitsi:
            case HisyeoParser.Wuktomu:
            case HisyeoParser.Wuto:
            case HisyeoParser.Wutun:
            case HisyeoParser.Wik:
            case HisyeoParser.Wiluwo:
            case HisyeoParser.Wulus:
            case HisyeoParser.Wuot:
            case HisyeoParser.Losol:
            case HisyeoParser.Lohot:
            case HisyeoParser.Lozido:
            case HisyeoParser.Lobotol:
            case HisyeoParser.Longi:
            case HisyeoParser.Lozo:
            case HisyeoParser.Lono:
            case HisyeoParser.Lolu:
            case HisyeoParser.Londuluk:
            case HisyeoParser.Lozic:
            case HisyeoParser.Loc:
            case HisyeoParser.Lonkin:
            case HisyeoParser.Leknek:
            case HisyeoParser.Lexetko:
            case HisyeoParser.Legefu:
            case HisyeoParser.Lefotol:
            case HisyeoParser.Lionxin:
            case HisyeoParser.Liun:
            case HisyeoParser.Liubit:
            case HisyeoParser.Liule:
            case HisyeoParser.Lis:
            case HisyeoParser.Lito:
            case HisyeoParser.Libu:
            case HisyeoParser.Litiwe:
            case HisyeoParser.Listo:
            case HisyeoParser.Luhu:
            case HisyeoParser.Limien:
            case HisyeoParser.Lufono:
            case HisyeoParser.Lismu:
            case HisyeoParser.Luicu:
            case HisyeoParser.Lunsol:
            case HisyeoParser.Luok:
            case HisyeoParser.Luko:
            case HisyeoParser.Lucik:
            case HisyeoParser.Lucku:
            case HisyeoParser.Youmok:
            case HisyeoParser.Youti:
            case HisyeoParser.Yokuntik:
            case HisyeoParser.Lunti:
            case HisyeoParser.Yoskinyo:
            case HisyeoParser.Yogo:
            case HisyeoParser.Yosten:
            case HisyeoParser.Yobe:
            case HisyeoParser.Yofuk:
            case HisyeoParser.Youli:
            case HisyeoParser.Yoldun:
            case HisyeoParser.Yonlus:
            case HisyeoParser.Youxin:
            case HisyeoParser.Yocno:
            case HisyeoParser.Yon:
            case HisyeoParser.Yone:
            case HisyeoParser.Yinyunci:
            case HisyeoParser.Yinsuk:
            case HisyeoParser.Yumon:
            case HisyeoParser.Yundou:
            case HisyeoParser.Yukwoi:
            case HisyeoParser.Yunlon:
                this.state = 130;
                this.expandedWord();
                this.state = 134;
                this._errHandler.sync(this);
                var _alt = this._interp.adaptivePredict(this._input,14,this._ctx)
                while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
                    if(_alt===1) {
                        this.state = 131;
                        this.modifierClause(); 
                    }
                    this.state = 136;
                    this._errHandler.sync(this);
                    _alt = this._interp.adaptivePredict(this._input,14,this._ctx);
                }

                break;
            case HisyeoParser.Xe:
            case HisyeoParser.Fos:
                this.state = 137;
                this.subordinateClause();
                break;
            default:
                throw new antlr4.error.NoViableAltException(this);
            }
            break;

        case 2:
            this.enterOuterAlt(localctx, 2);
            this.state = 140;
            this.match(HisyeoParser.Et);
            this.state = 149;
            this._errHandler.sync(this);
            switch(this._input.LA(1)) {
            case HisyeoParser.Oudi:
            case HisyeoParser.Oksios:
            case HisyeoParser.Oklumun:
            case HisyeoParser.Oksun:
            case HisyeoParser.Ogoge:
            case HisyeoParser.Ocuo:
            case HisyeoParser.Otos:
            case HisyeoParser.Okoxu:
            case HisyeoParser.Ostok:
            case HisyeoParser.Odigon:
            case HisyeoParser.Osyen:
            case HisyeoParser.Ozuul:
            case HisyeoParser.Oboki:
            case HisyeoParser.Obo:
            case HisyeoParser.Obunyun:
            case HisyeoParser.Ofine:
            case HisyeoParser.Omulto:
            case HisyeoParser.Ono:
            case HisyeoParser.Ongolo:
            case HisyeoParser.Ohel:
            case HisyeoParser.Onwoni:
            case HisyeoParser.Otsotot:
            case HisyeoParser.Onfibi:
            case HisyeoParser.Osole:
            case HisyeoParser.Oltu:
            case HisyeoParser.Osti:
            case HisyeoParser.Ofo:
            case HisyeoParser.Ozil:
            case HisyeoParser.Odon:
            case HisyeoParser.Obok:
            case HisyeoParser.Oni:
            case HisyeoParser.Eson:
            case HisyeoParser.Onsu:
            case HisyeoParser.Eswen:
            case HisyeoParser.Eloi:
            case HisyeoParser.Eleke:
            case HisyeoParser.Etso:
            case HisyeoParser.Elentet:
            case HisyeoParser.Elfu:
            case HisyeoParser.Ebol:
            case HisyeoParser.Eme:
            case HisyeoParser.Efun:
            case HisyeoParser.Itihos:
            case HisyeoParser.Enbukun:
            case HisyeoParser.Enkomon:
            case HisyeoParser.Eleo:
            case HisyeoParser.Isbulyol:
            case HisyeoParser.Eto:
            case HisyeoParser.Iciwu:
            case HisyeoParser.Istihol:
            case HisyeoParser.Iwote:
            case HisyeoParser.Isenso:
            case HisyeoParser.Infultin:
            case HisyeoParser.Isbonxu:
            case HisyeoParser.Ixolo:
            case HisyeoParser.Ibudu:
            case HisyeoParser.Isibo:
            case HisyeoParser.Ibuwe:
            case HisyeoParser.Ilik:
            case HisyeoParser.In:
            case HisyeoParser.Ibole:
            case HisyeoParser.Uklo:
            case HisyeoParser.Usundul:
            case HisyeoParser.Inboli:
            case HisyeoParser.Ubolni:
            case HisyeoParser.Ile:
            case HisyeoParser.Ilxizuk:
            case HisyeoParser.Umo:
            case HisyeoParser.Ubenus:
            case HisyeoParser.Ufulit:
            case HisyeoParser.Undofol:
            case HisyeoParser.Unbol:
            case HisyeoParser.Uyo:
            case HisyeoParser.Ulyo:
            case HisyeoParser.Unbu:
            case HisyeoParser.Usen:
            case HisyeoParser.Ucumi:
            case HisyeoParser.Usowo:
            case HisyeoParser.Utok:
            case HisyeoParser.Umomi:
            case HisyeoParser.Usmon:
            case HisyeoParser.Unidu:
            case HisyeoParser.Uncoi:
            case HisyeoParser.Ulkefi:
            case HisyeoParser.Ulgukin:
            case HisyeoParser.Ulonfu:
            case HisyeoParser.Ulogun:
            case HisyeoParser.Unfuno:
            case HisyeoParser.Hokiki:
            case HisyeoParser.Ulzo:
            case HisyeoParser.Hokoli:
            case HisyeoParser.Hokuxi:
            case HisyeoParser.Hosoun:
            case HisyeoParser.Hoxobe:
            case HisyeoParser.Homus:
            case HisyeoParser.Hondon:
            case HisyeoParser.Hoos:
            case HisyeoParser.Hosin:
            case HisyeoParser.Hondot:
            case HisyeoParser.Hoktun:
            case HisyeoParser.Hofezi:
            case HisyeoParser.Honcou:
            case HisyeoParser.Holuk:
            case HisyeoParser.Holmo:
            case HisyeoParser.Henonde:
            case HisyeoParser.Honyo:
            case HisyeoParser.Helxun:
            case HisyeoParser.Henelo:
            case HisyeoParser.Hitsu:
            case HisyeoParser.Hitnodet:
            case HisyeoParser.Hismo:
            case HisyeoParser.Hizon:
            case HisyeoParser.Hunzidu:
            case HisyeoParser.Huluko:
            case HisyeoParser.Huunhu:
            case HisyeoParser.Hustun:
            case HisyeoParser.Hudul:
            case HisyeoParser.Hunsik:
            case HisyeoParser.Huzon:
            case HisyeoParser.Hunsuon:
            case HisyeoParser.Hiyoli:
            case HisyeoParser.Huwuncul:
            case HisyeoParser.Huwu:
            case HisyeoParser.Hiskunco:
            case HisyeoParser.Hiklihos:
            case HisyeoParser.Hulodek:
            case HisyeoParser.Hulu:
            case HisyeoParser.Kocko:
            case HisyeoParser.Kon:
            case HisyeoParser.Kotilmok:
            case HisyeoParser.Kobut:
            case HisyeoParser.Kotonhon:
            case HisyeoParser.Konxo:
            case HisyeoParser.Konbokbo:
            case HisyeoParser.Konwo:
            case HisyeoParser.Kolowu:
            case HisyeoParser.Kokoku:
            case HisyeoParser.Kotfusu:
            case HisyeoParser.Koxente:
            case HisyeoParser.Kotikol:
            case HisyeoParser.Konen:
            case HisyeoParser.Komu:
            case HisyeoParser.Kodus:
            case HisyeoParser.Kondonse:
            case HisyeoParser.Kolmudul:
            case HisyeoParser.Kosmo:
            case HisyeoParser.Konyec:
            case HisyeoParser.Konbo:
            case HisyeoParser.Keskin:
            case HisyeoParser.Kexik:
            case HisyeoParser.Kelos:
            case HisyeoParser.Kiungo:
            case HisyeoParser.Kistose:
            case HisyeoParser.Kikolo:
            case HisyeoParser.Kioso:
            case HisyeoParser.Kiluku:
            case HisyeoParser.Kisko:
            case HisyeoParser.Kinoxi:
            case HisyeoParser.Kino:
            case HisyeoParser.Kinse:
            case HisyeoParser.Kuunme:
            case HisyeoParser.Kinyosel:
            case HisyeoParser.Kinlik:
            case HisyeoParser.Kildo:
            case HisyeoParser.Kiyo:
            case HisyeoParser.Kut:
            case HisyeoParser.Kutin:
            case HisyeoParser.Kukwon:
            case HisyeoParser.Kuon:
            case HisyeoParser.Kuocyo:
            case HisyeoParser.Kuonlon:
            case HisyeoParser.Kukmut:
            case HisyeoParser.Kusowi:
            case HisyeoParser.Kunonti:
            case HisyeoParser.Kuzou:
            case HisyeoParser.Kudu:
            case HisyeoParser.Kumun:
            case HisyeoParser.Kuoxi:
            case HisyeoParser.Kunhiun:
            case HisyeoParser.Kuncien:
            case HisyeoParser.Kungiyo:
            case HisyeoParser.Kunbi:
            case HisyeoParser.Kuldu:
            case HisyeoParser.Gosil:
            case HisyeoParser.Gos:
            case HisyeoParser.Kulunun:
            case HisyeoParser.Kuyo:
            case HisyeoParser.Gonbu:
            case HisyeoParser.Gonzil:
            case HisyeoParser.Gongoxi:
            case HisyeoParser.Golfon:
            case HisyeoParser.Golbinus:
            case HisyeoParser.Go:
            case HisyeoParser.Gonyumon:
            case HisyeoParser.Gowo:
            case HisyeoParser.Goyu:
            case HisyeoParser.Gemolen:
            case HisyeoParser.Goluo:
            case HisyeoParser.Gelmis:
            case HisyeoParser.Geko:
            case HisyeoParser.Gion:
            case HisyeoParser.Gik:
            case HisyeoParser.Gito:
            case HisyeoParser.Gubuyo:
            case HisyeoParser.Gisgul:
            case HisyeoParser.Gufis:
            case HisyeoParser.Gueyu:
            case HisyeoParser.Guexo:
            case HisyeoParser.Gundole:
            case HisyeoParser.Gudolo:
            case HisyeoParser.Guso:
            case HisyeoParser.Gunokol:
            case HisyeoParser.Gumi:
            case HisyeoParser.Gufoxe:
            case HisyeoParser.Gulu:
            case HisyeoParser.Tou:
            case HisyeoParser.Gulobi:
            case HisyeoParser.Totsi:
            case HisyeoParser.Tohilok:
            case HisyeoParser.Toliyo:
            case HisyeoParser.Towe:
            case HisyeoParser.Tonbokcut:
            case HisyeoParser.Tolen:
            case HisyeoParser.Toliko:
            case HisyeoParser.Tolxeto:
            case HisyeoParser.Tocit:
            case HisyeoParser.Toncoi:
            case HisyeoParser.Tomos:
            case HisyeoParser.Tolki:
            case HisyeoParser.Toxutsi:
            case HisyeoParser.Tetek:
            case HisyeoParser.Tigoyo:
            case HisyeoParser.Telo:
            case HisyeoParser.Tifulci:
            case HisyeoParser.Tonko:
            case HisyeoParser.Tiu:
            case HisyeoParser.Tiku:
            case HisyeoParser.Tukwos:
            case HisyeoParser.Tikel:
            case HisyeoParser.Tixo:
            case HisyeoParser.Tubo:
            case HisyeoParser.Titon:
            case HisyeoParser.Timiok:
            case HisyeoParser.Tulkolyun:
            case HisyeoParser.Tut:
            case HisyeoParser.Tundu:
            case HisyeoParser.Tulono:
            case HisyeoParser.Cok:
            case HisyeoParser.Comen:
            case HisyeoParser.Cokwoli:
            case HisyeoParser.Cokyen:
            case HisyeoParser.Conoi:
            case HisyeoParser.Cosni:
            case HisyeoParser.Colot:
            case HisyeoParser.Conzodo:
            case HisyeoParser.Cot:
            case HisyeoParser.Counton:
            case HisyeoParser.Cocko:
            case HisyeoParser.Comel:
            case HisyeoParser.Conkok:
            case HisyeoParser.Centik:
            case HisyeoParser.Ceo:
            case HisyeoParser.Cenci:
            case HisyeoParser.Cenbo:
            case HisyeoParser.Cen:
            case HisyeoParser.Cihou:
            case HisyeoParser.Cizi:
            case HisyeoParser.Cifulo:
            case HisyeoParser.Cino:
            case HisyeoParser.Cingi:
            case HisyeoParser.Cinobu:
            case HisyeoParser.Ciwindi:
            case HisyeoParser.Cies:
            case HisyeoParser.Cienxin:
            case HisyeoParser.Cikinil:
            case HisyeoParser.Cibon:
            case HisyeoParser.Cigilsu:
            case HisyeoParser.Cinzon:
            case HisyeoParser.Cuskido:
            case HisyeoParser.Cuonwun:
            case HisyeoParser.Cunyu:
            case HisyeoParser.Cuti:
            case HisyeoParser.Cui:
            case HisyeoParser.Cubu:
            case HisyeoParser.Cuxien:
            case HisyeoParser.Cunfu:
            case HisyeoParser.Cundol:
            case HisyeoParser.Sokofu:
            case HisyeoParser.Sohou:
            case HisyeoParser.Sokol:
            case HisyeoParser.Culci:
            case HisyeoParser.Sotnin:
            case HisyeoParser.Culul:
            case HisyeoParser.Soden:
            case HisyeoParser.Sodolun:
            case HisyeoParser.Sodilu:
            case HisyeoParser.Sobuni:
            case HisyeoParser.Sonkon:
            case HisyeoParser.Sofin:
            case HisyeoParser.Sonti:
            case HisyeoParser.Solilo:
            case HisyeoParser.Solwoc:
            case HisyeoParser.Sotun:
            case HisyeoParser.Sonsus:
            case HisyeoParser.Sohouk:
            case HisyeoParser.Sobo:
            case HisyeoParser.Ses:
            case HisyeoParser.Sondonos:
            case HisyeoParser.Soltustik:
            case HisyeoParser.Senwic:
            case HisyeoParser.Seki:
            case HisyeoParser.Sedu:
            case HisyeoParser.Semoi:
            case HisyeoParser.Sekiton:
            case HisyeoParser.Selbo:
            case HisyeoParser.Siskin:
            case HisyeoParser.Senzo:
            case HisyeoParser.Sel:
            case HisyeoParser.Siokbi:
            case HisyeoParser.Sieto:
            case HisyeoParser.Sinsi:
            case HisyeoParser.Sikot:
            case HisyeoParser.Sinexis:
            case HisyeoParser.Sintokmo:
            case HisyeoParser.Sikin:
            case HisyeoParser.Suhot:
            case HisyeoParser.Sukyunik:
            case HisyeoParser.Sufoun:
            case HisyeoParser.Sumon:
            case HisyeoParser.Sundibot:
            case HisyeoParser.Sunbulno:
            case HisyeoParser.Sunyotni:
            case HisyeoParser.Suit:
            case HisyeoParser.Sutuo:
            case HisyeoParser.Suson:
            case HisyeoParser.Xoinbo:
            case HisyeoParser.Subol:
            case HisyeoParser.Xohofec:
            case HisyeoParser.Sunbidu:
            case HisyeoParser.Xofo:
            case HisyeoParser.Xobek:
            case HisyeoParser.Xokon:
            case HisyeoParser.Xonluk:
            case HisyeoParser.Xoboi:
            case HisyeoParser.Xomutlo:
            case HisyeoParser.Xowose:
            case HisyeoParser.Xolu:
            case HisyeoParser.Xecinoc:
            case HisyeoParser.Xolxili:
            case HisyeoParser.Xemetsen:
            case HisyeoParser.Xon:
            case HisyeoParser.Xeti:
            case HisyeoParser.Xingo:
            case HisyeoParser.Xifon:
            case HisyeoParser.Xentil:
            case HisyeoParser.Xiulo:
            case HisyeoParser.Xiko:
            case HisyeoParser.Xidetli:
            case HisyeoParser.Xixulko:
            case HisyeoParser.Xisu:
            case HisyeoParser.Ximol:
            case HisyeoParser.Xincuon:
            case HisyeoParser.Ximu:
            case HisyeoParser.Xulmindo:
            case HisyeoParser.Xiyocu:
            case HisyeoParser.Xuto:
            case HisyeoParser.Xuk:
            case HisyeoParser.Doi:
            case HisyeoParser.Xunyu:
            case HisyeoParser.Xuxok:
            case HisyeoParser.Doinbi:
            case HisyeoParser.Dohil:
            case HisyeoParser.Dondun:
            case HisyeoParser.Dokcon:
            case HisyeoParser.Donus:
            case HisyeoParser.Dode:
            case HisyeoParser.Docui:
            case HisyeoParser.Donuxin:
            case HisyeoParser.Deku:
            case HisyeoParser.Des:
            case HisyeoParser.Dibo:
            case HisyeoParser.Dizel:
            case HisyeoParser.Detoi:
            case HisyeoParser.Dinci:
            case HisyeoParser.Didozu:
            case HisyeoParser.Dinzou:
            case HisyeoParser.Dile:
            case HisyeoParser.Dus:
            case HisyeoParser.Dukwelit:
            case HisyeoParser.Dumoko:
            case HisyeoParser.Duwoni:
            case HisyeoParser.Dui:
            case HisyeoParser.Duuncit:
            case HisyeoParser.Dusul:
            case HisyeoParser.Dundon:
            case HisyeoParser.Zoso:
            case HisyeoParser.Zomo:
            case HisyeoParser.Zoston:
            case HisyeoParser.Zomi:
            case HisyeoParser.Zonubi:
            case HisyeoParser.Zomuni:
            case HisyeoParser.Zonwul:
            case HisyeoParser.Zowo:
            case HisyeoParser.Zoi:
            case HisyeoParser.Zoloni:
            case HisyeoParser.Zohun:
            case HisyeoParser.Zoli:
            case HisyeoParser.Zogoc:
            case HisyeoParser.Zotesto:
            case HisyeoParser.Zelen:
            case HisyeoParser.Zensi:
            case HisyeoParser.Zesto:
            case HisyeoParser.Zik:
            case HisyeoParser.Zizime:
            case HisyeoParser.Ziyon:
            case HisyeoParser.Zigil:
            case HisyeoParser.Zinkon:
            case HisyeoParser.Zixitu:
            case HisyeoParser.Zingu:
            case HisyeoParser.Ziziyo:
            case HisyeoParser.Ziwit:
            case HisyeoParser.Zuko:
            case HisyeoParser.Zusbot:
            case HisyeoParser.Zilyois:
            case HisyeoParser.Zungo:
            case HisyeoParser.Zuntulu:
            case HisyeoParser.Zuhu:
            case HisyeoParser.Zunlo:
            case HisyeoParser.Boholon:
            case HisyeoParser.Bogo:
            case HisyeoParser.Botuk:
            case HisyeoParser.Bodi:
            case HisyeoParser.Bostofis:
            case HisyeoParser.Boxo:
            case HisyeoParser.Boboun:
            case HisyeoParser.Bono:
            case HisyeoParser.Botyoto:
            case HisyeoParser.Bonoxo:
            case HisyeoParser.Bolimot:
            case HisyeoParser.Bongosi:
            case HisyeoParser.Bole:
            case HisyeoParser.Boyok:
            case HisyeoParser.Bomoge:
            case HisyeoParser.Bolce:
            case HisyeoParser.Bonti:
            case HisyeoParser.Bokbun:
            case HisyeoParser.Bolute:
            case HisyeoParser.Bolfele:
            case HisyeoParser.Belisis:
            case HisyeoParser.Beiku:
            case HisyeoParser.Besu:
            case HisyeoParser.Belete:
            case HisyeoParser.Bindu:
            case HisyeoParser.Binleo:
            case HisyeoParser.Bitun:
            case HisyeoParser.Bilit:
            case HisyeoParser.Bikonte:
            case HisyeoParser.Biomu:
            case HisyeoParser.Bicuon:
            case HisyeoParser.Bisu:
            case HisyeoParser.Bibok:
            case HisyeoParser.Binhun:
            case HisyeoParser.Binton:
            case HisyeoParser.Buku:
            case HisyeoParser.Buswelin:
            case HisyeoParser.Bunxin:
            case HisyeoParser.Buyencok:
            case HisyeoParser.Bundu:
            case HisyeoParser.Bugot:
            case HisyeoParser.Buihi:
            case HisyeoParser.Busin:
            case HisyeoParser.Buslu:
            case HisyeoParser.Budogo:
            case HisyeoParser.Budiko:
            case HisyeoParser.Buzok:
            case HisyeoParser.Bumi:
            case HisyeoParser.Buntut:
            case HisyeoParser.Bunduki:
            case HisyeoParser.Fout:
            case HisyeoParser.Bulo:
            case HisyeoParser.Bulusi:
            case HisyeoParser.Bilus:
            case HisyeoParser.But:
            case HisyeoParser.Fonolon:
            case HisyeoParser.Fonmot:
            case HisyeoParser.Fonxin:
            case HisyeoParser.Folo:
            case HisyeoParser.Foko:
            case HisyeoParser.Fohon:
            case HisyeoParser.Fogicin:
            case HisyeoParser.Fodoloc:
            case HisyeoParser.Folni:
            case HisyeoParser.Fonfuk:
            case HisyeoParser.Fecko:
            case HisyeoParser.Fikwun:
            case HisyeoParser.Felkono:
            case HisyeoParser.Felcin:
            case HisyeoParser.Fenuo:
            case HisyeoParser.Fildonbun:
            case HisyeoParser.Fiectu:
            case HisyeoParser.Fitikos:
            case HisyeoParser.Fimosyos:
            case HisyeoParser.Ficwo:
            case HisyeoParser.Filo:
            case HisyeoParser.Fiyen:
            case HisyeoParser.Fun:
            case HisyeoParser.Funsut:
            case HisyeoParser.Funlit:
            case HisyeoParser.Fuongok:
            case HisyeoParser.Fukuxi:
            case HisyeoParser.Fuus:
            case HisyeoParser.Fuxubin:
            case HisyeoParser.Funbetsi:
            case HisyeoParser.Funlok:
            case HisyeoParser.Fiki:
            case HisyeoParser.Motuo:
            case HisyeoParser.Moskul:
            case HisyeoParser.Mocko:
            case HisyeoParser.Mozulis:
            case HisyeoParser.Moziko:
            case HisyeoParser.Mozun:
            case HisyeoParser.Momoki:
            case HisyeoParser.Moxo:
            case HisyeoParser.Montuksol:
            case HisyeoParser.Mongo:
            case HisyeoParser.Moi:
            case HisyeoParser.Mokofo:
            case HisyeoParser.Moto:
            case HisyeoParser.Mokwon:
            case HisyeoParser.Motowo:
            case HisyeoParser.Motifo:
            case HisyeoParser.Mocibo:
            case HisyeoParser.Mofi:
            case HisyeoParser.Mefus:
            case HisyeoParser.Metlios:
            case HisyeoParser.Meduson:
            case HisyeoParser.Monbili:
            case HisyeoParser.Menyuu:
            case HisyeoParser.Menus:
            case HisyeoParser.Mixofo:
            case HisyeoParser.Meloc:
            case HisyeoParser.Minyoto:
            case HisyeoParser.Minyo:
            case HisyeoParser.Miou:
            case HisyeoParser.Mikdol:
            case HisyeoParser.Miebil:
            case HisyeoParser.Miteten:
            case HisyeoParser.Mitmo:
            case HisyeoParser.Micin:
            case HisyeoParser.Miencok:
            case HisyeoParser.Mile:
            case HisyeoParser.Mihuon:
            case HisyeoParser.Muilo:
            case HisyeoParser.Mistu:
            case HisyeoParser.Muni:
            case HisyeoParser.Mutyu:
            case HisyeoParser.Muun:
            case HisyeoParser.Muesi:
            case HisyeoParser.Mukonun:
            case HisyeoParser.Muhoyon:
            case HisyeoParser.Mukno:
            case HisyeoParser.Mustokin:
            case HisyeoParser.Muxi:
            case HisyeoParser.Mufeu:
            case HisyeoParser.Noo:
            case HisyeoParser.Mulu:
            case HisyeoParser.Nokdo:
            case HisyeoParser.Muncu:
            case HisyeoParser.Nouku:
            case HisyeoParser.Nozi:
            case HisyeoParser.Non:
            case HisyeoParser.Nomu:
            case HisyeoParser.Noso:
            case HisyeoParser.Nonku:
            case HisyeoParser.Nodu:
            case HisyeoParser.Noyo:
            case HisyeoParser.Nonto:
            case HisyeoParser.Neigin:
            case HisyeoParser.No:
            case HisyeoParser.Nokso:
            case HisyeoParser.Noilu:
            case HisyeoParser.Nec:
            case HisyeoParser.Nexe:
            case HisyeoParser.Nebu:
            case HisyeoParser.Nendol:
            case HisyeoParser.Nexodi:
            case HisyeoParser.Neos:
            case HisyeoParser.Nelo:
            case HisyeoParser.Ni:
            case HisyeoParser.Nicu:
            case HisyeoParser.Nikful:
            case HisyeoParser.Niswi:
            case HisyeoParser.Nixin:
            case HisyeoParser.Nilol:
            case HisyeoParser.Nio:
            case HisyeoParser.Niok:
            case HisyeoParser.Niecni:
            case HisyeoParser.Nimu:
            case HisyeoParser.Nubuso:
            case HisyeoParser.Nucoto:
            case HisyeoParser.Nukulo:
            case HisyeoParser.Nungo:
            case HisyeoParser.Numuno:
            case HisyeoParser.Nulto:
            case HisyeoParser.Nuluhu:
            case HisyeoParser.Wohi:
            case HisyeoParser.Nuyo:
            case HisyeoParser.Wokut:
            case HisyeoParser.Nus:
            case HisyeoParser.Nulun:
            case HisyeoParser.Wodino:
            case HisyeoParser.Wokto:
            case HisyeoParser.Wonkuk:
            case HisyeoParser.Wobi:
            case HisyeoParser.Woyu:
            case HisyeoParser.Woloko:
            case HisyeoParser.Wowoe:
            case HisyeoParser.Welto:
            case HisyeoParser.Wolik:
            case HisyeoParser.Wexon:
            case HisyeoParser.Wikse:
            case HisyeoParser.Winit:
            case HisyeoParser.Wixonu:
            case HisyeoParser.Wixes:
            case HisyeoParser.Wibolo:
            case HisyeoParser.Wili:
            case HisyeoParser.Wuktomu:
            case HisyeoParser.Wuto:
            case HisyeoParser.Wutun:
            case HisyeoParser.Wik:
            case HisyeoParser.Wiluwo:
            case HisyeoParser.Wulus:
            case HisyeoParser.Wuot:
            case HisyeoParser.Losol:
            case HisyeoParser.Lohot:
            case HisyeoParser.Lozido:
            case HisyeoParser.Longi:
            case HisyeoParser.Lozo:
            case HisyeoParser.Lono:
            case HisyeoParser.Lolu:
            case HisyeoParser.Londuluk:
            case HisyeoParser.Loc:
            case HisyeoParser.Lonkin:
            case HisyeoParser.Leknek:
            case HisyeoParser.Lexetko:
            case HisyeoParser.Legefu:
            case HisyeoParser.Lefotol:
            case HisyeoParser.Lionxin:
            case HisyeoParser.Liule:
            case HisyeoParser.Lis:
            case HisyeoParser.Lito:
            case HisyeoParser.Libu:
            case HisyeoParser.Litiwe:
            case HisyeoParser.Listo:
            case HisyeoParser.Luhu:
            case HisyeoParser.Limien:
            case HisyeoParser.Lismu:
            case HisyeoParser.Luicu:
            case HisyeoParser.Luok:
            case HisyeoParser.Luko:
            case HisyeoParser.Lucik:
            case HisyeoParser.Lucku:
            case HisyeoParser.Youmok:
            case HisyeoParser.Youti:
            case HisyeoParser.Yokuntik:
            case HisyeoParser.Lunti:
            case HisyeoParser.Yoskinyo:
            case HisyeoParser.Yogo:
            case HisyeoParser.Yobe:
            case HisyeoParser.Yofuk:
            case HisyeoParser.Youli:
            case HisyeoParser.Yoldun:
            case HisyeoParser.Yonlus:
            case HisyeoParser.Youxin:
            case HisyeoParser.Yocno:
            case HisyeoParser.Yone:
            case HisyeoParser.Yinyunci:
            case HisyeoParser.Yinsuk:
            case HisyeoParser.Yumon:
            case HisyeoParser.Yukwoi:
                this.state = 141;
                this.nonVerbWord();
                this.state = 145;
                this._errHandler.sync(this);
                var _alt = this._interp.adaptivePredict(this._input,16,this._ctx)
                while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
                    if(_alt===1) {
                        this.state = 142;
                        this.modifierClause(); 
                    }
                    this.state = 147;
                    this._errHandler.sync(this);
                    _alt = this._interp.adaptivePredict(this._input,16,this._ctx);
                }

                break;
            case HisyeoParser.Xe:
            case HisyeoParser.Fos:
                this.state = 148;
                this.subordinateClause();
                break;
            default:
                throw new antlr4.error.NoViableAltException(this);
            }
            break;

        case 3:
            this.enterOuterAlt(localctx, 3);
            this.state = 151;
            this.nonVerbWord();
            break;

        case 4:
            this.enterOuterAlt(localctx, 4);
            this.state = 152;
            this.subordinateClause();
            this.state = 157;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,19,this._ctx);
            if(la_===1+1) {
                this.state = 154;
                this._errHandler.sync(this);
                _la = this._input.LA(1);
                if(_la===HisyeoParser.Ko || _la===HisyeoParser.Ci || _la===HisyeoParser.Ze || _la===HisyeoParser.Foxo || _la===HisyeoParser.Loicok || _la===HisyeoParser.Lotfen) {
                    this.state = 153;
                    this.postposition();
                }

                this.state = 156;
                this.match(HisyeoParser.Comma);

            }
            break;

        case 5:
            this.enterOuterAlt(localctx, 5);
            this.state = 159;
            this.match(HisyeoParser.ProperNoun);
            break;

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


function SubordinateClauseContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_subordinateClause;
    return this;
}

SubordinateClauseContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
SubordinateClauseContext.prototype.constructor = SubordinateClauseContext;

SubordinateClauseContext.prototype.Fos = function() {
    return this.getToken(HisyeoParser.Fos, 0);
};

SubordinateClauseContext.prototype.sentence = function() {
    return this.getTypedRuleContext(SentenceContext,0);
};

SubordinateClauseContext.prototype.prepParticle = function() {
    return this.getTypedRuleContext(PrepParticleContext,0);
};

SubordinateClauseContext.prototype.Xe = function() {
    return this.getToken(HisyeoParser.Xe, 0);
};

SubordinateClauseContext.prototype.restrictedSentence = function() {
    return this.getTypedRuleContext(RestrictedSentenceContext,0);
};

SubordinateClauseContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterSubordinateClause(this);
	}
};

SubordinateClauseContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitSubordinateClause(this);
	}
};

SubordinateClauseContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitSubordinateClause(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.SubordinateClauseContext = SubordinateClauseContext;

HisyeoParser.prototype.subordinateClause = function() {

    var localctx = new SubordinateClauseContext(this, this._ctx, this.state);
    this.enterRule(localctx, 12, HisyeoParser.RULE_subordinateClause);
    try {
        this.state = 169;
        this._errHandler.sync(this);
        switch(this._input.LA(1)) {
        case HisyeoParser.Fos:
            this.enterOuterAlt(localctx, 1);
            this.state = 162;
            this.match(HisyeoParser.Fos);
            this.state = 163;
            this.sentence();
            this.state = 165;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,21,this._ctx);
            if(la_===1) {
                this.state = 164;
                this.prepParticle();

            }
            break;
        case HisyeoParser.Xe:
            this.enterOuterAlt(localctx, 2);
            this.state = 167;
            this.match(HisyeoParser.Xe);
            this.state = 168;
            this.restrictedSentence();
            break;
        default:
            throw new antlr4.error.NoViableAltException(this);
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


function TransitiveVerbContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_transitiveVerb;
    return this;
}

TransitiveVerbContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
TransitiveVerbContext.prototype.constructor = TransitiveVerbContext;

TransitiveVerbContext.prototype.baseVerb = function() {
    return this.getTypedRuleContext(BaseVerbContext,0);
};

TransitiveVerbContext.prototype.Li = function() {
    return this.getToken(HisyeoParser.Li, 0);
};

TransitiveVerbContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterTransitiveVerb(this);
	}
};

TransitiveVerbContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitTransitiveVerb(this);
	}
};

TransitiveVerbContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitTransitiveVerb(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.TransitiveVerbContext = TransitiveVerbContext;

HisyeoParser.prototype.transitiveVerb = function() {

    var localctx = new TransitiveVerbContext(this, this._ctx, this.state);
    this.enterRule(localctx, 14, HisyeoParser.RULE_transitiveVerb);
    try {
        this.state = 173;
        this._errHandler.sync(this);
        switch(this._input.LA(1)) {
        case HisyeoParser.Outo:
        case HisyeoParser.Okulo:
        case HisyeoParser.Okot:
        case HisyeoParser.Ogolol:
        case HisyeoParser.Obulu:
        case HisyeoParser.Onkuol:
        case HisyeoParser.Onkonu:
        case HisyeoParser.Oncemon:
        case HisyeoParser.Ondo:
        case HisyeoParser.Oitun:
        case HisyeoParser.Oni:
        case HisyeoParser.Onton:
        case HisyeoParser.Icwon:
        case HisyeoParser.Isko:
        case HisyeoParser.Imon:
        case HisyeoParser.In:
        case HisyeoParser.Uskifo:
        case HisyeoParser.Unon:
        case HisyeoParser.Uslek:
        case HisyeoParser.Unhilun:
        case HisyeoParser.Hobiyo:
        case HisyeoParser.Hofo:
        case HisyeoParser.Hodoku:
        case HisyeoParser.Hefin:
        case HisyeoParser.Helgo:
        case HisyeoParser.Huke:
        case HisyeoParser.Hukun:
        case HisyeoParser.Husku:
        case HisyeoParser.Kon:
        case HisyeoParser.Kontol:
        case HisyeoParser.Koto:
        case HisyeoParser.Kos:
        case HisyeoParser.Koson:
        case HisyeoParser.Kondodu:
        case HisyeoParser.Kontesto:
        case HisyeoParser.Kelo:
        case HisyeoParser.Kiso:
        case HisyeoParser.Kududo:
        case HisyeoParser.Gomi:
        case HisyeoParser.Goniso:
        case HisyeoParser.Golo:
        case HisyeoParser.Golun:
        case HisyeoParser.Gocidon:
        case HisyeoParser.Guwolo:
        case HisyeoParser.Gufio:
        case HisyeoParser.Touyen:
        case HisyeoParser.Toswil:
        case HisyeoParser.Tenkin:
        case HisyeoParser.Tuluti:
        case HisyeoParser.Tuek:
        case HisyeoParser.Tuu:
        case HisyeoParser.Tulokon:
        case HisyeoParser.Conwebo:
        case HisyeoParser.Coufon:
        case HisyeoParser.Cixin:
        case HisyeoParser.Cifu:
        case HisyeoParser.Cihun:
        case HisyeoParser.Citse:
        case HisyeoParser.Cinli:
        case HisyeoParser.Cukto:
        case HisyeoParser.Cunliu:
        case HisyeoParser.Cuncion:
        case HisyeoParser.Cutne:
        case HisyeoParser.Culono:
        case HisyeoParser.Cudo:
        case HisyeoParser.Cufo:
        case HisyeoParser.Cungo:
        case HisyeoParser.Culosun:
        case HisyeoParser.Socok:
        case HisyeoParser.Sobole:
        case HisyeoParser.Sobis:
        case HisyeoParser.Somo:
        case HisyeoParser.Solu:
        case HisyeoParser.Seloho:
        case HisyeoParser.Sityo:
        case HisyeoParser.Siufo:
        case HisyeoParser.Suoxic:
        case HisyeoParser.Suko:
        case HisyeoParser.Xokulu:
        case HisyeoParser.Xobo:
        case HisyeoParser.Xontun:
        case HisyeoParser.Xefizec:
        case HisyeoParser.Xiufu:
        case HisyeoParser.Xiwon:
        case HisyeoParser.Xusten:
        case HisyeoParser.Doho:
        case HisyeoParser.Doicel:
        case HisyeoParser.Dokdogo:
        case HisyeoParser.Dodou:
        case HisyeoParser.Doknu:
        case HisyeoParser.Dostoc:
        case HisyeoParser.Deko:
        case HisyeoParser.Des:
        case HisyeoParser.Di:
        case HisyeoParser.Denemek:
        case HisyeoParser.Diyonde:
        case HisyeoParser.Duuhon:
        case HisyeoParser.Dubono:
        case HisyeoParser.Dustu:
        case HisyeoParser.Dungo:
        case HisyeoParser.Zohit:
        case HisyeoParser.Zicou:
        case HisyeoParser.Zuwobu:
        case HisyeoParser.Zuto:
        case HisyeoParser.Zuyi:
        case HisyeoParser.Boifon:
        case HisyeoParser.Bokofoc:
        case HisyeoParser.Boklon:
        case HisyeoParser.Bosol:
        case HisyeoParser.Betido:
        case HisyeoParser.Besol:
        case HisyeoParser.Belexu:
        case HisyeoParser.Beudo:
        case HisyeoParser.Besnehot:
        case HisyeoParser.Biek:
        case HisyeoParser.Bucono:
        case HisyeoParser.Buswen:
        case HisyeoParser.Fohoso:
        case HisyeoParser.Bemon:
        case HisyeoParser.Foko:
        case HisyeoParser.Folun:
        case HisyeoParser.Fisun:
        case HisyeoParser.Fiyuxit:
        case HisyeoParser.Fizi:
        case HisyeoParser.Fui:
        case HisyeoParser.Fulkoi:
        case HisyeoParser.Futsun:
        case HisyeoParser.Mokon:
        case HisyeoParser.Funbo:
        case HisyeoParser.Motsi:
        case HisyeoParser.Monodo:
        case HisyeoParser.Motsile:
        case HisyeoParser.Moniso:
        case HisyeoParser.Munyufo:
        case HisyeoParser.Muncoti:
        case HisyeoParser.Nocido:
        case HisyeoParser.Niwos:
        case HisyeoParser.Niltugu:
        case HisyeoParser.Wofok:
        case HisyeoParser.Wedo:
        case HisyeoParser.Weilun:
        case HisyeoParser.Weko:
        case HisyeoParser.Wetodu:
        case HisyeoParser.Wekeso:
        case HisyeoParser.Wetu:
        case HisyeoParser.Weloi:
        case HisyeoParser.Wuitsi:
        case HisyeoParser.Lobotol:
        case HisyeoParser.Lozic:
        case HisyeoParser.Liun:
        case HisyeoParser.Liubit:
        case HisyeoParser.Lufono:
        case HisyeoParser.Lunsol:
        case HisyeoParser.Yosten:
        case HisyeoParser.Yon:
        case HisyeoParser.Yundou:
        case HisyeoParser.Yunlon:
            this.enterOuterAlt(localctx, 1);
            this.state = 171;
            this.baseVerb();
            break;
        case HisyeoParser.Li:
            this.enterOuterAlt(localctx, 2);
            this.state = 172;
            this.match(HisyeoParser.Li);
            break;
        default:
            throw new antlr4.error.NoViableAltException(this);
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


function QuantityContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_quantity;
    return this;
}

QuantityContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
QuantityContext.prototype.constructor = QuantityContext;

QuantityContext.prototype.relativeQuantity = function() {
    return this.getTypedRuleContext(RelativeQuantityContext,0);
};

QuantityContext.prototype.nominalQuantity = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(NominalQuantityContext);
    } else {
        return this.getTypedRuleContext(NominalQuantityContext,i);
    }
};

QuantityContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterQuantity(this);
	}
};

QuantityContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitQuantity(this);
	}
};

QuantityContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitQuantity(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.QuantityContext = QuantityContext;

HisyeoParser.prototype.quantity = function() {

    var localctx = new QuantityContext(this, this._ctx, this.state);
    this.enterRule(localctx, 16, HisyeoParser.RULE_quantity);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 176;
        this._errHandler.sync(this);
        _la = this._input.LA(1);
        if(_la===HisyeoParser.Odigon || ((((_la - 53)) & ~0x1f) == 0 && ((1 << (_la - 53)) & ((1 << (HisyeoParser.Eswen - 53)) | (1 << (HisyeoParser.Eto - 53)) | (1 << (HisyeoParser.Ilik - 53)))) !== 0) || _la===HisyeoParser.Cihou || _la===HisyeoParser.Xokon || _la===HisyeoParser.Zotesto || _la===HisyeoParser.Buzok || _la===HisyeoParser.Felcin || _la===HisyeoParser.Moi || _la===HisyeoParser.Menus || _la===HisyeoParser.Youti) {
            this.state = 175;
            this.relativeQuantity();
        }

        this.state = 179; 
        this._errHandler.sync(this);
        var _alt = 1;
        do {
        	switch (_alt) {
        	case 1:
        		this.state = 178;
        		this.nominalQuantity();
        		break;
        	default:
        		throw new antlr4.error.NoViableAltException(this);
        	}
        	this.state = 181; 
        	this._errHandler.sync(this);
        	_alt = this._interp.adaptivePredict(this._input,25, this._ctx);
        } while ( _alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER );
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


function PrepositionContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_preposition;
    return this;
}

PrepositionContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
PrepositionContext.prototype.constructor = PrepositionContext;

PrepositionContext.prototype.prepParticle = function() {
    return this.getTypedRuleContext(PrepParticleContext,0);
};

PrepositionContext.prototype.prepPhrase = function() {
    return this.getTypedRuleContext(PrepPhraseContext,0);
};

PrepositionContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterPreposition(this);
	}
};

PrepositionContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitPreposition(this);
	}
};

PrepositionContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitPreposition(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.PrepositionContext = PrepositionContext;

HisyeoParser.prototype.preposition = function() {

    var localctx = new PrepositionContext(this, this._ctx, this.state);
    this.enterRule(localctx, 18, HisyeoParser.RULE_preposition);
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 183;
        this.prepParticle();
        this.state = 184;
        this.prepPhrase();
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


function PrepParticleContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_prepParticle;
    return this;
}

PrepParticleContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
PrepParticleContext.prototype.constructor = PrepParticleContext;

PrepParticleContext.prototype.U = function() {
    return this.getToken(HisyeoParser.U, 0);
};

PrepParticleContext.prototype.Ole = function() {
    return this.getToken(HisyeoParser.Ole, 0);
};

PrepParticleContext.prototype.Hon = function() {
    return this.getToken(HisyeoParser.Hon, 0);
};

PrepParticleContext.prototype.Til = function() {
    return this.getToken(HisyeoParser.Til, 0);
};

PrepParticleContext.prototype.Hoi = function() {
    return this.getToken(HisyeoParser.Hoi, 0);
};

PrepParticleContext.prototype.To = function() {
    return this.getToken(HisyeoParser.To, 0);
};

PrepParticleContext.prototype.Mut = function() {
    return this.getToken(HisyeoParser.Mut, 0);
};

PrepParticleContext.prototype.Ofek = function() {
    return this.getToken(HisyeoParser.Ofek, 0);
};

PrepParticleContext.prototype.Sun = function() {
    return this.getToken(HisyeoParser.Sun, 0);
};

PrepParticleContext.prototype.Bi = function() {
    return this.getToken(HisyeoParser.Bi, 0);
};

PrepParticleContext.prototype.Nenko = function() {
    return this.getToken(HisyeoParser.Nenko, 0);
};

PrepParticleContext.prototype.Oldis = function() {
    return this.getToken(HisyeoParser.Oldis, 0);
};

PrepParticleContext.prototype.Den = function() {
    return this.getToken(HisyeoParser.Den, 0);
};

PrepParticleContext.prototype.Lon = function() {
    return this.getToken(HisyeoParser.Lon, 0);
};

PrepParticleContext.prototype.Gitno = function() {
    return this.getToken(HisyeoParser.Gitno, 0);
};

PrepParticleContext.prototype.Misli = function() {
    return this.getToken(HisyeoParser.Misli, 0);
};

PrepParticleContext.prototype.Ilik = function() {
    return this.getToken(HisyeoParser.Ilik, 0);
};

PrepParticleContext.prototype.Cihou = function() {
    return this.getToken(HisyeoParser.Cihou, 0);
};

PrepParticleContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterPrepParticle(this);
	}
};

PrepParticleContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitPrepParticle(this);
	}
};

PrepParticleContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitPrepParticle(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.PrepParticleContext = PrepParticleContext;

HisyeoParser.prototype.prepParticle = function() {

    var localctx = new PrepParticleContext(this, this._ctx, this.state);
    this.enterRule(localctx, 20, HisyeoParser.RULE_prepParticle);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 186;
        _la = this._input.LA(1);
        if(!(((((_la - 26)) & ~0x1f) == 0 && ((1 << (_la - 26)) & ((1 << (HisyeoParser.Ofek - 26)) | (1 << (HisyeoParser.Oldis - 26)) | (1 << (HisyeoParser.Ole - 26)))) !== 0) || _la===HisyeoParser.Ilik || _la===HisyeoParser.U || _la===HisyeoParser.Hoi || _la===HisyeoParser.Hon || _la===HisyeoParser.Gitno || _la===HisyeoParser.To || _la===HisyeoParser.Til || _la===HisyeoParser.Cihou || _la===HisyeoParser.Sun || _la===HisyeoParser.Den || _la===HisyeoParser.Bi || _la===HisyeoParser.Misli || _la===HisyeoParser.Mut || _la===HisyeoParser.Nenko || _la===HisyeoParser.Lon)) {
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


function NounPhraseContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_nounPhrase;
    return this;
}

NounPhraseContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
NounPhraseContext.prototype.constructor = NounPhraseContext;

NounPhraseContext.prototype.subordinateClause = function() {
    return this.getTypedRuleContext(SubordinateClauseContext,0);
};

NounPhraseContext.prototype.quantity = function() {
    return this.getTypedRuleContext(QuantityContext,0);
};

NounPhraseContext.prototype.Comma = function() {
    return this.getToken(HisyeoParser.Comma, 0);
};

NounPhraseContext.prototype.modifierClause = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(ModifierClauseContext);
    } else {
        return this.getTypedRuleContext(ModifierClauseContext,i);
    }
};

NounPhraseContext.prototype.expandedWord = function() {
    return this.getTypedRuleContext(ExpandedWordContext,0);
};

NounPhraseContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterNounPhrase(this);
	}
};

NounPhraseContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitNounPhrase(this);
	}
};

NounPhraseContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitNounPhrase(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.NounPhraseContext = NounPhraseContext;

HisyeoParser.prototype.nounPhrase = function() {

    var localctx = new NounPhraseContext(this, this._ctx, this.state);
    this.enterRule(localctx, 22, HisyeoParser.RULE_nounPhrase);
    var _la = 0; // Token type
    try {
        this.state = 211;
        this._errHandler.sync(this);
        var la_ = this._interp.adaptivePredict(this._input,31,this._ctx);
        switch(la_) {
        case 1:
            this.enterOuterAlt(localctx, 1);
            this.state = 189;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===HisyeoParser.Odigon || ((((_la - 50)) & ~0x1f) == 0 && ((1 << (_la - 50)) & ((1 << (HisyeoParser.Eson - 50)) | (1 << (HisyeoParser.Onsu - 50)) | (1 << (HisyeoParser.Eswen - 50)) | (1 << (HisyeoParser.Elfu - 50)) | (1 << (HisyeoParser.Eto - 50)))) !== 0) || _la===HisyeoParser.Ilik || _la===HisyeoParser.Kinse || _la===HisyeoParser.Kut || ((((_la - 278)) & ~0x1f) == 0 && ((1 << (_la - 278)) & ((1 << (HisyeoParser.Tou - 278)) | (1 << (HisyeoParser.Telo - 278)) | (1 << (HisyeoParser.Tiu - 278)) | (1 << (HisyeoParser.Tukwos - 278)))) !== 0) || _la===HisyeoParser.Cihou || _la===HisyeoParser.Ses || _la===HisyeoParser.Xokon || _la===HisyeoParser.Xeti || _la===HisyeoParser.Xunyu || _la===HisyeoParser.Dus || ((((_la - 512)) & ~0x1f) == 0 && ((1 << (_la - 512)) & ((1 << (HisyeoParser.Dui - 512)) | (1 << (HisyeoParser.Zotesto - 512)) | (1 << (HisyeoParser.Ziyon - 512)))) !== 0) || _la===HisyeoParser.Bole || _la===HisyeoParser.Buzok || _la===HisyeoParser.Felcin || ((((_la - 660)) & ~0x1f) == 0 && ((1 << (_la - 660)) & ((1 << (HisyeoParser.Fiyen - 660)) | (1 << (HisyeoParser.Fun - 660)) | (1 << (HisyeoParser.Moi - 660)))) !== 0) || _la===HisyeoParser.Menus || _la===HisyeoParser.Nonku || _la===HisyeoParser.Niswi || _la===HisyeoParser.Youti) {
                this.state = 188;
                this.quantity();
            }

            this.state = 191;
            this.subordinateClause();
            this.state = 199;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,28,this._ctx);
            if(la_===1) {
                this.state = 192;
                this.match(HisyeoParser.Comma);
                this.state = 196;
                this._errHandler.sync(this);
                var _alt = this._interp.adaptivePredict(this._input,27,this._ctx)
                while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
                    if(_alt===1) {
                        this.state = 193;
                        this.modifierClause(); 
                    }
                    this.state = 198;
                    this._errHandler.sync(this);
                    _alt = this._interp.adaptivePredict(this._input,27,this._ctx);
                }


            }
            break;

        case 2:
            this.enterOuterAlt(localctx, 2);
            this.state = 202;
            this._errHandler.sync(this);
            var la_ = this._interp.adaptivePredict(this._input,29,this._ctx);
            if(la_===1) {
                this.state = 201;
                this.quantity();

            }
            this.state = 204;
            this.expandedWord();
            this.state = 208;
            this._errHandler.sync(this);
            var _alt = this._interp.adaptivePredict(this._input,30,this._ctx)
            while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
                if(_alt===1) {
                    this.state = 205;
                    this.modifierClause(); 
                }
                this.state = 210;
                this._errHandler.sync(this);
                _alt = this._interp.adaptivePredict(this._input,30,this._ctx);
            }

            break;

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


function PrepPhraseContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_prepPhrase;
    return this;
}

PrepPhraseContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
PrepPhraseContext.prototype.constructor = PrepPhraseContext;

PrepPhraseContext.prototype.nounPhrase = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(NounPhraseContext);
    } else {
        return this.getTypedRuleContext(NounPhraseContext,i);
    }
};

PrepPhraseContext.prototype.connector = function(i) {
    if(i===undefined) {
        i = null;
    }
    if(i===null) {
        return this.getTypedRuleContexts(ConnectorContext);
    } else {
        return this.getTypedRuleContext(ConnectorContext,i);
    }
};

PrepPhraseContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterPrepPhrase(this);
	}
};

PrepPhraseContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitPrepPhrase(this);
	}
};

PrepPhraseContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitPrepPhrase(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.PrepPhraseContext = PrepPhraseContext;

HisyeoParser.prototype.prepPhrase = function() {

    var localctx = new PrepPhraseContext(this, this._ctx, this.state);
    this.enterRule(localctx, 24, HisyeoParser.RULE_prepPhrase);
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 213;
        this.nounPhrase();
        this.state = 219;
        this._errHandler.sync(this);
        var _alt = this._interp.adaptivePredict(this._input,32,this._ctx)
        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
            if(_alt===1) {
                this.state = 214;
                this.connector();
                this.state = 215;
                this.nounPhrase(); 
            }
            this.state = 221;
            this._errHandler.sync(this);
            _alt = this._interp.adaptivePredict(this._input,32,this._ctx);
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


function ContentWordContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_contentWord;
    return this;
}

ContentWordContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
ContentWordContext.prototype.constructor = ContentWordContext;

ContentWordContext.prototype.baseNoun = function() {
    return this.getTypedRuleContext(BaseNounContext,0);
};

ContentWordContext.prototype.baseVerb = function() {
    return this.getTypedRuleContext(BaseVerbContext,0);
};

ContentWordContext.prototype.baseModifier = function() {
    return this.getTypedRuleContext(BaseModifierContext,0);
};

ContentWordContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterContentWord(this);
	}
};

ContentWordContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitContentWord(this);
	}
};

ContentWordContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitContentWord(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.ContentWordContext = ContentWordContext;

HisyeoParser.prototype.contentWord = function() {

    var localctx = new ContentWordContext(this, this._ctx, this.state);
    this.enterRule(localctx, 26, HisyeoParser.RULE_contentWord);
    try {
        this.state = 225;
        this._errHandler.sync(this);
        var la_ = this._interp.adaptivePredict(this._input,33,this._ctx);
        switch(la_) {
        case 1:
            this.enterOuterAlt(localctx, 1);
            this.state = 222;
            this.baseNoun();
            break;

        case 2:
            this.enterOuterAlt(localctx, 2);
            this.state = 223;
            this.baseVerb();
            break;

        case 3:
            this.enterOuterAlt(localctx, 3);
            this.state = 224;
            this.baseModifier();
            break;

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


function NonVerbWordContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_nonVerbWord;
    return this;
}

NonVerbWordContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
NonVerbWordContext.prototype.constructor = NonVerbWordContext;

NonVerbWordContext.prototype.pronoun = function() {
    return this.getTypedRuleContext(PronounContext,0);
};

NonVerbWordContext.prototype.relativeQuantity = function() {
    return this.getTypedRuleContext(RelativeQuantityContext,0);
};

NonVerbWordContext.prototype.nominalQuantity = function() {
    return this.getTypedRuleContext(NominalQuantityContext,0);
};

NonVerbWordContext.prototype.baseNoun = function() {
    return this.getTypedRuleContext(BaseNounContext,0);
};

NonVerbWordContext.prototype.baseModifier = function() {
    return this.getTypedRuleContext(BaseModifierContext,0);
};

NonVerbWordContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterNonVerbWord(this);
	}
};

NonVerbWordContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitNonVerbWord(this);
	}
};

NonVerbWordContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitNonVerbWord(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.NonVerbWordContext = NonVerbWordContext;

HisyeoParser.prototype.nonVerbWord = function() {

    var localctx = new NonVerbWordContext(this, this._ctx, this.state);
    this.enterRule(localctx, 28, HisyeoParser.RULE_nonVerbWord);
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 232;
        this._errHandler.sync(this);
        var la_ = this._interp.adaptivePredict(this._input,34,this._ctx);
        switch(la_) {
        case 1:
            this.state = 227;
            this.pronoun();
            break;

        case 2:
            this.state = 228;
            this.relativeQuantity();
            break;

        case 3:
            this.state = 229;
            this.nominalQuantity();
            break;

        case 4:
            this.state = 230;
            this.baseNoun();
            break;

        case 5:
            this.state = 231;
            this.baseModifier();
            break;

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


function ExpandedWordContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_expandedWord;
    return this;
}

ExpandedWordContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
ExpandedWordContext.prototype.constructor = ExpandedWordContext;

ExpandedWordContext.prototype.pronoun = function() {
    return this.getTypedRuleContext(PronounContext,0);
};

ExpandedWordContext.prototype.relativeQuantity = function() {
    return this.getTypedRuleContext(RelativeQuantityContext,0);
};

ExpandedWordContext.prototype.nominalQuantity = function() {
    return this.getTypedRuleContext(NominalQuantityContext,0);
};

ExpandedWordContext.prototype.contentWord = function() {
    return this.getTypedRuleContext(ContentWordContext,0);
};

ExpandedWordContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterExpandedWord(this);
	}
};

ExpandedWordContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitExpandedWord(this);
	}
};

ExpandedWordContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitExpandedWord(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.ExpandedWordContext = ExpandedWordContext;

HisyeoParser.prototype.expandedWord = function() {

    var localctx = new ExpandedWordContext(this, this._ctx, this.state);
    this.enterRule(localctx, 30, HisyeoParser.RULE_expandedWord);
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 238;
        this._errHandler.sync(this);
        var la_ = this._interp.adaptivePredict(this._input,35,this._ctx);
        switch(la_) {
        case 1:
            this.state = 234;
            this.pronoun();
            break;

        case 2:
            this.state = 235;
            this.relativeQuantity();
            break;

        case 3:
            this.state = 236;
            this.nominalQuantity();
            break;

        case 4:
            this.state = 237;
            this.contentWord();
            break;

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


function ContentParticlesContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_contentParticles;
    return this;
}

ContentParticlesContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
ContentParticlesContext.prototype.constructor = ContentParticlesContext;

ContentParticlesContext.prototype.In = function() {
    return this.getToken(HisyeoParser.In, 0);
};

ContentParticlesContext.prototype.Des = function() {
    return this.getToken(HisyeoParser.Des, 0);
};

ContentParticlesContext.prototype.Oni = function() {
    return this.getToken(HisyeoParser.Oni, 0);
};

ContentParticlesContext.prototype.Foko = function() {
    return this.getToken(HisyeoParser.Foko, 0);
};

ContentParticlesContext.prototype.Kon = function() {
    return this.getToken(HisyeoParser.Kon, 0);
};

ContentParticlesContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterContentParticles(this);
	}
};

ContentParticlesContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitContentParticles(this);
	}
};

ContentParticlesContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitContentParticles(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.ContentParticlesContext = ContentParticlesContext;

HisyeoParser.prototype.contentParticles = function() {

    var localctx = new ContentParticlesContext(this, this._ctx, this.state);
    this.enterRule(localctx, 32, HisyeoParser.RULE_contentParticles);
    var _la = 0; // Token type
    try {
        this.state = 248;
        this._errHandler.sync(this);
        switch(this._input.LA(1)) {
        case HisyeoParser.In:
        case HisyeoParser.Des:
            this.enterOuterAlt(localctx, 1);
            this.state = 240;
            _la = this._input.LA(1);
            if(!(_la===HisyeoParser.In || _la===HisyeoParser.Des)) {
            this._errHandler.recoverInline(this);
            }
            else {
            	this._errHandler.reportMatch(this);
                this.consume();
            }
            this.state = 242;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===HisyeoParser.Oni || _la===HisyeoParser.Kon || _la===HisyeoParser.Foko) {
                this.state = 241;
                _la = this._input.LA(1);
                if(!(_la===HisyeoParser.Oni || _la===HisyeoParser.Kon || _la===HisyeoParser.Foko)) {
                this._errHandler.recoverInline(this);
                }
                else {
                	this._errHandler.reportMatch(this);
                    this.consume();
                }
            }

            break;
        case HisyeoParser.Oni:
        case HisyeoParser.Kon:
        case HisyeoParser.Foko:
            this.enterOuterAlt(localctx, 2);
            this.state = 244;
            _la = this._input.LA(1);
            if(!(_la===HisyeoParser.Oni || _la===HisyeoParser.Kon || _la===HisyeoParser.Foko)) {
            this._errHandler.recoverInline(this);
            }
            else {
            	this._errHandler.reportMatch(this);
                this.consume();
            }
            this.state = 246;
            this._errHandler.sync(this);
            _la = this._input.LA(1);
            if(_la===HisyeoParser.In || _la===HisyeoParser.Des) {
                this.state = 245;
                _la = this._input.LA(1);
                if(!(_la===HisyeoParser.In || _la===HisyeoParser.Des)) {
                this._errHandler.recoverInline(this);
                }
                else {
                	this._errHandler.reportMatch(this);
                    this.consume();
                }
            }

            break;
        default:
            throw new antlr4.error.NoViableAltException(this);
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


function BaseVerbContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_baseVerb;
    return this;
}

BaseVerbContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
BaseVerbContext.prototype.constructor = BaseVerbContext;

BaseVerbContext.prototype.rawVerbs = function() {
    return this.getTypedRuleContext(RawVerbsContext,0);
};

BaseVerbContext.prototype.contentParticles = function() {
    return this.getTypedRuleContext(ContentParticlesContext,0);
};

BaseVerbContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterBaseVerb(this);
	}
};

BaseVerbContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitBaseVerb(this);
	}
};

BaseVerbContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitBaseVerb(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.BaseVerbContext = BaseVerbContext;

HisyeoParser.prototype.baseVerb = function() {

    var localctx = new BaseVerbContext(this, this._ctx, this.state);
    this.enterRule(localctx, 34, HisyeoParser.RULE_baseVerb);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 251;
        this._errHandler.sync(this);
        _la = this._input.LA(1);
        if(_la===HisyeoParser.Oni || _la===HisyeoParser.In || _la===HisyeoParser.Kon || _la===HisyeoParser.Des || _la===HisyeoParser.Foko) {
            this.state = 250;
            this.contentParticles();
        }

        this.state = 253;
        this.rawVerbs();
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


function VerbMarkerContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_verbMarker;
    return this;
}

VerbMarkerContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
VerbMarkerContext.prototype.constructor = VerbMarkerContext;

VerbMarkerContext.prototype.Koi = function() {
    return this.getToken(HisyeoParser.Koi, 0);
};

VerbMarkerContext.prototype.Bit = function() {
    return this.getToken(HisyeoParser.Bit, 0);
};

VerbMarkerContext.prototype.Kuu = function() {
    return this.getToken(HisyeoParser.Kuu, 0);
};

VerbMarkerContext.prototype.Ke = function() {
    return this.getToken(HisyeoParser.Ke, 0);
};

VerbMarkerContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterVerbMarker(this);
	}
};

VerbMarkerContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitVerbMarker(this);
	}
};

VerbMarkerContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitVerbMarker(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.VerbMarkerContext = VerbMarkerContext;

HisyeoParser.prototype.verbMarker = function() {

    var localctx = new VerbMarkerContext(this, this._ctx, this.state);
    this.enterRule(localctx, 36, HisyeoParser.RULE_verbMarker);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 255;
        _la = this._input.LA(1);
        if(!(_la===HisyeoParser.Koi || _la===HisyeoParser.Ke || _la===HisyeoParser.Kuu || _la===HisyeoParser.Bit)) {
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


function VerbModifierContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_verbModifier;
    return this;
}

VerbModifierContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
VerbModifierContext.prototype.constructor = VerbModifierContext;

VerbModifierContext.prototype.Yok = function() {
    return this.getToken(HisyeoParser.Yok, 0);
};

VerbModifierContext.prototype.Eo = function() {
    return this.getToken(HisyeoParser.Eo, 0);
};

VerbModifierContext.prototype.Si = function() {
    return this.getToken(HisyeoParser.Si, 0);
};

VerbModifierContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterVerbModifier(this);
	}
};

VerbModifierContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitVerbModifier(this);
	}
};

VerbModifierContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitVerbModifier(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.VerbModifierContext = VerbModifierContext;

HisyeoParser.prototype.verbModifier = function() {

    var localctx = new VerbModifierContext(this, this._ctx, this.state);
    this.enterRule(localctx, 38, HisyeoParser.RULE_verbModifier);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 257;
        _la = this._input.LA(1);
        if(!(_la===HisyeoParser.Eo || _la===HisyeoParser.Si || _la===HisyeoParser.Yok)) {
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


function BaseNounContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_baseNoun;
    return this;
}

BaseNounContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
BaseNounContext.prototype.constructor = BaseNounContext;

BaseNounContext.prototype.rawNouns = function() {
    return this.getTypedRuleContext(RawNounsContext,0);
};

BaseNounContext.prototype.contentParticles = function() {
    return this.getTypedRuleContext(ContentParticlesContext,0);
};

BaseNounContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterBaseNoun(this);
	}
};

BaseNounContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitBaseNoun(this);
	}
};

BaseNounContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitBaseNoun(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.BaseNounContext = BaseNounContext;

HisyeoParser.prototype.baseNoun = function() {

    var localctx = new BaseNounContext(this, this._ctx, this.state);
    this.enterRule(localctx, 40, HisyeoParser.RULE_baseNoun);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 260;
        this._errHandler.sync(this);
        _la = this._input.LA(1);
        if(_la===HisyeoParser.Oni || _la===HisyeoParser.In || _la===HisyeoParser.Kon || _la===HisyeoParser.Des || _la===HisyeoParser.Foko) {
            this.state = 259;
            this.contentParticles();
        }

        this.state = 262;
        this.rawNouns();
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


function BaseModifierContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_baseModifier;
    return this;
}

BaseModifierContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
BaseModifierContext.prototype.constructor = BaseModifierContext;

BaseModifierContext.prototype.rawModifiers = function() {
    return this.getTypedRuleContext(RawModifiersContext,0);
};

BaseModifierContext.prototype.contentParticles = function() {
    return this.getTypedRuleContext(ContentParticlesContext,0);
};

BaseModifierContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterBaseModifier(this);
	}
};

BaseModifierContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitBaseModifier(this);
	}
};

BaseModifierContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitBaseModifier(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.BaseModifierContext = BaseModifierContext;

HisyeoParser.prototype.baseModifier = function() {

    var localctx = new BaseModifierContext(this, this._ctx, this.state);
    this.enterRule(localctx, 42, HisyeoParser.RULE_baseModifier);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 265;
        this._errHandler.sync(this);
        _la = this._input.LA(1);
        if(_la===HisyeoParser.Oni || _la===HisyeoParser.In || _la===HisyeoParser.Kon || _la===HisyeoParser.Des || _la===HisyeoParser.Foko) {
            this.state = 264;
            this.contentParticles();
        }

        this.state = 267;
        this.rawModifiers();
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


function RelativeQuantityContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_relativeQuantity;
    return this;
}

RelativeQuantityContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
RelativeQuantityContext.prototype.constructor = RelativeQuantityContext;

RelativeQuantityContext.prototype.Odigon = function() {
    return this.getToken(HisyeoParser.Odigon, 0);
};

RelativeQuantityContext.prototype.Eswen = function() {
    return this.getToken(HisyeoParser.Eswen, 0);
};

RelativeQuantityContext.prototype.Eto = function() {
    return this.getToken(HisyeoParser.Eto, 0);
};

RelativeQuantityContext.prototype.Ilik = function() {
    return this.getToken(HisyeoParser.Ilik, 0);
};

RelativeQuantityContext.prototype.Cihou = function() {
    return this.getToken(HisyeoParser.Cihou, 0);
};

RelativeQuantityContext.prototype.Xokon = function() {
    return this.getToken(HisyeoParser.Xokon, 0);
};

RelativeQuantityContext.prototype.Zotesto = function() {
    return this.getToken(HisyeoParser.Zotesto, 0);
};

RelativeQuantityContext.prototype.Buzok = function() {
    return this.getToken(HisyeoParser.Buzok, 0);
};

RelativeQuantityContext.prototype.Felcin = function() {
    return this.getToken(HisyeoParser.Felcin, 0);
};

RelativeQuantityContext.prototype.Moi = function() {
    return this.getToken(HisyeoParser.Moi, 0);
};

RelativeQuantityContext.prototype.Menus = function() {
    return this.getToken(HisyeoParser.Menus, 0);
};

RelativeQuantityContext.prototype.Youti = function() {
    return this.getToken(HisyeoParser.Youti, 0);
};

RelativeQuantityContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterRelativeQuantity(this);
	}
};

RelativeQuantityContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitRelativeQuantity(this);
	}
};

RelativeQuantityContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitRelativeQuantity(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.RelativeQuantityContext = RelativeQuantityContext;

HisyeoParser.prototype.relativeQuantity = function() {

    var localctx = new RelativeQuantityContext(this, this._ctx, this.state);
    this.enterRule(localctx, 44, HisyeoParser.RULE_relativeQuantity);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 269;
        _la = this._input.LA(1);
        if(!(_la===HisyeoParser.Odigon || ((((_la - 53)) & ~0x1f) == 0 && ((1 << (_la - 53)) & ((1 << (HisyeoParser.Eswen - 53)) | (1 << (HisyeoParser.Eto - 53)) | (1 << (HisyeoParser.Ilik - 53)))) !== 0) || _la===HisyeoParser.Cihou || _la===HisyeoParser.Xokon || _la===HisyeoParser.Zotesto || _la===HisyeoParser.Buzok || _la===HisyeoParser.Felcin || _la===HisyeoParser.Moi || _la===HisyeoParser.Menus || _la===HisyeoParser.Youti)) {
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


function NominalQuantityContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_nominalQuantity;
    return this;
}

NominalQuantityContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
NominalQuantityContext.prototype.constructor = NominalQuantityContext;

NominalQuantityContext.prototype.Onsu = function() {
    return this.getToken(HisyeoParser.Onsu, 0);
};

NominalQuantityContext.prototype.Kinse = function() {
    return this.getToken(HisyeoParser.Kinse, 0);
};

NominalQuantityContext.prototype.Kut = function() {
    return this.getToken(HisyeoParser.Kut, 0);
};

NominalQuantityContext.prototype.Tou = function() {
    return this.getToken(HisyeoParser.Tou, 0);
};

NominalQuantityContext.prototype.Telo = function() {
    return this.getToken(HisyeoParser.Telo, 0);
};

NominalQuantityContext.prototype.Tiu = function() {
    return this.getToken(HisyeoParser.Tiu, 0);
};

NominalQuantityContext.prototype.Eson = function() {
    return this.getToken(HisyeoParser.Eson, 0);
};

NominalQuantityContext.prototype.Tukwos = function() {
    return this.getToken(HisyeoParser.Tukwos, 0);
};

NominalQuantityContext.prototype.Elfu = function() {
    return this.getToken(HisyeoParser.Elfu, 0);
};

NominalQuantityContext.prototype.Fun = function() {
    return this.getToken(HisyeoParser.Fun, 0);
};

NominalQuantityContext.prototype.Niswi = function() {
    return this.getToken(HisyeoParser.Niswi, 0);
};

NominalQuantityContext.prototype.Ses = function() {
    return this.getToken(HisyeoParser.Ses, 0);
};

NominalQuantityContext.prototype.Xeti = function() {
    return this.getToken(HisyeoParser.Xeti, 0);
};

NominalQuantityContext.prototype.Xunyu = function() {
    return this.getToken(HisyeoParser.Xunyu, 0);
};

NominalQuantityContext.prototype.Dus = function() {
    return this.getToken(HisyeoParser.Dus, 0);
};

NominalQuantityContext.prototype.Dui = function() {
    return this.getToken(HisyeoParser.Dui, 0);
};

NominalQuantityContext.prototype.Ziyon = function() {
    return this.getToken(HisyeoParser.Ziyon, 0);
};

NominalQuantityContext.prototype.Bole = function() {
    return this.getToken(HisyeoParser.Bole, 0);
};

NominalQuantityContext.prototype.Fiyen = function() {
    return this.getToken(HisyeoParser.Fiyen, 0);
};

NominalQuantityContext.prototype.Nonku = function() {
    return this.getToken(HisyeoParser.Nonku, 0);
};

NominalQuantityContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterNominalQuantity(this);
	}
};

NominalQuantityContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitNominalQuantity(this);
	}
};

NominalQuantityContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitNominalQuantity(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.NominalQuantityContext = NominalQuantityContext;

HisyeoParser.prototype.nominalQuantity = function() {

    var localctx = new NominalQuantityContext(this, this._ctx, this.state);
    this.enterRule(localctx, 46, HisyeoParser.RULE_nominalQuantity);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 271;
        _la = this._input.LA(1);
        if(!(((((_la - 50)) & ~0x1f) == 0 && ((1 << (_la - 50)) & ((1 << (HisyeoParser.Eson - 50)) | (1 << (HisyeoParser.Onsu - 50)) | (1 << (HisyeoParser.Elfu - 50)))) !== 0) || _la===HisyeoParser.Kinse || _la===HisyeoParser.Kut || ((((_la - 278)) & ~0x1f) == 0 && ((1 << (_la - 278)) & ((1 << (HisyeoParser.Tou - 278)) | (1 << (HisyeoParser.Telo - 278)) | (1 << (HisyeoParser.Tiu - 278)) | (1 << (HisyeoParser.Tukwos - 278)))) !== 0) || _la===HisyeoParser.Ses || _la===HisyeoParser.Xeti || _la===HisyeoParser.Xunyu || _la===HisyeoParser.Dus || _la===HisyeoParser.Dui || _la===HisyeoParser.Ziyon || _la===HisyeoParser.Bole || _la===HisyeoParser.Fiyen || _la===HisyeoParser.Fun || _la===HisyeoParser.Nonku || _la===HisyeoParser.Niswi)) {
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


function PostpositionContext(parser, parent, invokingState) {
	if(parent===undefined) {
	    parent = null;
	}
	if(invokingState===undefined || invokingState===null) {
		invokingState = -1;
	}
	antlr4.ParserRuleContext.call(this, parent, invokingState);
    this.parser = parser;
    this.ruleIndex = HisyeoParser.RULE_postposition;
    return this;
}

PostpositionContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
PostpositionContext.prototype.constructor = PostpositionContext;

PostpositionContext.prototype.Ko = function() {
    return this.getToken(HisyeoParser.Ko, 0);
};

PostpositionContext.prototype.Ci = function() {
    return this.getToken(HisyeoParser.Ci, 0);
};

PostpositionContext.prototype.Ze = function() {
    return this.getToken(HisyeoParser.Ze, 0);
};

PostpositionContext.prototype.Foxo = function() {
    return this.getToken(HisyeoParser.Foxo, 0);
};

PostpositionContext.prototype.Lotfen = function() {
    return this.getToken(HisyeoParser.Lotfen, 0);
};

PostpositionContext.prototype.Loicok = function() {
    return this.getToken(HisyeoParser.Loicok, 0);
};

PostpositionContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterPostposition(this);
	}
};

PostpositionContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitPostposition(this);
	}
};

PostpositionContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitPostposition(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.PostpositionContext = PostpositionContext;

HisyeoParser.prototype.postposition = function() {

    var localctx = new PostpositionContext(this, this._ctx, this.state);
    this.enterRule(localctx, 48, HisyeoParser.RULE_postposition);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 273;
        _la = this._input.LA(1);
        if(!(_la===HisyeoParser.Ko || _la===HisyeoParser.Ci || _la===HisyeoParser.Ze || _la===HisyeoParser.Foxo || _la===HisyeoParser.Loicok || _la===HisyeoParser.Lotfen)) {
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
    this.ruleIndex = HisyeoParser.RULE_pronoun;
    return this;
}

PronounContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
PronounContext.prototype.constructor = PronounContext;

PronounContext.prototype.Ozuul = function() {
    return this.getToken(HisyeoParser.Ozuul, 0);
};

PronounContext.prototype.Ono = function() {
    return this.getToken(HisyeoParser.Ono, 0);
};

PronounContext.prototype.Ofo = function() {
    return this.getToken(HisyeoParser.Ofo, 0);
};

PronounContext.prototype.Ulyo = function() {
    return this.getToken(HisyeoParser.Ulyo, 0);
};

PronounContext.prototype.Cizi = function() {
    return this.getToken(HisyeoParser.Cizi, 0);
};

PronounContext.prototype.Dizel = function() {
    return this.getToken(HisyeoParser.Dizel, 0);
};

PronounContext.prototype.Zik = function() {
    return this.getToken(HisyeoParser.Zik, 0);
};

PronounContext.prototype.Noyo = function() {
    return this.getToken(HisyeoParser.Noyo, 0);
};

PronounContext.prototype.Ni = function() {
    return this.getToken(HisyeoParser.Ni, 0);
};

PronounContext.prototype.Nio = function() {
    return this.getToken(HisyeoParser.Nio, 0);
};

PronounContext.prototype.Nimu = function() {
    return this.getToken(HisyeoParser.Nimu, 0);
};

PronounContext.prototype.Nus = function() {
    return this.getToken(HisyeoParser.Nus, 0);
};

PronounContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterPronoun(this);
	}
};

PronounContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitPronoun(this);
	}
};

PronounContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitPronoun(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.PronounContext = PronounContext;

HisyeoParser.prototype.pronoun = function() {

    var localctx = new PronounContext(this, this._ctx, this.state);
    this.enterRule(localctx, 50, HisyeoParser.RULE_pronoun);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 275;
        _la = this._input.LA(1);
        if(!(((((_la - 21)) & ~0x1f) == 0 && ((1 << (_la - 21)) & ((1 << (HisyeoParser.Ozuul - 21)) | (1 << (HisyeoParser.Ono - 21)) | (1 << (HisyeoParser.Ofo - 21)))) !== 0) || _la===HisyeoParser.Ulyo || _la===HisyeoParser.Cizi || _la===HisyeoParser.Dizel || _la===HisyeoParser.Zik || ((((_la - 745)) & ~0x1f) == 0 && ((1 << (_la - 745)) & ((1 << (HisyeoParser.Noyo - 745)) | (1 << (HisyeoParser.Ni - 745)) | (1 << (HisyeoParser.Nio - 745)) | (1 << (HisyeoParser.Nimu - 745)))) !== 0) || _la===HisyeoParser.Nus)) {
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
    this.ruleIndex = HisyeoParser.RULE_rawVerbs;
    return this;
}

RawVerbsContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
RawVerbsContext.prototype.constructor = RawVerbsContext;

RawVerbsContext.prototype.Outo = function() {
    return this.getToken(HisyeoParser.Outo, 0);
};

RawVerbsContext.prototype.Okot = function() {
    return this.getToken(HisyeoParser.Okot, 0);
};

RawVerbsContext.prototype.Okulo = function() {
    return this.getToken(HisyeoParser.Okulo, 0);
};

RawVerbsContext.prototype.Ogolol = function() {
    return this.getToken(HisyeoParser.Ogolol, 0);
};

RawVerbsContext.prototype.Obulu = function() {
    return this.getToken(HisyeoParser.Obulu, 0);
};

RawVerbsContext.prototype.Onkonu = function() {
    return this.getToken(HisyeoParser.Onkonu, 0);
};

RawVerbsContext.prototype.Onkuol = function() {
    return this.getToken(HisyeoParser.Onkuol, 0);
};

RawVerbsContext.prototype.Oncemon = function() {
    return this.getToken(HisyeoParser.Oncemon, 0);
};

RawVerbsContext.prototype.Ondo = function() {
    return this.getToken(HisyeoParser.Ondo, 0);
};

RawVerbsContext.prototype.Oitun = function() {
    return this.getToken(HisyeoParser.Oitun, 0);
};

RawVerbsContext.prototype.Onton = function() {
    return this.getToken(HisyeoParser.Onton, 0);
};

RawVerbsContext.prototype.Isko = function() {
    return this.getToken(HisyeoParser.Isko, 0);
};

RawVerbsContext.prototype.Imon = function() {
    return this.getToken(HisyeoParser.Imon, 0);
};

RawVerbsContext.prototype.Icwon = function() {
    return this.getToken(HisyeoParser.Icwon, 0);
};

RawVerbsContext.prototype.Uskifo = function() {
    return this.getToken(HisyeoParser.Uskifo, 0);
};

RawVerbsContext.prototype.Unon = function() {
    return this.getToken(HisyeoParser.Unon, 0);
};

RawVerbsContext.prototype.Uslek = function() {
    return this.getToken(HisyeoParser.Uslek, 0);
};

RawVerbsContext.prototype.Unhilun = function() {
    return this.getToken(HisyeoParser.Unhilun, 0);
};

RawVerbsContext.prototype.Hobiyo = function() {
    return this.getToken(HisyeoParser.Hobiyo, 0);
};

RawVerbsContext.prototype.Hofo = function() {
    return this.getToken(HisyeoParser.Hofo, 0);
};

RawVerbsContext.prototype.Hodoku = function() {
    return this.getToken(HisyeoParser.Hodoku, 0);
};

RawVerbsContext.prototype.Hefin = function() {
    return this.getToken(HisyeoParser.Hefin, 0);
};

RawVerbsContext.prototype.Helgo = function() {
    return this.getToken(HisyeoParser.Helgo, 0);
};

RawVerbsContext.prototype.Huke = function() {
    return this.getToken(HisyeoParser.Huke, 0);
};

RawVerbsContext.prototype.Hukun = function() {
    return this.getToken(HisyeoParser.Hukun, 0);
};

RawVerbsContext.prototype.Husku = function() {
    return this.getToken(HisyeoParser.Husku, 0);
};

RawVerbsContext.prototype.Kontol = function() {
    return this.getToken(HisyeoParser.Kontol, 0);
};

RawVerbsContext.prototype.Koto = function() {
    return this.getToken(HisyeoParser.Koto, 0);
};

RawVerbsContext.prototype.Kos = function() {
    return this.getToken(HisyeoParser.Kos, 0);
};

RawVerbsContext.prototype.Koson = function() {
    return this.getToken(HisyeoParser.Koson, 0);
};

RawVerbsContext.prototype.Kontesto = function() {
    return this.getToken(HisyeoParser.Kontesto, 0);
};

RawVerbsContext.prototype.Kondodu = function() {
    return this.getToken(HisyeoParser.Kondodu, 0);
};

RawVerbsContext.prototype.Kelo = function() {
    return this.getToken(HisyeoParser.Kelo, 0);
};

RawVerbsContext.prototype.Kiso = function() {
    return this.getToken(HisyeoParser.Kiso, 0);
};

RawVerbsContext.prototype.Kududo = function() {
    return this.getToken(HisyeoParser.Kududo, 0);
};

RawVerbsContext.prototype.Gomi = function() {
    return this.getToken(HisyeoParser.Gomi, 0);
};

RawVerbsContext.prototype.Goniso = function() {
    return this.getToken(HisyeoParser.Goniso, 0);
};

RawVerbsContext.prototype.Golun = function() {
    return this.getToken(HisyeoParser.Golun, 0);
};

RawVerbsContext.prototype.Golo = function() {
    return this.getToken(HisyeoParser.Golo, 0);
};

RawVerbsContext.prototype.Gocidon = function() {
    return this.getToken(HisyeoParser.Gocidon, 0);
};

RawVerbsContext.prototype.Gufio = function() {
    return this.getToken(HisyeoParser.Gufio, 0);
};

RawVerbsContext.prototype.Guwolo = function() {
    return this.getToken(HisyeoParser.Guwolo, 0);
};

RawVerbsContext.prototype.Toswil = function() {
    return this.getToken(HisyeoParser.Toswil, 0);
};

RawVerbsContext.prototype.Touyen = function() {
    return this.getToken(HisyeoParser.Touyen, 0);
};

RawVerbsContext.prototype.Tenkin = function() {
    return this.getToken(HisyeoParser.Tenkin, 0);
};

RawVerbsContext.prototype.Tuluti = function() {
    return this.getToken(HisyeoParser.Tuluti, 0);
};

RawVerbsContext.prototype.Tuek = function() {
    return this.getToken(HisyeoParser.Tuek, 0);
};

RawVerbsContext.prototype.Tuu = function() {
    return this.getToken(HisyeoParser.Tuu, 0);
};

RawVerbsContext.prototype.Tulokon = function() {
    return this.getToken(HisyeoParser.Tulokon, 0);
};

RawVerbsContext.prototype.Conwebo = function() {
    return this.getToken(HisyeoParser.Conwebo, 0);
};

RawVerbsContext.prototype.Coufon = function() {
    return this.getToken(HisyeoParser.Coufon, 0);
};

RawVerbsContext.prototype.Cixin = function() {
    return this.getToken(HisyeoParser.Cixin, 0);
};

RawVerbsContext.prototype.Cifu = function() {
    return this.getToken(HisyeoParser.Cifu, 0);
};

RawVerbsContext.prototype.Cihun = function() {
    return this.getToken(HisyeoParser.Cihun, 0);
};

RawVerbsContext.prototype.Citse = function() {
    return this.getToken(HisyeoParser.Citse, 0);
};

RawVerbsContext.prototype.Cukto = function() {
    return this.getToken(HisyeoParser.Cukto, 0);
};

RawVerbsContext.prototype.Cinli = function() {
    return this.getToken(HisyeoParser.Cinli, 0);
};

RawVerbsContext.prototype.Cutne = function() {
    return this.getToken(HisyeoParser.Cutne, 0);
};

RawVerbsContext.prototype.Cuncion = function() {
    return this.getToken(HisyeoParser.Cuncion, 0);
};

RawVerbsContext.prototype.Cunliu = function() {
    return this.getToken(HisyeoParser.Cunliu, 0);
};

RawVerbsContext.prototype.Culono = function() {
    return this.getToken(HisyeoParser.Culono, 0);
};

RawVerbsContext.prototype.Cudo = function() {
    return this.getToken(HisyeoParser.Cudo, 0);
};

RawVerbsContext.prototype.Cufo = function() {
    return this.getToken(HisyeoParser.Cufo, 0);
};

RawVerbsContext.prototype.Cungo = function() {
    return this.getToken(HisyeoParser.Cungo, 0);
};

RawVerbsContext.prototype.Culosun = function() {
    return this.getToken(HisyeoParser.Culosun, 0);
};

RawVerbsContext.prototype.Socok = function() {
    return this.getToken(HisyeoParser.Socok, 0);
};

RawVerbsContext.prototype.Sobole = function() {
    return this.getToken(HisyeoParser.Sobole, 0);
};

RawVerbsContext.prototype.Somo = function() {
    return this.getToken(HisyeoParser.Somo, 0);
};

RawVerbsContext.prototype.Sobis = function() {
    return this.getToken(HisyeoParser.Sobis, 0);
};

RawVerbsContext.prototype.Solu = function() {
    return this.getToken(HisyeoParser.Solu, 0);
};

RawVerbsContext.prototype.Seloho = function() {
    return this.getToken(HisyeoParser.Seloho, 0);
};

RawVerbsContext.prototype.Sityo = function() {
    return this.getToken(HisyeoParser.Sityo, 0);
};

RawVerbsContext.prototype.Siufo = function() {
    return this.getToken(HisyeoParser.Siufo, 0);
};

RawVerbsContext.prototype.Suoxic = function() {
    return this.getToken(HisyeoParser.Suoxic, 0);
};

RawVerbsContext.prototype.Suko = function() {
    return this.getToken(HisyeoParser.Suko, 0);
};

RawVerbsContext.prototype.Xokulu = function() {
    return this.getToken(HisyeoParser.Xokulu, 0);
};

RawVerbsContext.prototype.Xobo = function() {
    return this.getToken(HisyeoParser.Xobo, 0);
};

RawVerbsContext.prototype.Xontun = function() {
    return this.getToken(HisyeoParser.Xontun, 0);
};

RawVerbsContext.prototype.Xefizec = function() {
    return this.getToken(HisyeoParser.Xefizec, 0);
};

RawVerbsContext.prototype.Xiufu = function() {
    return this.getToken(HisyeoParser.Xiufu, 0);
};

RawVerbsContext.prototype.Xiwon = function() {
    return this.getToken(HisyeoParser.Xiwon, 0);
};

RawVerbsContext.prototype.Xusten = function() {
    return this.getToken(HisyeoParser.Xusten, 0);
};

RawVerbsContext.prototype.Doho = function() {
    return this.getToken(HisyeoParser.Doho, 0);
};

RawVerbsContext.prototype.Doicel = function() {
    return this.getToken(HisyeoParser.Doicel, 0);
};

RawVerbsContext.prototype.Dokdogo = function() {
    return this.getToken(HisyeoParser.Dokdogo, 0);
};

RawVerbsContext.prototype.Doknu = function() {
    return this.getToken(HisyeoParser.Doknu, 0);
};

RawVerbsContext.prototype.Dodou = function() {
    return this.getToken(HisyeoParser.Dodou, 0);
};

RawVerbsContext.prototype.Dostoc = function() {
    return this.getToken(HisyeoParser.Dostoc, 0);
};

RawVerbsContext.prototype.Deko = function() {
    return this.getToken(HisyeoParser.Deko, 0);
};

RawVerbsContext.prototype.Denemek = function() {
    return this.getToken(HisyeoParser.Denemek, 0);
};

RawVerbsContext.prototype.Di = function() {
    return this.getToken(HisyeoParser.Di, 0);
};

RawVerbsContext.prototype.Diyonde = function() {
    return this.getToken(HisyeoParser.Diyonde, 0);
};

RawVerbsContext.prototype.Duuhon = function() {
    return this.getToken(HisyeoParser.Duuhon, 0);
};

RawVerbsContext.prototype.Dustu = function() {
    return this.getToken(HisyeoParser.Dustu, 0);
};

RawVerbsContext.prototype.Dungo = function() {
    return this.getToken(HisyeoParser.Dungo, 0);
};

RawVerbsContext.prototype.Dubono = function() {
    return this.getToken(HisyeoParser.Dubono, 0);
};

RawVerbsContext.prototype.Zohit = function() {
    return this.getToken(HisyeoParser.Zohit, 0);
};

RawVerbsContext.prototype.Zicou = function() {
    return this.getToken(HisyeoParser.Zicou, 0);
};

RawVerbsContext.prototype.Zuwobu = function() {
    return this.getToken(HisyeoParser.Zuwobu, 0);
};

RawVerbsContext.prototype.Zuto = function() {
    return this.getToken(HisyeoParser.Zuto, 0);
};

RawVerbsContext.prototype.Zuyi = function() {
    return this.getToken(HisyeoParser.Zuyi, 0);
};

RawVerbsContext.prototype.Boifon = function() {
    return this.getToken(HisyeoParser.Boifon, 0);
};

RawVerbsContext.prototype.Bokofoc = function() {
    return this.getToken(HisyeoParser.Bokofoc, 0);
};

RawVerbsContext.prototype.Bosol = function() {
    return this.getToken(HisyeoParser.Bosol, 0);
};

RawVerbsContext.prototype.Boklon = function() {
    return this.getToken(HisyeoParser.Boklon, 0);
};

RawVerbsContext.prototype.Betido = function() {
    return this.getToken(HisyeoParser.Betido, 0);
};

RawVerbsContext.prototype.Besol = function() {
    return this.getToken(HisyeoParser.Besol, 0);
};

RawVerbsContext.prototype.Belexu = function() {
    return this.getToken(HisyeoParser.Belexu, 0);
};

RawVerbsContext.prototype.Besnehot = function() {
    return this.getToken(HisyeoParser.Besnehot, 0);
};

RawVerbsContext.prototype.Beudo = function() {
    return this.getToken(HisyeoParser.Beudo, 0);
};

RawVerbsContext.prototype.Bemon = function() {
    return this.getToken(HisyeoParser.Bemon, 0);
};

RawVerbsContext.prototype.Biek = function() {
    return this.getToken(HisyeoParser.Biek, 0);
};

RawVerbsContext.prototype.Bucono = function() {
    return this.getToken(HisyeoParser.Bucono, 0);
};

RawVerbsContext.prototype.Buswen = function() {
    return this.getToken(HisyeoParser.Buswen, 0);
};

RawVerbsContext.prototype.Fohoso = function() {
    return this.getToken(HisyeoParser.Fohoso, 0);
};

RawVerbsContext.prototype.Folun = function() {
    return this.getToken(HisyeoParser.Folun, 0);
};

RawVerbsContext.prototype.Fisun = function() {
    return this.getToken(HisyeoParser.Fisun, 0);
};

RawVerbsContext.prototype.Fiyuxit = function() {
    return this.getToken(HisyeoParser.Fiyuxit, 0);
};

RawVerbsContext.prototype.Fizi = function() {
    return this.getToken(HisyeoParser.Fizi, 0);
};

RawVerbsContext.prototype.Fui = function() {
    return this.getToken(HisyeoParser.Fui, 0);
};

RawVerbsContext.prototype.Fulkoi = function() {
    return this.getToken(HisyeoParser.Fulkoi, 0);
};

RawVerbsContext.prototype.Futsun = function() {
    return this.getToken(HisyeoParser.Futsun, 0);
};

RawVerbsContext.prototype.Funbo = function() {
    return this.getToken(HisyeoParser.Funbo, 0);
};

RawVerbsContext.prototype.Mokon = function() {
    return this.getToken(HisyeoParser.Mokon, 0);
};

RawVerbsContext.prototype.Motsi = function() {
    return this.getToken(HisyeoParser.Motsi, 0);
};

RawVerbsContext.prototype.Monodo = function() {
    return this.getToken(HisyeoParser.Monodo, 0);
};

RawVerbsContext.prototype.Motsile = function() {
    return this.getToken(HisyeoParser.Motsile, 0);
};

RawVerbsContext.prototype.Moniso = function() {
    return this.getToken(HisyeoParser.Moniso, 0);
};

RawVerbsContext.prototype.Muncoti = function() {
    return this.getToken(HisyeoParser.Muncoti, 0);
};

RawVerbsContext.prototype.Nocido = function() {
    return this.getToken(HisyeoParser.Nocido, 0);
};

RawVerbsContext.prototype.Munyufo = function() {
    return this.getToken(HisyeoParser.Munyufo, 0);
};

RawVerbsContext.prototype.Niltugu = function() {
    return this.getToken(HisyeoParser.Niltugu, 0);
};

RawVerbsContext.prototype.Niwos = function() {
    return this.getToken(HisyeoParser.Niwos, 0);
};

RawVerbsContext.prototype.Wofok = function() {
    return this.getToken(HisyeoParser.Wofok, 0);
};

RawVerbsContext.prototype.Wedo = function() {
    return this.getToken(HisyeoParser.Wedo, 0);
};

RawVerbsContext.prototype.Weilun = function() {
    return this.getToken(HisyeoParser.Weilun, 0);
};

RawVerbsContext.prototype.Wekeso = function() {
    return this.getToken(HisyeoParser.Wekeso, 0);
};

RawVerbsContext.prototype.Wetodu = function() {
    return this.getToken(HisyeoParser.Wetodu, 0);
};

RawVerbsContext.prototype.Wetu = function() {
    return this.getToken(HisyeoParser.Wetu, 0);
};

RawVerbsContext.prototype.Weko = function() {
    return this.getToken(HisyeoParser.Weko, 0);
};

RawVerbsContext.prototype.Weloi = function() {
    return this.getToken(HisyeoParser.Weloi, 0);
};

RawVerbsContext.prototype.Wuitsi = function() {
    return this.getToken(HisyeoParser.Wuitsi, 0);
};

RawVerbsContext.prototype.Lobotol = function() {
    return this.getToken(HisyeoParser.Lobotol, 0);
};

RawVerbsContext.prototype.Lozic = function() {
    return this.getToken(HisyeoParser.Lozic, 0);
};

RawVerbsContext.prototype.Liun = function() {
    return this.getToken(HisyeoParser.Liun, 0);
};

RawVerbsContext.prototype.Liubit = function() {
    return this.getToken(HisyeoParser.Liubit, 0);
};

RawVerbsContext.prototype.Lufono = function() {
    return this.getToken(HisyeoParser.Lufono, 0);
};

RawVerbsContext.prototype.Lunsol = function() {
    return this.getToken(HisyeoParser.Lunsol, 0);
};

RawVerbsContext.prototype.Yosten = function() {
    return this.getToken(HisyeoParser.Yosten, 0);
};

RawVerbsContext.prototype.Yon = function() {
    return this.getToken(HisyeoParser.Yon, 0);
};

RawVerbsContext.prototype.Yundou = function() {
    return this.getToken(HisyeoParser.Yundou, 0);
};

RawVerbsContext.prototype.Yunlon = function() {
    return this.getToken(HisyeoParser.Yunlon, 0);
};

RawVerbsContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterRawVerbs(this);
	}
};

RawVerbsContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitRawVerbs(this);
	}
};

RawVerbsContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitRawVerbs(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.RawVerbsContext = RawVerbsContext;

HisyeoParser.prototype.rawVerbs = function() {

    var localctx = new RawVerbsContext(this, this._ctx, this.state);
    this.enterRule(localctx, 52, HisyeoParser.RULE_rawVerbs);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 277;
        _la = this._input.LA(1);
        if(!(((((_la - 6)) & ~0x1f) == 0 && ((1 << (_la - 6)) & ((1 << (HisyeoParser.Outo - 6)) | (1 << (HisyeoParser.Okulo - 6)) | (1 << (HisyeoParser.Okot - 6)) | (1 << (HisyeoParser.Ogolol - 6)) | (1 << (HisyeoParser.Obulu - 6)) | (1 << (HisyeoParser.Onkuol - 6)) | (1 << (HisyeoParser.Onkonu - 6)) | (1 << (HisyeoParser.Oncemon - 6)) | (1 << (HisyeoParser.Ondo - 6)) | (1 << (HisyeoParser.Oitun - 6)))) !== 0) || ((((_la - 51)) & ~0x1f) == 0 && ((1 << (_la - 51)) & ((1 << (HisyeoParser.Onton - 51)) | (1 << (HisyeoParser.Icwon - 51)) | (1 << (HisyeoParser.Isko - 51)) | (1 << (HisyeoParser.Imon - 51)))) !== 0) || ((((_la - 90)) & ~0x1f) == 0 && ((1 << (_la - 90)) & ((1 << (HisyeoParser.Uskifo - 90)) | (1 << (HisyeoParser.Unon - 90)) | (1 << (HisyeoParser.Uslek - 90)) | (1 << (HisyeoParser.Unhilun - 90)))) !== 0) || ((((_la - 127)) & ~0x1f) == 0 && ((1 << (_la - 127)) & ((1 << (HisyeoParser.Hobiyo - 127)) | (1 << (HisyeoParser.Hofo - 127)) | (1 << (HisyeoParser.Hodoku - 127)) | (1 << (HisyeoParser.Hefin - 127)) | (1 << (HisyeoParser.Helgo - 127)) | (1 << (HisyeoParser.Huke - 127)) | (1 << (HisyeoParser.Hukun - 127)) | (1 << (HisyeoParser.Husku - 127)))) !== 0) || ((((_la - 176)) & ~0x1f) == 0 && ((1 << (_la - 176)) & ((1 << (HisyeoParser.Kontol - 176)) | (1 << (HisyeoParser.Koto - 176)) | (1 << (HisyeoParser.Kos - 176)) | (1 << (HisyeoParser.Koson - 176)) | (1 << (HisyeoParser.Kondodu - 176)) | (1 << (HisyeoParser.Kontesto - 176)) | (1 << (HisyeoParser.Kelo - 176)))) !== 0) || ((((_la - 211)) & ~0x1f) == 0 && ((1 << (_la - 211)) & ((1 << (HisyeoParser.Kiso - 211)) | (1 << (HisyeoParser.Kududo - 211)) | (1 << (HisyeoParser.Gomi - 211)))) !== 0) || ((((_la - 243)) & ~0x1f) == 0 && ((1 << (_la - 243)) & ((1 << (HisyeoParser.Goniso - 243)) | (1 << (HisyeoParser.Golo - 243)) | (1 << (HisyeoParser.Golun - 243)) | (1 << (HisyeoParser.Gocidon - 243)) | (1 << (HisyeoParser.Guwolo - 243)))) !== 0) || ((((_la - 276)) & ~0x1f) == 0 && ((1 << (_la - 276)) & ((1 << (HisyeoParser.Gufio - 276)) | (1 << (HisyeoParser.Touyen - 276)) | (1 << (HisyeoParser.Toswil - 276)) | (1 << (HisyeoParser.Tenkin - 276)))) !== 0) || ((((_la - 311)) & ~0x1f) == 0 && ((1 << (_la - 311)) & ((1 << (HisyeoParser.Tuluti - 311)) | (1 << (HisyeoParser.Tuek - 311)) | (1 << (HisyeoParser.Tuu - 311)) | (1 << (HisyeoParser.Tulokon - 311)) | (1 << (HisyeoParser.Conwebo - 311)) | (1 << (HisyeoParser.Coufon - 311)) | (1 << (HisyeoParser.Cixin - 311)) | (1 << (HisyeoParser.Cifu - 311)))) !== 0) || ((((_la - 351)) & ~0x1f) == 0 && ((1 << (_la - 351)) & ((1 << (HisyeoParser.Cihun - 351)) | (1 << (HisyeoParser.Citse - 351)) | (1 << (HisyeoParser.Cinli - 351)) | (1 << (HisyeoParser.Cukto - 351)) | (1 << (HisyeoParser.Cunliu - 351)) | (1 << (HisyeoParser.Cuncion - 351)) | (1 << (HisyeoParser.Cutne - 351)) | (1 << (HisyeoParser.Culono - 351)) | (1 << (HisyeoParser.Cudo - 351)) | (1 << (HisyeoParser.Cufo - 351)) | (1 << (HisyeoParser.Cungo - 351)) | (1 << (HisyeoParser.Culosun - 351)))) !== 0) || ((((_la - 384)) & ~0x1f) == 0 && ((1 << (_la - 384)) & ((1 << (HisyeoParser.Socok - 384)) | (1 << (HisyeoParser.Sobole - 384)) | (1 << (HisyeoParser.Sobis - 384)) | (1 << (HisyeoParser.Somo - 384)) | (1 << (HisyeoParser.Solu - 384)) | (1 << (HisyeoParser.Seloho - 384)) | (1 << (HisyeoParser.Sityo - 384)))) !== 0) || ((((_la - 419)) & ~0x1f) == 0 && ((1 << (_la - 419)) & ((1 << (HisyeoParser.Siufo - 419)) | (1 << (HisyeoParser.Suoxic - 419)) | (1 << (HisyeoParser.Suko - 419)) | (1 << (HisyeoParser.Xokulu - 419)) | (1 << (HisyeoParser.Xobo - 419)) | (1 << (HisyeoParser.Xontun - 419)))) !== 0) || ((((_la - 457)) & ~0x1f) == 0 && ((1 << (_la - 457)) & ((1 << (HisyeoParser.Xefizec - 457)) | (1 << (HisyeoParser.Xiufu - 457)) | (1 << (HisyeoParser.Xiwon - 457)) | (1 << (HisyeoParser.Xusten - 457)) | (1 << (HisyeoParser.Doho - 457)) | (1 << (HisyeoParser.Doicel - 457)) | (1 << (HisyeoParser.Dokdogo - 457)) | (1 << (HisyeoParser.Dodou - 457)) | (1 << (HisyeoParser.Doknu - 457)))) !== 0) || ((((_la - 491)) & ~0x1f) == 0 && ((1 << (_la - 491)) & ((1 << (HisyeoParser.Dostoc - 491)) | (1 << (HisyeoParser.Deko - 491)) | (1 << (HisyeoParser.Di - 491)) | (1 << (HisyeoParser.Denemek - 491)) | (1 << (HisyeoParser.Diyonde - 491)) | (1 << (HisyeoParser.Duuhon - 491)) | (1 << (HisyeoParser.Dubono - 491)) | (1 << (HisyeoParser.Dustu - 491)) | (1 << (HisyeoParser.Dungo - 491)))) !== 0) || ((((_la - 527)) & ~0x1f) == 0 && ((1 << (_la - 527)) & ((1 << (HisyeoParser.Zohit - 527)) | (1 << (HisyeoParser.Zicou - 527)) | (1 << (HisyeoParser.Zuwobu - 527)) | (1 << (HisyeoParser.Zuto - 527)) | (1 << (HisyeoParser.Zuyi - 527)) | (1 << (HisyeoParser.Boifon - 527)))) !== 0) || ((((_la - 575)) & ~0x1f) == 0 && ((1 << (_la - 575)) & ((1 << (HisyeoParser.Bokofoc - 575)) | (1 << (HisyeoParser.Boklon - 575)) | (1 << (HisyeoParser.Bosol - 575)) | (1 << (HisyeoParser.Betido - 575)) | (1 << (HisyeoParser.Besol - 575)) | (1 << (HisyeoParser.Belexu - 575)) | (1 << (HisyeoParser.Beudo - 575)) | (1 << (HisyeoParser.Besnehot - 575)) | (1 << (HisyeoParser.Biek - 575)))) !== 0) || ((((_la - 609)) & ~0x1f) == 0 && ((1 << (_la - 609)) & ((1 << (HisyeoParser.Bucono - 609)) | (1 << (HisyeoParser.Buswen - 609)) | (1 << (HisyeoParser.Fohoso - 609)) | (1 << (HisyeoParser.Bemon - 609)))) !== 0) || ((((_la - 644)) & ~0x1f) == 0 && ((1 << (_la - 644)) & ((1 << (HisyeoParser.Folun - 644)) | (1 << (HisyeoParser.Fisun - 644)) | (1 << (HisyeoParser.Fiyuxit - 644)) | (1 << (HisyeoParser.Fizi - 644)) | (1 << (HisyeoParser.Fui - 644)) | (1 << (HisyeoParser.Fulkoi - 644)) | (1 << (HisyeoParser.Futsun - 644)) | (1 << (HisyeoParser.Mokon - 644)) | (1 << (HisyeoParser.Funbo - 644)))) !== 0) || ((((_la - 680)) & ~0x1f) == 0 && ((1 << (_la - 680)) & ((1 << (HisyeoParser.Motsi - 680)) | (1 << (HisyeoParser.Monodo - 680)) | (1 << (HisyeoParser.Motsile - 680)) | (1 << (HisyeoParser.Moniso - 680)))) !== 0) || ((((_la - 720)) & ~0x1f) == 0 && ((1 << (_la - 720)) & ((1 << (HisyeoParser.Munyufo - 720)) | (1 << (HisyeoParser.Muncoti - 720)) | (1 << (HisyeoParser.Nocido - 720)))) !== 0) || ((((_la - 763)) & ~0x1f) == 0 && ((1 << (_la - 763)) & ((1 << (HisyeoParser.Niwos - 763)) | (1 << (HisyeoParser.Niltugu - 763)) | (1 << (HisyeoParser.Wofok - 763)) | (1 << (HisyeoParser.Wedo - 763)) | (1 << (HisyeoParser.Weilun - 763)))) !== 0) || ((((_la - 795)) & ~0x1f) == 0 && ((1 << (_la - 795)) & ((1 << (HisyeoParser.Weko - 795)) | (1 << (HisyeoParser.Wetodu - 795)) | (1 << (HisyeoParser.Wekeso - 795)) | (1 << (HisyeoParser.Wetu - 795)) | (1 << (HisyeoParser.Weloi - 795)) | (1 << (HisyeoParser.Wuitsi - 795)) | (1 << (HisyeoParser.Lobotol - 795)))) !== 0) || ((((_la - 827)) & ~0x1f) == 0 && ((1 << (_la - 827)) & ((1 << (HisyeoParser.Lozic - 827)) | (1 << (HisyeoParser.Liun - 827)) | (1 << (HisyeoParser.Liubit - 827)) | (1 << (HisyeoParser.Lufono - 827)) | (1 << (HisyeoParser.Lunsol - 827)))) !== 0) || ((((_la - 861)) & ~0x1f) == 0 && ((1 << (_la - 861)) & ((1 << (HisyeoParser.Yosten - 861)) | (1 << (HisyeoParser.Yon - 861)) | (1 << (HisyeoParser.Yundou - 861)) | (1 << (HisyeoParser.Yunlon - 861)))) !== 0))) {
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
    this.ruleIndex = HisyeoParser.RULE_rawNouns;
    return this;
}

RawNounsContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
RawNounsContext.prototype.constructor = RawNounsContext;

RawNounsContext.prototype.Oudi = function() {
    return this.getToken(HisyeoParser.Oudi, 0);
};

RawNounsContext.prototype.Okoxu = function() {
    return this.getToken(HisyeoParser.Okoxu, 0);
};

RawNounsContext.prototype.Oksun = function() {
    return this.getToken(HisyeoParser.Oksun, 0);
};

RawNounsContext.prototype.Oklumun = function() {
    return this.getToken(HisyeoParser.Oklumun, 0);
};

RawNounsContext.prototype.Ostok = function() {
    return this.getToken(HisyeoParser.Ostok, 0);
};

RawNounsContext.prototype.Ocuo = function() {
    return this.getToken(HisyeoParser.Ocuo, 0);
};

RawNounsContext.prototype.Oboki = function() {
    return this.getToken(HisyeoParser.Oboki, 0);
};

RawNounsContext.prototype.Obo = function() {
    return this.getToken(HisyeoParser.Obo, 0);
};

RawNounsContext.prototype.Ongolo = function() {
    return this.getToken(HisyeoParser.Ongolo, 0);
};

RawNounsContext.prototype.Onfibi = function() {
    return this.getToken(HisyeoParser.Onfibi, 0);
};

RawNounsContext.prototype.Onwoni = function() {
    return this.getToken(HisyeoParser.Onwoni, 0);
};

RawNounsContext.prototype.Osti = function() {
    return this.getToken(HisyeoParser.Osti, 0);
};

RawNounsContext.prototype.Ozil = function() {
    return this.getToken(HisyeoParser.Ozil, 0);
};

RawNounsContext.prototype.Eloi = function() {
    return this.getToken(HisyeoParser.Eloi, 0);
};

RawNounsContext.prototype.Eleke = function() {
    return this.getToken(HisyeoParser.Eleke, 0);
};

RawNounsContext.prototype.Otsotot = function() {
    return this.getToken(HisyeoParser.Otsotot, 0);
};

RawNounsContext.prototype.Etso = function() {
    return this.getToken(HisyeoParser.Etso, 0);
};

RawNounsContext.prototype.Ebol = function() {
    return this.getToken(HisyeoParser.Ebol, 0);
};

RawNounsContext.prototype.Enkomon = function() {
    return this.getToken(HisyeoParser.Enkomon, 0);
};

RawNounsContext.prototype.Ohel = function() {
    return this.getToken(HisyeoParser.Ohel, 0);
};

RawNounsContext.prototype.Itihos = function() {
    return this.getToken(HisyeoParser.Itihos, 0);
};

RawNounsContext.prototype.Enbukun = function() {
    return this.getToken(HisyeoParser.Enbukun, 0);
};

RawNounsContext.prototype.Istihol = function() {
    return this.getToken(HisyeoParser.Istihol, 0);
};

RawNounsContext.prototype.Isibo = function() {
    return this.getToken(HisyeoParser.Isibo, 0);
};

RawNounsContext.prototype.Isenso = function() {
    return this.getToken(HisyeoParser.Isenso, 0);
};

RawNounsContext.prototype.Isbonxu = function() {
    return this.getToken(HisyeoParser.Isbonxu, 0);
};

RawNounsContext.prototype.Ixolo = function() {
    return this.getToken(HisyeoParser.Ixolo, 0);
};

RawNounsContext.prototype.Ibuwe = function() {
    return this.getToken(HisyeoParser.Ibuwe, 0);
};

RawNounsContext.prototype.Ibole = function() {
    return this.getToken(HisyeoParser.Ibole, 0);
};

RawNounsContext.prototype.Iciwu = function() {
    return this.getToken(HisyeoParser.Iciwu, 0);
};

RawNounsContext.prototype.Ile = function() {
    return this.getToken(HisyeoParser.Ile, 0);
};

RawNounsContext.prototype.Inboli = function() {
    return this.getToken(HisyeoParser.Inboli, 0);
};

RawNounsContext.prototype.Umo = function() {
    return this.getToken(HisyeoParser.Umo, 0);
};

RawNounsContext.prototype.Undofol = function() {
    return this.getToken(HisyeoParser.Undofol, 0);
};

RawNounsContext.prototype.Unbu = function() {
    return this.getToken(HisyeoParser.Unbu, 0);
};

RawNounsContext.prototype.Uyo = function() {
    return this.getToken(HisyeoParser.Uyo, 0);
};

RawNounsContext.prototype.Ucumi = function() {
    return this.getToken(HisyeoParser.Ucumi, 0);
};

RawNounsContext.prototype.Usmon = function() {
    return this.getToken(HisyeoParser.Usmon, 0);
};

RawNounsContext.prototype.Usen = function() {
    return this.getToken(HisyeoParser.Usen, 0);
};

RawNounsContext.prototype.Unfuno = function() {
    return this.getToken(HisyeoParser.Unfuno, 0);
};

RawNounsContext.prototype.Ulonfu = function() {
    return this.getToken(HisyeoParser.Ulonfu, 0);
};

RawNounsContext.prototype.Ulogun = function() {
    return this.getToken(HisyeoParser.Ulogun, 0);
};

RawNounsContext.prototype.Ulzo = function() {
    return this.getToken(HisyeoParser.Ulzo, 0);
};

RawNounsContext.prototype.Hokoli = function() {
    return this.getToken(HisyeoParser.Hokoli, 0);
};

RawNounsContext.prototype.Hoxobe = function() {
    return this.getToken(HisyeoParser.Hoxobe, 0);
};

RawNounsContext.prototype.Hosoun = function() {
    return this.getToken(HisyeoParser.Hosoun, 0);
};

RawNounsContext.prototype.Hondon = function() {
    return this.getToken(HisyeoParser.Hondon, 0);
};

RawNounsContext.prototype.Hoktun = function() {
    return this.getToken(HisyeoParser.Hoktun, 0);
};

RawNounsContext.prototype.Honyo = function() {
    return this.getToken(HisyeoParser.Honyo, 0);
};

RawNounsContext.prototype.Hofezi = function() {
    return this.getToken(HisyeoParser.Hofezi, 0);
};

RawNounsContext.prototype.Holuk = function() {
    return this.getToken(HisyeoParser.Holuk, 0);
};

RawNounsContext.prototype.Holmo = function() {
    return this.getToken(HisyeoParser.Holmo, 0);
};

RawNounsContext.prototype.Henelo = function() {
    return this.getToken(HisyeoParser.Henelo, 0);
};

RawNounsContext.prototype.Hitsu = function() {
    return this.getToken(HisyeoParser.Hitsu, 0);
};

RawNounsContext.prototype.Hismo = function() {
    return this.getToken(HisyeoParser.Hismo, 0);
};

RawNounsContext.prototype.Honcou = function() {
    return this.getToken(HisyeoParser.Honcou, 0);
};

RawNounsContext.prototype.Hiskunco = function() {
    return this.getToken(HisyeoParser.Hiskunco, 0);
};

RawNounsContext.prototype.Hunzidu = function() {
    return this.getToken(HisyeoParser.Hunzidu, 0);
};

RawNounsContext.prototype.Hustun = function() {
    return this.getToken(HisyeoParser.Hustun, 0);
};

RawNounsContext.prototype.Hunsuon = function() {
    return this.getToken(HisyeoParser.Hunsuon, 0);
};

RawNounsContext.prototype.Hulodek = function() {
    return this.getToken(HisyeoParser.Hulodek, 0);
};

RawNounsContext.prototype.Huwu = function() {
    return this.getToken(HisyeoParser.Huwu, 0);
};

RawNounsContext.prototype.Hulu = function() {
    return this.getToken(HisyeoParser.Hulu, 0);
};

RawNounsContext.prototype.Huwuncul = function() {
    return this.getToken(HisyeoParser.Huwuncul, 0);
};

RawNounsContext.prototype.Kolowu = function() {
    return this.getToken(HisyeoParser.Kolowu, 0);
};

RawNounsContext.prototype.Kokoku = function() {
    return this.getToken(HisyeoParser.Kokoku, 0);
};

RawNounsContext.prototype.Kotfusu = function() {
    return this.getToken(HisyeoParser.Kotfusu, 0);
};

RawNounsContext.prototype.Huzon = function() {
    return this.getToken(HisyeoParser.Huzon, 0);
};

RawNounsContext.prototype.Kosmo = function() {
    return this.getToken(HisyeoParser.Kosmo, 0);
};

RawNounsContext.prototype.Komu = function() {
    return this.getToken(HisyeoParser.Komu, 0);
};

RawNounsContext.prototype.Kolmudul = function() {
    return this.getToken(HisyeoParser.Kolmudul, 0);
};

RawNounsContext.prototype.Kistose = function() {
    return this.getToken(HisyeoParser.Kistose, 0);
};

RawNounsContext.prototype.Kiungo = function() {
    return this.getToken(HisyeoParser.Kiungo, 0);
};

RawNounsContext.prototype.Kisko = function() {
    return this.getToken(HisyeoParser.Kisko, 0);
};

RawNounsContext.prototype.Kelos = function() {
    return this.getToken(HisyeoParser.Kelos, 0);
};

RawNounsContext.prototype.Kino = function() {
    return this.getToken(HisyeoParser.Kino, 0);
};

RawNounsContext.prototype.Kinyosel = function() {
    return this.getToken(HisyeoParser.Kinyosel, 0);
};

RawNounsContext.prototype.Kukwon = function() {
    return this.getToken(HisyeoParser.Kukwon, 0);
};

RawNounsContext.prototype.Kuunme = function() {
    return this.getToken(HisyeoParser.Kuunme, 0);
};

RawNounsContext.prototype.Kuon = function() {
    return this.getToken(HisyeoParser.Kuon, 0);
};

RawNounsContext.prototype.Kuocyo = function() {
    return this.getToken(HisyeoParser.Kuocyo, 0);
};

RawNounsContext.prototype.Kuoxi = function() {
    return this.getToken(HisyeoParser.Kuoxi, 0);
};

RawNounsContext.prototype.Kukmut = function() {
    return this.getToken(HisyeoParser.Kukmut, 0);
};

RawNounsContext.prototype.Kusowi = function() {
    return this.getToken(HisyeoParser.Kusowi, 0);
};

RawNounsContext.prototype.Kudu = function() {
    return this.getToken(HisyeoParser.Kudu, 0);
};

RawNounsContext.prototype.Kunonti = function() {
    return this.getToken(HisyeoParser.Kunonti, 0);
};

RawNounsContext.prototype.Kumun = function() {
    return this.getToken(HisyeoParser.Kumun, 0);
};

RawNounsContext.prototype.Kunhiun = function() {
    return this.getToken(HisyeoParser.Kunhiun, 0);
};

RawNounsContext.prototype.Kuncien = function() {
    return this.getToken(HisyeoParser.Kuncien, 0);
};

RawNounsContext.prototype.Kunbi = function() {
    return this.getToken(HisyeoParser.Kunbi, 0);
};

RawNounsContext.prototype.Kuldu = function() {
    return this.getToken(HisyeoParser.Kuldu, 0);
};

RawNounsContext.prototype.Gos = function() {
    return this.getToken(HisyeoParser.Gos, 0);
};

RawNounsContext.prototype.Kulunun = function() {
    return this.getToken(HisyeoParser.Kulunun, 0);
};

RawNounsContext.prototype.Gongoxi = function() {
    return this.getToken(HisyeoParser.Gongoxi, 0);
};

RawNounsContext.prototype.Gonbu = function() {
    return this.getToken(HisyeoParser.Gonbu, 0);
};

RawNounsContext.prototype.Kungiyo = function() {
    return this.getToken(HisyeoParser.Kungiyo, 0);
};

RawNounsContext.prototype.Goyu = function() {
    return this.getToken(HisyeoParser.Goyu, 0);
};

RawNounsContext.prototype.Geko = function() {
    return this.getToken(HisyeoParser.Geko, 0);
};

RawNounsContext.prototype.Gito = function() {
    return this.getToken(HisyeoParser.Gito, 0);
};

RawNounsContext.prototype.Gisgul = function() {
    return this.getToken(HisyeoParser.Gisgul, 0);
};

RawNounsContext.prototype.Gubuyo = function() {
    return this.getToken(HisyeoParser.Gubuyo, 0);
};

RawNounsContext.prototype.Guexo = function() {
    return this.getToken(HisyeoParser.Guexo, 0);
};

RawNounsContext.prototype.Gundole = function() {
    return this.getToken(HisyeoParser.Gundole, 0);
};

RawNounsContext.prototype.Gufoxe = function() {
    return this.getToken(HisyeoParser.Gufoxe, 0);
};

RawNounsContext.prototype.Gudolo = function() {
    return this.getToken(HisyeoParser.Gudolo, 0);
};

RawNounsContext.prototype.Gueyu = function() {
    return this.getToken(HisyeoParser.Gueyu, 0);
};

RawNounsContext.prototype.Gumi = function() {
    return this.getToken(HisyeoParser.Gumi, 0);
};

RawNounsContext.prototype.Gulu = function() {
    return this.getToken(HisyeoParser.Gulu, 0);
};

RawNounsContext.prototype.Tohilok = function() {
    return this.getToken(HisyeoParser.Tohilok, 0);
};

RawNounsContext.prototype.Towe = function() {
    return this.getToken(HisyeoParser.Towe, 0);
};

RawNounsContext.prototype.Tonbokcut = function() {
    return this.getToken(HisyeoParser.Tonbokcut, 0);
};

RawNounsContext.prototype.Toliyo = function() {
    return this.getToken(HisyeoParser.Toliyo, 0);
};

RawNounsContext.prototype.Tolen = function() {
    return this.getToken(HisyeoParser.Tolen, 0);
};

RawNounsContext.prototype.Toliko = function() {
    return this.getToken(HisyeoParser.Toliko, 0);
};

RawNounsContext.prototype.Tolxeto = function() {
    return this.getToken(HisyeoParser.Tolxeto, 0);
};

RawNounsContext.prototype.Tomos = function() {
    return this.getToken(HisyeoParser.Tomos, 0);
};

RawNounsContext.prototype.Toxutsi = function() {
    return this.getToken(HisyeoParser.Toxutsi, 0);
};

RawNounsContext.prototype.Tetek = function() {
    return this.getToken(HisyeoParser.Tetek, 0);
};

RawNounsContext.prototype.Titon = function() {
    return this.getToken(HisyeoParser.Titon, 0);
};

RawNounsContext.prototype.Tixo = function() {
    return this.getToken(HisyeoParser.Tixo, 0);
};

RawNounsContext.prototype.Timiok = function() {
    return this.getToken(HisyeoParser.Timiok, 0);
};

RawNounsContext.prototype.Tubo = function() {
    return this.getToken(HisyeoParser.Tubo, 0);
};

RawNounsContext.prototype.Tundu = function() {
    return this.getToken(HisyeoParser.Tundu, 0);
};

RawNounsContext.prototype.Tulono = function() {
    return this.getToken(HisyeoParser.Tulono, 0);
};

RawNounsContext.prototype.Cokwoli = function() {
    return this.getToken(HisyeoParser.Cokwoli, 0);
};

RawNounsContext.prototype.Comen = function() {
    return this.getToken(HisyeoParser.Comen, 0);
};

RawNounsContext.prototype.Conoi = function() {
    return this.getToken(HisyeoParser.Conoi, 0);
};

RawNounsContext.prototype.Cocko = function() {
    return this.getToken(HisyeoParser.Cocko, 0);
};

RawNounsContext.prototype.Ceo = function() {
    return this.getToken(HisyeoParser.Ceo, 0);
};

RawNounsContext.prototype.Cen = function() {
    return this.getToken(HisyeoParser.Cen, 0);
};

RawNounsContext.prototype.Cino = function() {
    return this.getToken(HisyeoParser.Cino, 0);
};

RawNounsContext.prototype.Cingi = function() {
    return this.getToken(HisyeoParser.Cingi, 0);
};

RawNounsContext.prototype.Ciwindi = function() {
    return this.getToken(HisyeoParser.Ciwindi, 0);
};

RawNounsContext.prototype.Cikinil = function() {
    return this.getToken(HisyeoParser.Cikinil, 0);
};

RawNounsContext.prototype.Cigilsu = function() {
    return this.getToken(HisyeoParser.Cigilsu, 0);
};

RawNounsContext.prototype.Cibon = function() {
    return this.getToken(HisyeoParser.Cibon, 0);
};

RawNounsContext.prototype.Cuskido = function() {
    return this.getToken(HisyeoParser.Cuskido, 0);
};

RawNounsContext.prototype.Cuonwun = function() {
    return this.getToken(HisyeoParser.Cuonwun, 0);
};

RawNounsContext.prototype.Cui = function() {
    return this.getToken(HisyeoParser.Cui, 0);
};

RawNounsContext.prototype.Cundol = function() {
    return this.getToken(HisyeoParser.Cundol, 0);
};

RawNounsContext.prototype.Culci = function() {
    return this.getToken(HisyeoParser.Culci, 0);
};

RawNounsContext.prototype.Culul = function() {
    return this.getToken(HisyeoParser.Culul, 0);
};

RawNounsContext.prototype.Sotnin = function() {
    return this.getToken(HisyeoParser.Sotnin, 0);
};

RawNounsContext.prototype.Sokofu = function() {
    return this.getToken(HisyeoParser.Sokofu, 0);
};

RawNounsContext.prototype.Soden = function() {
    return this.getToken(HisyeoParser.Soden, 0);
};

RawNounsContext.prototype.Solilo = function() {
    return this.getToken(HisyeoParser.Solilo, 0);
};

RawNounsContext.prototype.Sohouk = function() {
    return this.getToken(HisyeoParser.Sohouk, 0);
};

RawNounsContext.prototype.Solwoc = function() {
    return this.getToken(HisyeoParser.Solwoc, 0);
};

RawNounsContext.prototype.Sotun = function() {
    return this.getToken(HisyeoParser.Sotun, 0);
};

RawNounsContext.prototype.Sobo = function() {
    return this.getToken(HisyeoParser.Sobo, 0);
};

RawNounsContext.prototype.Senwic = function() {
    return this.getToken(HisyeoParser.Senwic, 0);
};

RawNounsContext.prototype.Seki = function() {
    return this.getToken(HisyeoParser.Seki, 0);
};

RawNounsContext.prototype.Sekiton = function() {
    return this.getToken(HisyeoParser.Sekiton, 0);
};

RawNounsContext.prototype.Sedu = function() {
    return this.getToken(HisyeoParser.Sedu, 0);
};

RawNounsContext.prototype.Sel = function() {
    return this.getToken(HisyeoParser.Sel, 0);
};

RawNounsContext.prototype.Semoi = function() {
    return this.getToken(HisyeoParser.Semoi, 0);
};

RawNounsContext.prototype.Siskin = function() {
    return this.getToken(HisyeoParser.Siskin, 0);
};

RawNounsContext.prototype.Sinsi = function() {
    return this.getToken(HisyeoParser.Sinsi, 0);
};

RawNounsContext.prototype.Sieto = function() {
    return this.getToken(HisyeoParser.Sieto, 0);
};

RawNounsContext.prototype.Sikin = function() {
    return this.getToken(HisyeoParser.Sikin, 0);
};

RawNounsContext.prototype.Sikot = function() {
    return this.getToken(HisyeoParser.Sikot, 0);
};

RawNounsContext.prototype.Sintokmo = function() {
    return this.getToken(HisyeoParser.Sintokmo, 0);
};

RawNounsContext.prototype.Suhot = function() {
    return this.getToken(HisyeoParser.Suhot, 0);
};

RawNounsContext.prototype.Sukyunik = function() {
    return this.getToken(HisyeoParser.Sukyunik, 0);
};

RawNounsContext.prototype.Sufoun = function() {
    return this.getToken(HisyeoParser.Sufoun, 0);
};

RawNounsContext.prototype.Sundibot = function() {
    return this.getToken(HisyeoParser.Sundibot, 0);
};

RawNounsContext.prototype.Sutuo = function() {
    return this.getToken(HisyeoParser.Sutuo, 0);
};

RawNounsContext.prototype.Suson = function() {
    return this.getToken(HisyeoParser.Suson, 0);
};

RawNounsContext.prototype.Xohofec = function() {
    return this.getToken(HisyeoParser.Xohofec, 0);
};

RawNounsContext.prototype.Sunbidu = function() {
    return this.getToken(HisyeoParser.Sunbidu, 0);
};

RawNounsContext.prototype.Xofo = function() {
    return this.getToken(HisyeoParser.Xofo, 0);
};

RawNounsContext.prototype.Xolu = function() {
    return this.getToken(HisyeoParser.Xolu, 0);
};

RawNounsContext.prototype.Xomutlo = function() {
    return this.getToken(HisyeoParser.Xomutlo, 0);
};

RawNounsContext.prototype.Xifon = function() {
    return this.getToken(HisyeoParser.Xifon, 0);
};

RawNounsContext.prototype.Xemetsen = function() {
    return this.getToken(HisyeoParser.Xemetsen, 0);
};

RawNounsContext.prototype.Xingo = function() {
    return this.getToken(HisyeoParser.Xingo, 0);
};

RawNounsContext.prototype.Xiulo = function() {
    return this.getToken(HisyeoParser.Xiulo, 0);
};

RawNounsContext.prototype.Xixulko = function() {
    return this.getToken(HisyeoParser.Xixulko, 0);
};

RawNounsContext.prototype.Ximu = function() {
    return this.getToken(HisyeoParser.Ximu, 0);
};

RawNounsContext.prototype.Ximol = function() {
    return this.getToken(HisyeoParser.Ximol, 0);
};

RawNounsContext.prototype.Xincuon = function() {
    return this.getToken(HisyeoParser.Xincuon, 0);
};

RawNounsContext.prototype.Xuto = function() {
    return this.getToken(HisyeoParser.Xuto, 0);
};

RawNounsContext.prototype.Xuk = function() {
    return this.getToken(HisyeoParser.Xuk, 0);
};

RawNounsContext.prototype.Xuxok = function() {
    return this.getToken(HisyeoParser.Xuxok, 0);
};

RawNounsContext.prototype.Doi = function() {
    return this.getToken(HisyeoParser.Doi, 0);
};

RawNounsContext.prototype.Doinbi = function() {
    return this.getToken(HisyeoParser.Doinbi, 0);
};

RawNounsContext.prototype.Docui = function() {
    return this.getToken(HisyeoParser.Docui, 0);
};

RawNounsContext.prototype.Donuxin = function() {
    return this.getToken(HisyeoParser.Donuxin, 0);
};

RawNounsContext.prototype.Donus = function() {
    return this.getToken(HisyeoParser.Donus, 0);
};

RawNounsContext.prototype.Deku = function() {
    return this.getToken(HisyeoParser.Deku, 0);
};

RawNounsContext.prototype.Detoi = function() {
    return this.getToken(HisyeoParser.Detoi, 0);
};

RawNounsContext.prototype.Dibo = function() {
    return this.getToken(HisyeoParser.Dibo, 0);
};

RawNounsContext.prototype.Dinci = function() {
    return this.getToken(HisyeoParser.Dinci, 0);
};

RawNounsContext.prototype.Dinzou = function() {
    return this.getToken(HisyeoParser.Dinzou, 0);
};

RawNounsContext.prototype.Dumoko = function() {
    return this.getToken(HisyeoParser.Dumoko, 0);
};

RawNounsContext.prototype.Duuncit = function() {
    return this.getToken(HisyeoParser.Duuncit, 0);
};

RawNounsContext.prototype.Duwoni = function() {
    return this.getToken(HisyeoParser.Duwoni, 0);
};

RawNounsContext.prototype.Zoso = function() {
    return this.getToken(HisyeoParser.Zoso, 0);
};

RawNounsContext.prototype.Zoston = function() {
    return this.getToken(HisyeoParser.Zoston, 0);
};

RawNounsContext.prototype.Zomo = function() {
    return this.getToken(HisyeoParser.Zomo, 0);
};

RawNounsContext.prototype.Zomi = function() {
    return this.getToken(HisyeoParser.Zomi, 0);
};

RawNounsContext.prototype.Zonwul = function() {
    return this.getToken(HisyeoParser.Zonwul, 0);
};

RawNounsContext.prototype.Zowo = function() {
    return this.getToken(HisyeoParser.Zowo, 0);
};

RawNounsContext.prototype.Zoloni = function() {
    return this.getToken(HisyeoParser.Zoloni, 0);
};

RawNounsContext.prototype.Zoli = function() {
    return this.getToken(HisyeoParser.Zoli, 0);
};

RawNounsContext.prototype.Zohun = function() {
    return this.getToken(HisyeoParser.Zohun, 0);
};

RawNounsContext.prototype.Zogoc = function() {
    return this.getToken(HisyeoParser.Zogoc, 0);
};

RawNounsContext.prototype.Zesto = function() {
    return this.getToken(HisyeoParser.Zesto, 0);
};

RawNounsContext.prototype.Zizime = function() {
    return this.getToken(HisyeoParser.Zizime, 0);
};

RawNounsContext.prototype.Zinkon = function() {
    return this.getToken(HisyeoParser.Zinkon, 0);
};

RawNounsContext.prototype.Zixitu = function() {
    return this.getToken(HisyeoParser.Zixitu, 0);
};

RawNounsContext.prototype.Ziziyo = function() {
    return this.getToken(HisyeoParser.Ziziyo, 0);
};

RawNounsContext.prototype.Zuko = function() {
    return this.getToken(HisyeoParser.Zuko, 0);
};

RawNounsContext.prototype.Zusbot = function() {
    return this.getToken(HisyeoParser.Zusbot, 0);
};

RawNounsContext.prototype.Zuhu = function() {
    return this.getToken(HisyeoParser.Zuhu, 0);
};

RawNounsContext.prototype.Zungo = function() {
    return this.getToken(HisyeoParser.Zungo, 0);
};

RawNounsContext.prototype.Zuntulu = function() {
    return this.getToken(HisyeoParser.Zuntulu, 0);
};

RawNounsContext.prototype.Zunlo = function() {
    return this.getToken(HisyeoParser.Zunlo, 0);
};

RawNounsContext.prototype.Boholon = function() {
    return this.getToken(HisyeoParser.Boholon, 0);
};

RawNounsContext.prototype.Bogo = function() {
    return this.getToken(HisyeoParser.Bogo, 0);
};

RawNounsContext.prototype.Bostofis = function() {
    return this.getToken(HisyeoParser.Bostofis, 0);
};

RawNounsContext.prototype.Boxo = function() {
    return this.getToken(HisyeoParser.Boxo, 0);
};

RawNounsContext.prototype.Boboun = function() {
    return this.getToken(HisyeoParser.Boboun, 0);
};

RawNounsContext.prototype.Bolce = function() {
    return this.getToken(HisyeoParser.Bolce, 0);
};

RawNounsContext.prototype.Bokbun = function() {
    return this.getToken(HisyeoParser.Bokbun, 0);
};

RawNounsContext.prototype.Bolfele = function() {
    return this.getToken(HisyeoParser.Bolfele, 0);
};

RawNounsContext.prototype.Bonti = function() {
    return this.getToken(HisyeoParser.Bonti, 0);
};

RawNounsContext.prototype.Beiku = function() {
    return this.getToken(HisyeoParser.Beiku, 0);
};

RawNounsContext.prototype.Belete = function() {
    return this.getToken(HisyeoParser.Belete, 0);
};

RawNounsContext.prototype.Bitun = function() {
    return this.getToken(HisyeoParser.Bitun, 0);
};

RawNounsContext.prototype.Binleo = function() {
    return this.getToken(HisyeoParser.Binleo, 0);
};

RawNounsContext.prototype.Biomu = function() {
    return this.getToken(HisyeoParser.Biomu, 0);
};

RawNounsContext.prototype.Bindu = function() {
    return this.getToken(HisyeoParser.Bindu, 0);
};

RawNounsContext.prototype.Binton = function() {
    return this.getToken(HisyeoParser.Binton, 0);
};

RawNounsContext.prototype.Buswelin = function() {
    return this.getToken(HisyeoParser.Buswelin, 0);
};

RawNounsContext.prototype.Buyencok = function() {
    return this.getToken(HisyeoParser.Buyencok, 0);
};

RawNounsContext.prototype.Budogo = function() {
    return this.getToken(HisyeoParser.Budogo, 0);
};

RawNounsContext.prototype.Bumi = function() {
    return this.getToken(HisyeoParser.Bumi, 0);
};

RawNounsContext.prototype.Buntut = function() {
    return this.getToken(HisyeoParser.Buntut, 0);
};

RawNounsContext.prototype.Bunduki = function() {
    return this.getToken(HisyeoParser.Bunduki, 0);
};

RawNounsContext.prototype.Bulusi = function() {
    return this.getToken(HisyeoParser.Bulusi, 0);
};

RawNounsContext.prototype.Fout = function() {
    return this.getToken(HisyeoParser.Fout, 0);
};

RawNounsContext.prototype.Fonxin = function() {
    return this.getToken(HisyeoParser.Fonxin, 0);
};

RawNounsContext.prototype.Fonolon = function() {
    return this.getToken(HisyeoParser.Fonolon, 0);
};

RawNounsContext.prototype.Folo = function() {
    return this.getToken(HisyeoParser.Folo, 0);
};

RawNounsContext.prototype.Fohon = function() {
    return this.getToken(HisyeoParser.Fohon, 0);
};

RawNounsContext.prototype.Fodoloc = function() {
    return this.getToken(HisyeoParser.Fodoloc, 0);
};

RawNounsContext.prototype.Fecko = function() {
    return this.getToken(HisyeoParser.Fecko, 0);
};

RawNounsContext.prototype.Fenuo = function() {
    return this.getToken(HisyeoParser.Fenuo, 0);
};

RawNounsContext.prototype.Fikwun = function() {
    return this.getToken(HisyeoParser.Fikwun, 0);
};

RawNounsContext.prototype.Filo = function() {
    return this.getToken(HisyeoParser.Filo, 0);
};

RawNounsContext.prototype.Fun = function() {
    return this.getToken(HisyeoParser.Fun, 0);
};

RawNounsContext.prototype.Fuus = function() {
    return this.getToken(HisyeoParser.Fuus, 0);
};

RawNounsContext.prototype.Fukuxi = function() {
    return this.getToken(HisyeoParser.Fukuxi, 0);
};

RawNounsContext.prototype.Fuongok = function() {
    return this.getToken(HisyeoParser.Fuongok, 0);
};

RawNounsContext.prototype.Fuxubin = function() {
    return this.getToken(HisyeoParser.Fuxubin, 0);
};

RawNounsContext.prototype.Motuo = function() {
    return this.getToken(HisyeoParser.Motuo, 0);
};

RawNounsContext.prototype.Mocko = function() {
    return this.getToken(HisyeoParser.Mocko, 0);
};

RawNounsContext.prototype.Funlok = function() {
    return this.getToken(HisyeoParser.Funlok, 0);
};

RawNounsContext.prototype.Mozulis = function() {
    return this.getToken(HisyeoParser.Mozulis, 0);
};

RawNounsContext.prototype.Mozun = function() {
    return this.getToken(HisyeoParser.Mozun, 0);
};

RawNounsContext.prototype.Mongo = function() {
    return this.getToken(HisyeoParser.Mongo, 0);
};

RawNounsContext.prototype.Mokofo = function() {
    return this.getToken(HisyeoParser.Mokofo, 0);
};

RawNounsContext.prototype.Motowo = function() {
    return this.getToken(HisyeoParser.Motowo, 0);
};

RawNounsContext.prototype.Moto = function() {
    return this.getToken(HisyeoParser.Moto, 0);
};

RawNounsContext.prototype.Motifo = function() {
    return this.getToken(HisyeoParser.Motifo, 0);
};

RawNounsContext.prototype.Menyuu = function() {
    return this.getToken(HisyeoParser.Menyuu, 0);
};

RawNounsContext.prototype.Meloc = function() {
    return this.getToken(HisyeoParser.Meloc, 0);
};

RawNounsContext.prototype.Minyo = function() {
    return this.getToken(HisyeoParser.Minyo, 0);
};

RawNounsContext.prototype.Miebil = function() {
    return this.getToken(HisyeoParser.Miebil, 0);
};

RawNounsContext.prototype.Miencok = function() {
    return this.getToken(HisyeoParser.Miencok, 0);
};

RawNounsContext.prototype.Mikdol = function() {
    return this.getToken(HisyeoParser.Mikdol, 0);
};

RawNounsContext.prototype.Mitmo = function() {
    return this.getToken(HisyeoParser.Mitmo, 0);
};

RawNounsContext.prototype.Micin = function() {
    return this.getToken(HisyeoParser.Micin, 0);
};

RawNounsContext.prototype.Mutyu = function() {
    return this.getToken(HisyeoParser.Mutyu, 0);
};

RawNounsContext.prototype.Minyoto = function() {
    return this.getToken(HisyeoParser.Minyoto, 0);
};

RawNounsContext.prototype.Muni = function() {
    return this.getToken(HisyeoParser.Muni, 0);
};

RawNounsContext.prototype.Muesi = function() {
    return this.getToken(HisyeoParser.Muesi, 0);
};

RawNounsContext.prototype.Mukonun = function() {
    return this.getToken(HisyeoParser.Mukonun, 0);
};

RawNounsContext.prototype.Muhoyon = function() {
    return this.getToken(HisyeoParser.Muhoyon, 0);
};

RawNounsContext.prototype.Noo = function() {
    return this.getToken(HisyeoParser.Noo, 0);
};

RawNounsContext.prototype.Nouku = function() {
    return this.getToken(HisyeoParser.Nouku, 0);
};

RawNounsContext.prototype.Noso = function() {
    return this.getToken(HisyeoParser.Noso, 0);
};

RawNounsContext.prototype.Nodu = function() {
    return this.getToken(HisyeoParser.Nodu, 0);
};

RawNounsContext.prototype.Nozi = function() {
    return this.getToken(HisyeoParser.Nozi, 0);
};

RawNounsContext.prototype.Nomu = function() {
    return this.getToken(HisyeoParser.Nomu, 0);
};

RawNounsContext.prototype.Non = function() {
    return this.getToken(HisyeoParser.Non, 0);
};

RawNounsContext.prototype.Nonto = function() {
    return this.getToken(HisyeoParser.Nonto, 0);
};

RawNounsContext.prototype.Noilu = function() {
    return this.getToken(HisyeoParser.Noilu, 0);
};

RawNounsContext.prototype.Muxi = function() {
    return this.getToken(HisyeoParser.Muxi, 0);
};

RawNounsContext.prototype.Neigin = function() {
    return this.getToken(HisyeoParser.Neigin, 0);
};

RawNounsContext.prototype.Nec = function() {
    return this.getToken(HisyeoParser.Nec, 0);
};

RawNounsContext.prototype.Nokso = function() {
    return this.getToken(HisyeoParser.Nokso, 0);
};

RawNounsContext.prototype.Nicu = function() {
    return this.getToken(HisyeoParser.Nicu, 0);
};

RawNounsContext.prototype.Nixin = function() {
    return this.getToken(HisyeoParser.Nixin, 0);
};

RawNounsContext.prototype.Nilol = function() {
    return this.getToken(HisyeoParser.Nilol, 0);
};

RawNounsContext.prototype.Nukulo = function() {
    return this.getToken(HisyeoParser.Nukulo, 0);
};

RawNounsContext.prototype.Nucoto = function() {
    return this.getToken(HisyeoParser.Nucoto, 0);
};

RawNounsContext.prototype.Numuno = function() {
    return this.getToken(HisyeoParser.Numuno, 0);
};

RawNounsContext.prototype.Nuluhu = function() {
    return this.getToken(HisyeoParser.Nuluhu, 0);
};

RawNounsContext.prototype.Wokto = function() {
    return this.getToken(HisyeoParser.Wokto, 0);
};

RawNounsContext.prototype.Wobi = function() {
    return this.getToken(HisyeoParser.Wobi, 0);
};

RawNounsContext.prototype.Wokut = function() {
    return this.getToken(HisyeoParser.Wokut, 0);
};

RawNounsContext.prototype.Nuyo = function() {
    return this.getToken(HisyeoParser.Nuyo, 0);
};

RawNounsContext.prototype.Woloko = function() {
    return this.getToken(HisyeoParser.Woloko, 0);
};

RawNounsContext.prototype.Wowoe = function() {
    return this.getToken(HisyeoParser.Wowoe, 0);
};

RawNounsContext.prototype.Woyu = function() {
    return this.getToken(HisyeoParser.Woyu, 0);
};

RawNounsContext.prototype.Wolik = function() {
    return this.getToken(HisyeoParser.Wolik, 0);
};

RawNounsContext.prototype.Wexon = function() {
    return this.getToken(HisyeoParser.Wexon, 0);
};

RawNounsContext.prototype.Wikse = function() {
    return this.getToken(HisyeoParser.Wikse, 0);
};

RawNounsContext.prototype.Wixonu = function() {
    return this.getToken(HisyeoParser.Wixonu, 0);
};

RawNounsContext.prototype.Wik = function() {
    return this.getToken(HisyeoParser.Wik, 0);
};

RawNounsContext.prototype.Wiluwo = function() {
    return this.getToken(HisyeoParser.Wiluwo, 0);
};

RawNounsContext.prototype.Wuto = function() {
    return this.getToken(HisyeoParser.Wuto, 0);
};

RawNounsContext.prototype.Wibolo = function() {
    return this.getToken(HisyeoParser.Wibolo, 0);
};

RawNounsContext.prototype.Wulus = function() {
    return this.getToken(HisyeoParser.Wulus, 0);
};

RawNounsContext.prototype.Wutun = function() {
    return this.getToken(HisyeoParser.Wutun, 0);
};

RawNounsContext.prototype.Wuot = function() {
    return this.getToken(HisyeoParser.Wuot, 0);
};

RawNounsContext.prototype.Lozido = function() {
    return this.getToken(HisyeoParser.Lozido, 0);
};

RawNounsContext.prototype.Lozo = function() {
    return this.getToken(HisyeoParser.Lozo, 0);
};

RawNounsContext.prototype.Lono = function() {
    return this.getToken(HisyeoParser.Lono, 0);
};

RawNounsContext.prototype.Longi = function() {
    return this.getToken(HisyeoParser.Longi, 0);
};

RawNounsContext.prototype.Lolu = function() {
    return this.getToken(HisyeoParser.Lolu, 0);
};

RawNounsContext.prototype.Leknek = function() {
    return this.getToken(HisyeoParser.Leknek, 0);
};

RawNounsContext.prototype.Lonkin = function() {
    return this.getToken(HisyeoParser.Lonkin, 0);
};

RawNounsContext.prototype.Lexetko = function() {
    return this.getToken(HisyeoParser.Lexetko, 0);
};

RawNounsContext.prototype.Lismu = function() {
    return this.getToken(HisyeoParser.Lismu, 0);
};

RawNounsContext.prototype.Listo = function() {
    return this.getToken(HisyeoParser.Listo, 0);
};

RawNounsContext.prototype.Limien = function() {
    return this.getToken(HisyeoParser.Limien, 0);
};

RawNounsContext.prototype.Libu = function() {
    return this.getToken(HisyeoParser.Libu, 0);
};

RawNounsContext.prototype.Luhu = function() {
    return this.getToken(HisyeoParser.Luhu, 0);
};

RawNounsContext.prototype.Luok = function() {
    return this.getToken(HisyeoParser.Luok, 0);
};

RawNounsContext.prototype.Luicu = function() {
    return this.getToken(HisyeoParser.Luicu, 0);
};

RawNounsContext.prototype.Lucku = function() {
    return this.getToken(HisyeoParser.Lucku, 0);
};

RawNounsContext.prototype.Yokuntik = function() {
    return this.getToken(HisyeoParser.Yokuntik, 0);
};

RawNounsContext.prototype.Yogo = function() {
    return this.getToken(HisyeoParser.Yogo, 0);
};

RawNounsContext.prototype.Yoskinyo = function() {
    return this.getToken(HisyeoParser.Yoskinyo, 0);
};

RawNounsContext.prototype.Yoldun = function() {
    return this.getToken(HisyeoParser.Yoldun, 0);
};

RawNounsContext.prototype.Youxin = function() {
    return this.getToken(HisyeoParser.Youxin, 0);
};

RawNounsContext.prototype.Yocno = function() {
    return this.getToken(HisyeoParser.Yocno, 0);
};

RawNounsContext.prototype.Yone = function() {
    return this.getToken(HisyeoParser.Yone, 0);
};

RawNounsContext.prototype.Yinyunci = function() {
    return this.getToken(HisyeoParser.Yinyunci, 0);
};

RawNounsContext.prototype.Yofuk = function() {
    return this.getToken(HisyeoParser.Yofuk, 0);
};

RawNounsContext.prototype.Yukwoi = function() {
    return this.getToken(HisyeoParser.Yukwoi, 0);
};

RawNounsContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterRawNouns(this);
	}
};

RawNounsContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitRawNouns(this);
	}
};

RawNounsContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitRawNouns(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.RawNounsContext = RawNounsContext;

HisyeoParser.prototype.rawNouns = function() {

    var localctx = new RawNounsContext(this, this._ctx, this.state);
    this.enterRule(localctx, 54, HisyeoParser.RULE_rawNouns);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 279;
        _la = this._input.LA(1);
        if(!(((((_la - 8)) & ~0x1f) == 0 && ((1 << (_la - 8)) & ((1 << (HisyeoParser.Oudi - 8)) | (1 << (HisyeoParser.Oklumun - 8)) | (1 << (HisyeoParser.Oksun - 8)) | (1 << (HisyeoParser.Ocuo - 8)) | (1 << (HisyeoParser.Okoxu - 8)) | (1 << (HisyeoParser.Ostok - 8)) | (1 << (HisyeoParser.Oboki - 8)) | (1 << (HisyeoParser.Obo - 8)) | (1 << (HisyeoParser.Ongolo - 8)) | (1 << (HisyeoParser.Ohel - 8)) | (1 << (HisyeoParser.Onwoni - 8)) | (1 << (HisyeoParser.Otsotot - 8)) | (1 << (HisyeoParser.Onfibi - 8)))) !== 0) || ((((_la - 42)) & ~0x1f) == 0 && ((1 << (_la - 42)) & ((1 << (HisyeoParser.Osti - 42)) | (1 << (HisyeoParser.Ozil - 42)) | (1 << (HisyeoParser.Eloi - 42)) | (1 << (HisyeoParser.Eleke - 42)) | (1 << (HisyeoParser.Etso - 42)) | (1 << (HisyeoParser.Ebol - 42)) | (1 << (HisyeoParser.Itihos - 42)) | (1 << (HisyeoParser.Enbukun - 42)) | (1 << (HisyeoParser.Enkomon - 42)) | (1 << (HisyeoParser.Iciwu - 42)) | (1 << (HisyeoParser.Istihol - 42)))) !== 0) || ((((_la - 75)) & ~0x1f) == 0 && ((1 << (_la - 75)) & ((1 << (HisyeoParser.Isenso - 75)) | (1 << (HisyeoParser.Isbonxu - 75)) | (1 << (HisyeoParser.Ixolo - 75)) | (1 << (HisyeoParser.Isibo - 75)) | (1 << (HisyeoParser.Ibuwe - 75)) | (1 << (HisyeoParser.Ibole - 75)) | (1 << (HisyeoParser.Inboli - 75)) | (1 << (HisyeoParser.Ile - 75)) | (1 << (HisyeoParser.Umo - 75)) | (1 << (HisyeoParser.Undofol - 75)) | (1 << (HisyeoParser.Uyo - 75)) | (1 << (HisyeoParser.Unbu - 75)) | (1 << (HisyeoParser.Usen - 75)) | (1 << (HisyeoParser.Ucumi - 75)))) !== 0) || ((((_la - 109)) & ~0x1f) == 0 && ((1 << (_la - 109)) & ((1 << (HisyeoParser.Usmon - 109)) | (1 << (HisyeoParser.Ulonfu - 109)) | (1 << (HisyeoParser.Ulogun - 109)) | (1 << (HisyeoParser.Unfuno - 109)) | (1 << (HisyeoParser.Ulzo - 109)) | (1 << (HisyeoParser.Hokoli - 109)) | (1 << (HisyeoParser.Hosoun - 109)) | (1 << (HisyeoParser.Hoxobe - 109)) | (1 << (HisyeoParser.Hondon - 109)) | (1 << (HisyeoParser.Hoktun - 109)) | (1 << (HisyeoParser.Hofezi - 109)) | (1 << (HisyeoParser.Honcou - 109)) | (1 << (HisyeoParser.Holuk - 109)) | (1 << (HisyeoParser.Holmo - 109)))) !== 0) || ((((_la - 143)) & ~0x1f) == 0 && ((1 << (_la - 143)) & ((1 << (HisyeoParser.Honyo - 143)) | (1 << (HisyeoParser.Henelo - 143)) | (1 << (HisyeoParser.Hitsu - 143)) | (1 << (HisyeoParser.Hismo - 143)) | (1 << (HisyeoParser.Hunzidu - 143)) | (1 << (HisyeoParser.Hustun - 143)) | (1 << (HisyeoParser.Huzon - 143)) | (1 << (HisyeoParser.Hunsuon - 143)) | (1 << (HisyeoParser.Huwuncul - 143)) | (1 << (HisyeoParser.Huwu - 143)) | (1 << (HisyeoParser.Hiskunco - 143)) | (1 << (HisyeoParser.Hulodek - 143)) | (1 << (HisyeoParser.Hulu - 143)))) !== 0) || ((((_la - 181)) & ~0x1f) == 0 && ((1 << (_la - 181)) & ((1 << (HisyeoParser.Kolowu - 181)) | (1 << (HisyeoParser.Kokoku - 181)) | (1 << (HisyeoParser.Kotfusu - 181)) | (1 << (HisyeoParser.Komu - 181)) | (1 << (HisyeoParser.Kolmudul - 181)) | (1 << (HisyeoParser.Kosmo - 181)) | (1 << (HisyeoParser.Kelos - 181)) | (1 << (HisyeoParser.Kiungo - 181)) | (1 << (HisyeoParser.Kistose - 181)) | (1 << (HisyeoParser.Kisko - 181)) | (1 << (HisyeoParser.Kino - 181)))) !== 0) || ((((_la - 213)) & ~0x1f) == 0 && ((1 << (_la - 213)) & ((1 << (HisyeoParser.Kuunme - 213)) | (1 << (HisyeoParser.Kinyosel - 213)) | (1 << (HisyeoParser.Kukwon - 213)) | (1 << (HisyeoParser.Kuon - 213)) | (1 << (HisyeoParser.Kuocyo - 213)) | (1 << (HisyeoParser.Kukmut - 213)) | (1 << (HisyeoParser.Kusowi - 213)) | (1 << (HisyeoParser.Kunonti - 213)) | (1 << (HisyeoParser.Kudu - 213)) | (1 << (HisyeoParser.Kumun - 213)) | (1 << (HisyeoParser.Kuoxi - 213)) | (1 << (HisyeoParser.Kunhiun - 213)) | (1 << (HisyeoParser.Kuncien - 213)) | (1 << (HisyeoParser.Kungiyo - 213)) | (1 << (HisyeoParser.Kunbi - 213)) | (1 << (HisyeoParser.Kuldu - 213)) | (1 << (HisyeoParser.Gos - 213)) | (1 << (HisyeoParser.Kulunun - 213)) | (1 << (HisyeoParser.Gonbu - 213)))) !== 0) || ((((_la - 246)) & ~0x1f) == 0 && ((1 << (_la - 246)) & ((1 << (HisyeoParser.Gongoxi - 246)) | (1 << (HisyeoParser.Goyu - 246)) | (1 << (HisyeoParser.Geko - 246)) | (1 << (HisyeoParser.Gito - 246)) | (1 << (HisyeoParser.Gubuyo - 246)) | (1 << (HisyeoParser.Gisgul - 246)) | (1 << (HisyeoParser.Gueyu - 246)) | (1 << (HisyeoParser.Guexo - 246)) | (1 << (HisyeoParser.Gundole - 246)) | (1 << (HisyeoParser.Gudolo - 246)) | (1 << (HisyeoParser.Gumi - 246)) | (1 << (HisyeoParser.Gufoxe - 246)) | (1 << (HisyeoParser.Gulu - 246)))) !== 0) || ((((_la - 282)) & ~0x1f) == 0 && ((1 << (_la - 282)) & ((1 << (HisyeoParser.Tohilok - 282)) | (1 << (HisyeoParser.Toliyo - 282)) | (1 << (HisyeoParser.Towe - 282)) | (1 << (HisyeoParser.Tonbokcut - 282)) | (1 << (HisyeoParser.Tolen - 282)) | (1 << (HisyeoParser.Toliko - 282)) | (1 << (HisyeoParser.Tolxeto - 282)) | (1 << (HisyeoParser.Tomos - 282)) | (1 << (HisyeoParser.Toxutsi - 282)) | (1 << (HisyeoParser.Tetek - 282)) | (1 << (HisyeoParser.Tixo - 282)) | (1 << (HisyeoParser.Tubo - 282)) | (1 << (HisyeoParser.Titon - 282)) | (1 << (HisyeoParser.Timiok - 282)))) !== 0) || ((((_la - 315)) & ~0x1f) == 0 && ((1 << (_la - 315)) & ((1 << (HisyeoParser.Tundu - 315)) | (1 << (HisyeoParser.Tulono - 315)) | (1 << (HisyeoParser.Comen - 315)) | (1 << (HisyeoParser.Cokwoli - 315)) | (1 << (HisyeoParser.Conoi - 315)) | (1 << (HisyeoParser.Cocko - 315)) | (1 << (HisyeoParser.Ceo - 315)) | (1 << (HisyeoParser.Cen - 315)) | (1 << (HisyeoParser.Cino - 315)) | (1 << (HisyeoParser.Cingi - 315)))) !== 0) || ((((_la - 347)) & ~0x1f) == 0 && ((1 << (_la - 347)) & ((1 << (HisyeoParser.Ciwindi - 347)) | (1 << (HisyeoParser.Cikinil - 347)) | (1 << (HisyeoParser.Cibon - 347)) | (1 << (HisyeoParser.Cigilsu - 347)) | (1 << (HisyeoParser.Cuskido - 347)) | (1 << (HisyeoParser.Cuonwun - 347)) | (1 << (HisyeoParser.Cui - 347)) | (1 << (HisyeoParser.Cundol - 347)) | (1 << (HisyeoParser.Sokofu - 347)))) !== 0) || ((((_la - 379)) & ~0x1f) == 0 && ((1 << (_la - 379)) & ((1 << (HisyeoParser.Culci - 379)) | (1 << (HisyeoParser.Sotnin - 379)) | (1 << (HisyeoParser.Culul - 379)) | (1 << (HisyeoParser.Soden - 379)) | (1 << (HisyeoParser.Solilo - 379)) | (1 << (HisyeoParser.Solwoc - 379)) | (1 << (HisyeoParser.Sotun - 379)) | (1 << (HisyeoParser.Sohouk - 379)) | (1 << (HisyeoParser.Sobo - 379)) | (1 << (HisyeoParser.Senwic - 379)) | (1 << (HisyeoParser.Seki - 379)) | (1 << (HisyeoParser.Sedu - 379)) | (1 << (HisyeoParser.Semoi - 379)) | (1 << (HisyeoParser.Sekiton - 379)) | (1 << (HisyeoParser.Siskin - 379)))) !== 0) || ((((_la - 412)) & ~0x1f) == 0 && ((1 << (_la - 412)) & ((1 << (HisyeoParser.Sel - 412)) | (1 << (HisyeoParser.Sieto - 412)) | (1 << (HisyeoParser.Sinsi - 412)) | (1 << (HisyeoParser.Sikot - 412)) | (1 << (HisyeoParser.Sintokmo - 412)) | (1 << (HisyeoParser.Sikin - 412)) | (1 << (HisyeoParser.Suhot - 412)) | (1 << (HisyeoParser.Sukyunik - 412)) | (1 << (HisyeoParser.Sufoun - 412)) | (1 << (HisyeoParser.Sundibot - 412)) | (1 << (HisyeoParser.Sutuo - 412)) | (1 << (HisyeoParser.Suson - 412)) | (1 << (HisyeoParser.Xohofec - 412)) | (1 << (HisyeoParser.Sunbidu - 412)) | (1 << (HisyeoParser.Xofo - 412)))) !== 0) || ((((_la - 448)) & ~0x1f) == 0 && ((1 << (_la - 448)) & ((1 << (HisyeoParser.Xomutlo - 448)) | (1 << (HisyeoParser.Xolu - 448)) | (1 << (HisyeoParser.Xemetsen - 448)) | (1 << (HisyeoParser.Xingo - 448)) | (1 << (HisyeoParser.Xifon - 448)) | (1 << (HisyeoParser.Xiulo - 448)) | (1 << (HisyeoParser.Xixulko - 448)) | (1 << (HisyeoParser.Ximol - 448)) | (1 << (HisyeoParser.Xincuon - 448)) | (1 << (HisyeoParser.Ximu - 448)) | (1 << (HisyeoParser.Xuto - 448)) | (1 << (HisyeoParser.Xuk - 448)) | (1 << (HisyeoParser.Doi - 448)) | (1 << (HisyeoParser.Xuxok - 448)) | (1 << (HisyeoParser.Doinbi - 448)))) !== 0) || ((((_la - 488)) & ~0x1f) == 0 && ((1 << (_la - 488)) & ((1 << (HisyeoParser.Donus - 488)) | (1 << (HisyeoParser.Docui - 488)) | (1 << (HisyeoParser.Donuxin - 488)) | (1 << (HisyeoParser.Deku - 488)) | (1 << (HisyeoParser.Dibo - 488)) | (1 << (HisyeoParser.Detoi - 488)) | (1 << (HisyeoParser.Dinci - 488)) | (1 << (HisyeoParser.Dinzou - 488)) | (1 << (HisyeoParser.Dumoko - 488)) | (1 << (HisyeoParser.Duwoni - 488)) | (1 << (HisyeoParser.Duuncit - 488)) | (1 << (HisyeoParser.Zoso - 488)))) !== 0) || ((((_la - 520)) & ~0x1f) == 0 && ((1 << (_la - 520)) & ((1 << (HisyeoParser.Zomo - 520)) | (1 << (HisyeoParser.Zoston - 520)) | (1 << (HisyeoParser.Zomi - 520)) | (1 << (HisyeoParser.Zonwul - 520)) | (1 << (HisyeoParser.Zowo - 520)) | (1 << (HisyeoParser.Zoloni - 520)) | (1 << (HisyeoParser.Zohun - 520)) | (1 << (HisyeoParser.Zoli - 520)) | (1 << (HisyeoParser.Zogoc - 520)) | (1 << (HisyeoParser.Zesto - 520)) | (1 << (HisyeoParser.Zizime - 520)) | (1 << (HisyeoParser.Zinkon - 520)) | (1 << (HisyeoParser.Zixitu - 520)) | (1 << (HisyeoParser.Ziziyo - 520)) | (1 << (HisyeoParser.Zuko - 520)) | (1 << (HisyeoParser.Zusbot - 520)))) !== 0) || ((((_la - 552)) & ~0x1f) == 0 && ((1 << (_la - 552)) & ((1 << (HisyeoParser.Zungo - 552)) | (1 << (HisyeoParser.Zuntulu - 552)) | (1 << (HisyeoParser.Zuhu - 552)) | (1 << (HisyeoParser.Zunlo - 552)) | (1 << (HisyeoParser.Boholon - 552)) | (1 << (HisyeoParser.Bogo - 552)) | (1 << (HisyeoParser.Bostofis - 552)) | (1 << (HisyeoParser.Boxo - 552)) | (1 << (HisyeoParser.Boboun - 552)) | (1 << (HisyeoParser.Bolce - 552)) | (1 << (HisyeoParser.Bonti - 552)) | (1 << (HisyeoParser.Bokbun - 552)) | (1 << (HisyeoParser.Bolfele - 552)))) !== 0) || ((((_la - 588)) & ~0x1f) == 0 && ((1 << (_la - 588)) & ((1 << (HisyeoParser.Beiku - 588)) | (1 << (HisyeoParser.Belete - 588)) | (1 << (HisyeoParser.Bindu - 588)) | (1 << (HisyeoParser.Binleo - 588)) | (1 << (HisyeoParser.Bitun - 588)) | (1 << (HisyeoParser.Biomu - 588)) | (1 << (HisyeoParser.Binton - 588)) | (1 << (HisyeoParser.Buswelin - 588)) | (1 << (HisyeoParser.Buyencok - 588)) | (1 << (HisyeoParser.Budogo - 588)))) !== 0) || ((((_la - 622)) & ~0x1f) == 0 && ((1 << (_la - 622)) & ((1 << (HisyeoParser.Bumi - 622)) | (1 << (HisyeoParser.Buntut - 622)) | (1 << (HisyeoParser.Bunduki - 622)) | (1 << (HisyeoParser.Fout - 622)) | (1 << (HisyeoParser.Bulusi - 622)) | (1 << (HisyeoParser.Fonolon - 622)) | (1 << (HisyeoParser.Fonxin - 622)) | (1 << (HisyeoParser.Folo - 622)) | (1 << (HisyeoParser.Fohon - 622)) | (1 << (HisyeoParser.Fodoloc - 622)) | (1 << (HisyeoParser.Fecko - 622)) | (1 << (HisyeoParser.Fikwun - 622)) | (1 << (HisyeoParser.Fenuo - 622)))) !== 0) || ((((_la - 657)) & ~0x1f) == 0 && ((1 << (_la - 657)) & ((1 << (HisyeoParser.Filo - 657)) | (1 << (HisyeoParser.Fun - 657)) | (1 << (HisyeoParser.Fuongok - 657)) | (1 << (HisyeoParser.Fukuxi - 657)) | (1 << (HisyeoParser.Fuus - 657)) | (1 << (HisyeoParser.Fuxubin - 657)) | (1 << (HisyeoParser.Funlok - 657)) | (1 << (HisyeoParser.Motuo - 657)) | (1 << (HisyeoParser.Mocko - 657)) | (1 << (HisyeoParser.Mozulis - 657)) | (1 << (HisyeoParser.Mozun - 657)) | (1 << (HisyeoParser.Mongo - 657)) | (1 << (HisyeoParser.Mokofo - 657)))) !== 0) || ((((_la - 689)) & ~0x1f) == 0 && ((1 << (_la - 689)) & ((1 << (HisyeoParser.Moto - 689)) | (1 << (HisyeoParser.Motowo - 689)) | (1 << (HisyeoParser.Motifo - 689)) | (1 << (HisyeoParser.Menyuu - 689)) | (1 << (HisyeoParser.Meloc - 689)) | (1 << (HisyeoParser.Minyoto - 689)) | (1 << (HisyeoParser.Minyo - 689)) | (1 << (HisyeoParser.Mikdol - 689)) | (1 << (HisyeoParser.Miebil - 689)) | (1 << (HisyeoParser.Mitmo - 689)) | (1 << (HisyeoParser.Micin - 689)) | (1 << (HisyeoParser.Miencok - 689)) | (1 << (HisyeoParser.Muni - 689)))) !== 0) || ((((_la - 721)) & ~0x1f) == 0 && ((1 << (_la - 721)) & ((1 << (HisyeoParser.Mutyu - 721)) | (1 << (HisyeoParser.Muesi - 721)) | (1 << (HisyeoParser.Mukonun - 721)) | (1 << (HisyeoParser.Muhoyon - 721)) | (1 << (HisyeoParser.Muxi - 721)) | (1 << (HisyeoParser.Noo - 721)) | (1 << (HisyeoParser.Nouku - 721)) | (1 << (HisyeoParser.Nozi - 721)) | (1 << (HisyeoParser.Non - 721)) | (1 << (HisyeoParser.Nomu - 721)) | (1 << (HisyeoParser.Noso - 721)) | (1 << (HisyeoParser.Nodu - 721)) | (1 << (HisyeoParser.Nonto - 721)) | (1 << (HisyeoParser.Neigin - 721)) | (1 << (HisyeoParser.Nokso - 721)) | (1 << (HisyeoParser.Noilu - 721)) | (1 << (HisyeoParser.Nec - 721)))) !== 0) || ((((_la - 760)) & ~0x1f) == 0 && ((1 << (_la - 760)) & ((1 << (HisyeoParser.Nicu - 760)) | (1 << (HisyeoParser.Nixin - 760)) | (1 << (HisyeoParser.Nilol - 760)) | (1 << (HisyeoParser.Nucoto - 760)) | (1 << (HisyeoParser.Nukulo - 760)) | (1 << (HisyeoParser.Numuno - 760)) | (1 << (HisyeoParser.Nuluhu - 760)) | (1 << (HisyeoParser.Nuyo - 760)) | (1 << (HisyeoParser.Wokut - 760)) | (1 << (HisyeoParser.Wokto - 760)) | (1 << (HisyeoParser.Wobi - 760)) | (1 << (HisyeoParser.Woyu - 760)) | (1 << (HisyeoParser.Woloko - 760)) | (1 << (HisyeoParser.Wowoe - 760)))) !== 0) || ((((_la - 794)) & ~0x1f) == 0 && ((1 << (_la - 794)) & ((1 << (HisyeoParser.Wolik - 794)) | (1 << (HisyeoParser.Wexon - 794)) | (1 << (HisyeoParser.Wikse - 794)) | (1 << (HisyeoParser.Wixonu - 794)) | (1 << (HisyeoParser.Wibolo - 794)) | (1 << (HisyeoParser.Wuto - 794)) | (1 << (HisyeoParser.Wutun - 794)) | (1 << (HisyeoParser.Wik - 794)) | (1 << (HisyeoParser.Wiluwo - 794)) | (1 << (HisyeoParser.Wulus - 794)) | (1 << (HisyeoParser.Wuot - 794)) | (1 << (HisyeoParser.Lozido - 794)) | (1 << (HisyeoParser.Longi - 794)) | (1 << (HisyeoParser.Lozo - 794)) | (1 << (HisyeoParser.Lono - 794)) | (1 << (HisyeoParser.Lolu - 794)))) !== 0) || ((((_la - 829)) & ~0x1f) == 0 && ((1 << (_la - 829)) & ((1 << (HisyeoParser.Lonkin - 829)) | (1 << (HisyeoParser.Leknek - 829)) | (1 << (HisyeoParser.Lexetko - 829)) | (1 << (HisyeoParser.Libu - 829)) | (1 << (HisyeoParser.Listo - 829)) | (1 << (HisyeoParser.Luhu - 829)) | (1 << (HisyeoParser.Limien - 829)) | (1 << (HisyeoParser.Lismu - 829)) | (1 << (HisyeoParser.Luicu - 829)) | (1 << (HisyeoParser.Luok - 829)) | (1 << (HisyeoParser.Lucku - 829)) | (1 << (HisyeoParser.Yokuntik - 829)) | (1 << (HisyeoParser.Yoskinyo - 829)) | (1 << (HisyeoParser.Yogo - 829)))) !== 0) || ((((_la - 864)) & ~0x1f) == 0 && ((1 << (_la - 864)) & ((1 << (HisyeoParser.Yofuk - 864)) | (1 << (HisyeoParser.Yoldun - 864)) | (1 << (HisyeoParser.Youxin - 864)) | (1 << (HisyeoParser.Yocno - 864)) | (1 << (HisyeoParser.Yone - 864)) | (1 << (HisyeoParser.Yinyunci - 864)) | (1 << (HisyeoParser.Yukwoi - 864)))) !== 0))) {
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
    this.ruleIndex = HisyeoParser.RULE_rawModifiers;
    return this;
}

RawModifiersContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
RawModifiersContext.prototype.constructor = RawModifiersContext;

RawModifiersContext.prototype.Oksios = function() {
    return this.getToken(HisyeoParser.Oksios, 0);
};

RawModifiersContext.prototype.Ogoge = function() {
    return this.getToken(HisyeoParser.Ogoge, 0);
};

RawModifiersContext.prototype.Osyen = function() {
    return this.getToken(HisyeoParser.Osyen, 0);
};

RawModifiersContext.prototype.Otos = function() {
    return this.getToken(HisyeoParser.Otos, 0);
};

RawModifiersContext.prototype.Obunyun = function() {
    return this.getToken(HisyeoParser.Obunyun, 0);
};

RawModifiersContext.prototype.Ofine = function() {
    return this.getToken(HisyeoParser.Ofine, 0);
};

RawModifiersContext.prototype.Omulto = function() {
    return this.getToken(HisyeoParser.Omulto, 0);
};

RawModifiersContext.prototype.Oltu = function() {
    return this.getToken(HisyeoParser.Oltu, 0);
};

RawModifiersContext.prototype.Osole = function() {
    return this.getToken(HisyeoParser.Osole, 0);
};

RawModifiersContext.prototype.Odon = function() {
    return this.getToken(HisyeoParser.Odon, 0);
};

RawModifiersContext.prototype.Obok = function() {
    return this.getToken(HisyeoParser.Obok, 0);
};

RawModifiersContext.prototype.Elentet = function() {
    return this.getToken(HisyeoParser.Elentet, 0);
};

RawModifiersContext.prototype.Efun = function() {
    return this.getToken(HisyeoParser.Efun, 0);
};

RawModifiersContext.prototype.Eme = function() {
    return this.getToken(HisyeoParser.Eme, 0);
};

RawModifiersContext.prototype.Eleo = function() {
    return this.getToken(HisyeoParser.Eleo, 0);
};

RawModifiersContext.prototype.Isbulyol = function() {
    return this.getToken(HisyeoParser.Isbulyol, 0);
};

RawModifiersContext.prototype.Infultin = function() {
    return this.getToken(HisyeoParser.Infultin, 0);
};

RawModifiersContext.prototype.Ibudu = function() {
    return this.getToken(HisyeoParser.Ibudu, 0);
};

RawModifiersContext.prototype.Iwote = function() {
    return this.getToken(HisyeoParser.Iwote, 0);
};

RawModifiersContext.prototype.Usundul = function() {
    return this.getToken(HisyeoParser.Usundul, 0);
};

RawModifiersContext.prototype.Ilxizuk = function() {
    return this.getToken(HisyeoParser.Ilxizuk, 0);
};

RawModifiersContext.prototype.Uklo = function() {
    return this.getToken(HisyeoParser.Uklo, 0);
};

RawModifiersContext.prototype.Ubenus = function() {
    return this.getToken(HisyeoParser.Ubenus, 0);
};

RawModifiersContext.prototype.Ubolni = function() {
    return this.getToken(HisyeoParser.Ubolni, 0);
};

RawModifiersContext.prototype.Ufulit = function() {
    return this.getToken(HisyeoParser.Ufulit, 0);
};

RawModifiersContext.prototype.Unbol = function() {
    return this.getToken(HisyeoParser.Unbol, 0);
};

RawModifiersContext.prototype.Utok = function() {
    return this.getToken(HisyeoParser.Utok, 0);
};

RawModifiersContext.prototype.Usowo = function() {
    return this.getToken(HisyeoParser.Usowo, 0);
};

RawModifiersContext.prototype.Umomi = function() {
    return this.getToken(HisyeoParser.Umomi, 0);
};

RawModifiersContext.prototype.Uncoi = function() {
    return this.getToken(HisyeoParser.Uncoi, 0);
};

RawModifiersContext.prototype.Unidu = function() {
    return this.getToken(HisyeoParser.Unidu, 0);
};

RawModifiersContext.prototype.Ulkefi = function() {
    return this.getToken(HisyeoParser.Ulkefi, 0);
};

RawModifiersContext.prototype.Hoos = function() {
    return this.getToken(HisyeoParser.Hoos, 0);
};

RawModifiersContext.prototype.Ulgukin = function() {
    return this.getToken(HisyeoParser.Ulgukin, 0);
};

RawModifiersContext.prototype.Hokuxi = function() {
    return this.getToken(HisyeoParser.Hokuxi, 0);
};

RawModifiersContext.prototype.Hokiki = function() {
    return this.getToken(HisyeoParser.Hokiki, 0);
};

RawModifiersContext.prototype.Hosin = function() {
    return this.getToken(HisyeoParser.Hosin, 0);
};

RawModifiersContext.prototype.Homus = function() {
    return this.getToken(HisyeoParser.Homus, 0);
};

RawModifiersContext.prototype.Hondot = function() {
    return this.getToken(HisyeoParser.Hondot, 0);
};

RawModifiersContext.prototype.Henonde = function() {
    return this.getToken(HisyeoParser.Henonde, 0);
};

RawModifiersContext.prototype.Hiklihos = function() {
    return this.getToken(HisyeoParser.Hiklihos, 0);
};

RawModifiersContext.prototype.Helxun = function() {
    return this.getToken(HisyeoParser.Helxun, 0);
};

RawModifiersContext.prototype.Hitnodet = function() {
    return this.getToken(HisyeoParser.Hitnodet, 0);
};

RawModifiersContext.prototype.Hiyoli = function() {
    return this.getToken(HisyeoParser.Hiyoli, 0);
};

RawModifiersContext.prototype.Hizon = function() {
    return this.getToken(HisyeoParser.Hizon, 0);
};

RawModifiersContext.prototype.Huunhu = function() {
    return this.getToken(HisyeoParser.Huunhu, 0);
};

RawModifiersContext.prototype.Huluko = function() {
    return this.getToken(HisyeoParser.Huluko, 0);
};

RawModifiersContext.prototype.Hunsik = function() {
    return this.getToken(HisyeoParser.Hunsik, 0);
};

RawModifiersContext.prototype.Hudul = function() {
    return this.getToken(HisyeoParser.Hudul, 0);
};

RawModifiersContext.prototype.Kotonhon = function() {
    return this.getToken(HisyeoParser.Kotonhon, 0);
};

RawModifiersContext.prototype.Kocko = function() {
    return this.getToken(HisyeoParser.Kocko, 0);
};

RawModifiersContext.prototype.Kotilmok = function() {
    return this.getToken(HisyeoParser.Kotilmok, 0);
};

RawModifiersContext.prototype.Kobut = function() {
    return this.getToken(HisyeoParser.Kobut, 0);
};

RawModifiersContext.prototype.Konxo = function() {
    return this.getToken(HisyeoParser.Konxo, 0);
};

RawModifiersContext.prototype.Konwo = function() {
    return this.getToken(HisyeoParser.Konwo, 0);
};

RawModifiersContext.prototype.Konbokbo = function() {
    return this.getToken(HisyeoParser.Konbokbo, 0);
};

RawModifiersContext.prototype.Kotikol = function() {
    return this.getToken(HisyeoParser.Kotikol, 0);
};

RawModifiersContext.prototype.Koxente = function() {
    return this.getToken(HisyeoParser.Koxente, 0);
};

RawModifiersContext.prototype.Kodus = function() {
    return this.getToken(HisyeoParser.Kodus, 0);
};

RawModifiersContext.prototype.Konen = function() {
    return this.getToken(HisyeoParser.Konen, 0);
};

RawModifiersContext.prototype.Kondonse = function() {
    return this.getToken(HisyeoParser.Kondonse, 0);
};

RawModifiersContext.prototype.Konyec = function() {
    return this.getToken(HisyeoParser.Konyec, 0);
};

RawModifiersContext.prototype.Keskin = function() {
    return this.getToken(HisyeoParser.Keskin, 0);
};

RawModifiersContext.prototype.Kexik = function() {
    return this.getToken(HisyeoParser.Kexik, 0);
};

RawModifiersContext.prototype.Kiluku = function() {
    return this.getToken(HisyeoParser.Kiluku, 0);
};

RawModifiersContext.prototype.Konbo = function() {
    return this.getToken(HisyeoParser.Konbo, 0);
};

RawModifiersContext.prototype.Kioso = function() {
    return this.getToken(HisyeoParser.Kioso, 0);
};

RawModifiersContext.prototype.Kikolo = function() {
    return this.getToken(HisyeoParser.Kikolo, 0);
};

RawModifiersContext.prototype.Kinoxi = function() {
    return this.getToken(HisyeoParser.Kinoxi, 0);
};

RawModifiersContext.prototype.Kildo = function() {
    return this.getToken(HisyeoParser.Kildo, 0);
};

RawModifiersContext.prototype.Kiyo = function() {
    return this.getToken(HisyeoParser.Kiyo, 0);
};

RawModifiersContext.prototype.Kutin = function() {
    return this.getToken(HisyeoParser.Kutin, 0);
};

RawModifiersContext.prototype.Kinlik = function() {
    return this.getToken(HisyeoParser.Kinlik, 0);
};

RawModifiersContext.prototype.Kuonlon = function() {
    return this.getToken(HisyeoParser.Kuonlon, 0);
};

RawModifiersContext.prototype.Kuzou = function() {
    return this.getToken(HisyeoParser.Kuzou, 0);
};

RawModifiersContext.prototype.Gosil = function() {
    return this.getToken(HisyeoParser.Gosil, 0);
};

RawModifiersContext.prototype.Kuyo = function() {
    return this.getToken(HisyeoParser.Kuyo, 0);
};

RawModifiersContext.prototype.Gonzil = function() {
    return this.getToken(HisyeoParser.Gonzil, 0);
};

RawModifiersContext.prototype.Golbinus = function() {
    return this.getToken(HisyeoParser.Golbinus, 0);
};

RawModifiersContext.prototype.Golfon = function() {
    return this.getToken(HisyeoParser.Golfon, 0);
};

RawModifiersContext.prototype.Go = function() {
    return this.getToken(HisyeoParser.Go, 0);
};

RawModifiersContext.prototype.Gonyumon = function() {
    return this.getToken(HisyeoParser.Gonyumon, 0);
};

RawModifiersContext.prototype.Goluo = function() {
    return this.getToken(HisyeoParser.Goluo, 0);
};

RawModifiersContext.prototype.Gowo = function() {
    return this.getToken(HisyeoParser.Gowo, 0);
};

RawModifiersContext.prototype.Gemolen = function() {
    return this.getToken(HisyeoParser.Gemolen, 0);
};

RawModifiersContext.prototype.Gelmis = function() {
    return this.getToken(HisyeoParser.Gelmis, 0);
};

RawModifiersContext.prototype.Gik = function() {
    return this.getToken(HisyeoParser.Gik, 0);
};

RawModifiersContext.prototype.Gion = function() {
    return this.getToken(HisyeoParser.Gion, 0);
};

RawModifiersContext.prototype.Gufis = function() {
    return this.getToken(HisyeoParser.Gufis, 0);
};

RawModifiersContext.prototype.Guso = function() {
    return this.getToken(HisyeoParser.Guso, 0);
};

RawModifiersContext.prototype.Gunokol = function() {
    return this.getToken(HisyeoParser.Gunokol, 0);
};

RawModifiersContext.prototype.Gulobi = function() {
    return this.getToken(HisyeoParser.Gulobi, 0);
};

RawModifiersContext.prototype.Totsi = function() {
    return this.getToken(HisyeoParser.Totsi, 0);
};

RawModifiersContext.prototype.Tocit = function() {
    return this.getToken(HisyeoParser.Tocit, 0);
};

RawModifiersContext.prototype.Toncoi = function() {
    return this.getToken(HisyeoParser.Toncoi, 0);
};

RawModifiersContext.prototype.Tonko = function() {
    return this.getToken(HisyeoParser.Tonko, 0);
};

RawModifiersContext.prototype.Tolki = function() {
    return this.getToken(HisyeoParser.Tolki, 0);
};

RawModifiersContext.prototype.Tigoyo = function() {
    return this.getToken(HisyeoParser.Tigoyo, 0);
};

RawModifiersContext.prototype.Tifulci = function() {
    return this.getToken(HisyeoParser.Tifulci, 0);
};

RawModifiersContext.prototype.Tiku = function() {
    return this.getToken(HisyeoParser.Tiku, 0);
};

RawModifiersContext.prototype.Tikel = function() {
    return this.getToken(HisyeoParser.Tikel, 0);
};

RawModifiersContext.prototype.Tulkolyun = function() {
    return this.getToken(HisyeoParser.Tulkolyun, 0);
};

RawModifiersContext.prototype.Tut = function() {
    return this.getToken(HisyeoParser.Tut, 0);
};

RawModifiersContext.prototype.Cok = function() {
    return this.getToken(HisyeoParser.Cok, 0);
};

RawModifiersContext.prototype.Cosni = function() {
    return this.getToken(HisyeoParser.Cosni, 0);
};

RawModifiersContext.prototype.Conzodo = function() {
    return this.getToken(HisyeoParser.Conzodo, 0);
};

RawModifiersContext.prototype.Colot = function() {
    return this.getToken(HisyeoParser.Colot, 0);
};

RawModifiersContext.prototype.Counton = function() {
    return this.getToken(HisyeoParser.Counton, 0);
};

RawModifiersContext.prototype.Cokyen = function() {
    return this.getToken(HisyeoParser.Cokyen, 0);
};

RawModifiersContext.prototype.Cot = function() {
    return this.getToken(HisyeoParser.Cot, 0);
};

RawModifiersContext.prototype.Comel = function() {
    return this.getToken(HisyeoParser.Comel, 0);
};

RawModifiersContext.prototype.Conkok = function() {
    return this.getToken(HisyeoParser.Conkok, 0);
};

RawModifiersContext.prototype.Centik = function() {
    return this.getToken(HisyeoParser.Centik, 0);
};

RawModifiersContext.prototype.Cenci = function() {
    return this.getToken(HisyeoParser.Cenci, 0);
};

RawModifiersContext.prototype.Cenbo = function() {
    return this.getToken(HisyeoParser.Cenbo, 0);
};

RawModifiersContext.prototype.Cifulo = function() {
    return this.getToken(HisyeoParser.Cifulo, 0);
};

RawModifiersContext.prototype.Cies = function() {
    return this.getToken(HisyeoParser.Cies, 0);
};

RawModifiersContext.prototype.Cienxin = function() {
    return this.getToken(HisyeoParser.Cienxin, 0);
};

RawModifiersContext.prototype.Cinobu = function() {
    return this.getToken(HisyeoParser.Cinobu, 0);
};

RawModifiersContext.prototype.Cinzon = function() {
    return this.getToken(HisyeoParser.Cinzon, 0);
};

RawModifiersContext.prototype.Cunyu = function() {
    return this.getToken(HisyeoParser.Cunyu, 0);
};

RawModifiersContext.prototype.Cuti = function() {
    return this.getToken(HisyeoParser.Cuti, 0);
};

RawModifiersContext.prototype.Cubu = function() {
    return this.getToken(HisyeoParser.Cubu, 0);
};

RawModifiersContext.prototype.Cuxien = function() {
    return this.getToken(HisyeoParser.Cuxien, 0);
};

RawModifiersContext.prototype.Cunfu = function() {
    return this.getToken(HisyeoParser.Cunfu, 0);
};

RawModifiersContext.prototype.Sohou = function() {
    return this.getToken(HisyeoParser.Sohou, 0);
};

RawModifiersContext.prototype.Sokol = function() {
    return this.getToken(HisyeoParser.Sokol, 0);
};

RawModifiersContext.prototype.Sodolun = function() {
    return this.getToken(HisyeoParser.Sodolun, 0);
};

RawModifiersContext.prototype.Sodilu = function() {
    return this.getToken(HisyeoParser.Sodilu, 0);
};

RawModifiersContext.prototype.Sobuni = function() {
    return this.getToken(HisyeoParser.Sobuni, 0);
};

RawModifiersContext.prototype.Sofin = function() {
    return this.getToken(HisyeoParser.Sofin, 0);
};

RawModifiersContext.prototype.Sonkon = function() {
    return this.getToken(HisyeoParser.Sonkon, 0);
};

RawModifiersContext.prototype.Sonti = function() {
    return this.getToken(HisyeoParser.Sonti, 0);
};

RawModifiersContext.prototype.Sonsus = function() {
    return this.getToken(HisyeoParser.Sonsus, 0);
};

RawModifiersContext.prototype.Soltustik = function() {
    return this.getToken(HisyeoParser.Soltustik, 0);
};

RawModifiersContext.prototype.Sondonos = function() {
    return this.getToken(HisyeoParser.Sondonos, 0);
};

RawModifiersContext.prototype.Selbo = function() {
    return this.getToken(HisyeoParser.Selbo, 0);
};

RawModifiersContext.prototype.Siokbi = function() {
    return this.getToken(HisyeoParser.Siokbi, 0);
};

RawModifiersContext.prototype.Senzo = function() {
    return this.getToken(HisyeoParser.Senzo, 0);
};

RawModifiersContext.prototype.Sinexis = function() {
    return this.getToken(HisyeoParser.Sinexis, 0);
};

RawModifiersContext.prototype.Sumon = function() {
    return this.getToken(HisyeoParser.Sumon, 0);
};

RawModifiersContext.prototype.Sunbulno = function() {
    return this.getToken(HisyeoParser.Sunbulno, 0);
};

RawModifiersContext.prototype.Sunyotni = function() {
    return this.getToken(HisyeoParser.Sunyotni, 0);
};

RawModifiersContext.prototype.Suit = function() {
    return this.getToken(HisyeoParser.Suit, 0);
};

RawModifiersContext.prototype.Xoinbo = function() {
    return this.getToken(HisyeoParser.Xoinbo, 0);
};

RawModifiersContext.prototype.Subol = function() {
    return this.getToken(HisyeoParser.Subol, 0);
};

RawModifiersContext.prototype.Xobek = function() {
    return this.getToken(HisyeoParser.Xobek, 0);
};

RawModifiersContext.prototype.Xonluk = function() {
    return this.getToken(HisyeoParser.Xonluk, 0);
};

RawModifiersContext.prototype.Xowose = function() {
    return this.getToken(HisyeoParser.Xowose, 0);
};

RawModifiersContext.prototype.Xolxili = function() {
    return this.getToken(HisyeoParser.Xolxili, 0);
};

RawModifiersContext.prototype.Xoboi = function() {
    return this.getToken(HisyeoParser.Xoboi, 0);
};

RawModifiersContext.prototype.Xon = function() {
    return this.getToken(HisyeoParser.Xon, 0);
};

RawModifiersContext.prototype.Xecinoc = function() {
    return this.getToken(HisyeoParser.Xecinoc, 0);
};

RawModifiersContext.prototype.Xentil = function() {
    return this.getToken(HisyeoParser.Xentil, 0);
};

RawModifiersContext.prototype.Xisu = function() {
    return this.getToken(HisyeoParser.Xisu, 0);
};

RawModifiersContext.prototype.Xiko = function() {
    return this.getToken(HisyeoParser.Xiko, 0);
};

RawModifiersContext.prototype.Xidetli = function() {
    return this.getToken(HisyeoParser.Xidetli, 0);
};

RawModifiersContext.prototype.Xulmindo = function() {
    return this.getToken(HisyeoParser.Xulmindo, 0);
};

RawModifiersContext.prototype.Xiyocu = function() {
    return this.getToken(HisyeoParser.Xiyocu, 0);
};

RawModifiersContext.prototype.Dohil = function() {
    return this.getToken(HisyeoParser.Dohil, 0);
};

RawModifiersContext.prototype.Dode = function() {
    return this.getToken(HisyeoParser.Dode, 0);
};

RawModifiersContext.prototype.Dondun = function() {
    return this.getToken(HisyeoParser.Dondun, 0);
};

RawModifiersContext.prototype.Dokcon = function() {
    return this.getToken(HisyeoParser.Dokcon, 0);
};

RawModifiersContext.prototype.Didozu = function() {
    return this.getToken(HisyeoParser.Didozu, 0);
};

RawModifiersContext.prototype.Dile = function() {
    return this.getToken(HisyeoParser.Dile, 0);
};

RawModifiersContext.prototype.Dukwelit = function() {
    return this.getToken(HisyeoParser.Dukwelit, 0);
};

RawModifiersContext.prototype.Dusul = function() {
    return this.getToken(HisyeoParser.Dusul, 0);
};

RawModifiersContext.prototype.Dundon = function() {
    return this.getToken(HisyeoParser.Dundon, 0);
};

RawModifiersContext.prototype.Zomuni = function() {
    return this.getToken(HisyeoParser.Zomuni, 0);
};

RawModifiersContext.prototype.Zonubi = function() {
    return this.getToken(HisyeoParser.Zonubi, 0);
};

RawModifiersContext.prototype.Zoi = function() {
    return this.getToken(HisyeoParser.Zoi, 0);
};

RawModifiersContext.prototype.Zelen = function() {
    return this.getToken(HisyeoParser.Zelen, 0);
};

RawModifiersContext.prototype.Zensi = function() {
    return this.getToken(HisyeoParser.Zensi, 0);
};

RawModifiersContext.prototype.Zigil = function() {
    return this.getToken(HisyeoParser.Zigil, 0);
};

RawModifiersContext.prototype.Ziwit = function() {
    return this.getToken(HisyeoParser.Ziwit, 0);
};

RawModifiersContext.prototype.Zingu = function() {
    return this.getToken(HisyeoParser.Zingu, 0);
};

RawModifiersContext.prototype.Zilyois = function() {
    return this.getToken(HisyeoParser.Zilyois, 0);
};

RawModifiersContext.prototype.Botyoto = function() {
    return this.getToken(HisyeoParser.Botyoto, 0);
};

RawModifiersContext.prototype.Botuk = function() {
    return this.getToken(HisyeoParser.Botuk, 0);
};

RawModifiersContext.prototype.Bodi = function() {
    return this.getToken(HisyeoParser.Bodi, 0);
};

RawModifiersContext.prototype.Bono = function() {
    return this.getToken(HisyeoParser.Bono, 0);
};

RawModifiersContext.prototype.Bomoge = function() {
    return this.getToken(HisyeoParser.Bomoge, 0);
};

RawModifiersContext.prototype.Bongosi = function() {
    return this.getToken(HisyeoParser.Bongosi, 0);
};

RawModifiersContext.prototype.Bonoxo = function() {
    return this.getToken(HisyeoParser.Bonoxo, 0);
};

RawModifiersContext.prototype.Bolute = function() {
    return this.getToken(HisyeoParser.Bolute, 0);
};

RawModifiersContext.prototype.Bolimot = function() {
    return this.getToken(HisyeoParser.Bolimot, 0);
};

RawModifiersContext.prototype.Boyok = function() {
    return this.getToken(HisyeoParser.Boyok, 0);
};

RawModifiersContext.prototype.Belisis = function() {
    return this.getToken(HisyeoParser.Belisis, 0);
};

RawModifiersContext.prototype.Besu = function() {
    return this.getToken(HisyeoParser.Besu, 0);
};

RawModifiersContext.prototype.Bilit = function() {
    return this.getToken(HisyeoParser.Bilit, 0);
};

RawModifiersContext.prototype.Bikonte = function() {
    return this.getToken(HisyeoParser.Bikonte, 0);
};

RawModifiersContext.prototype.Bicuon = function() {
    return this.getToken(HisyeoParser.Bicuon, 0);
};

RawModifiersContext.prototype.Bibok = function() {
    return this.getToken(HisyeoParser.Bibok, 0);
};

RawModifiersContext.prototype.Bisu = function() {
    return this.getToken(HisyeoParser.Bisu, 0);
};

RawModifiersContext.prototype.Binhun = function() {
    return this.getToken(HisyeoParser.Binhun, 0);
};

RawModifiersContext.prototype.Bilus = function() {
    return this.getToken(HisyeoParser.Bilus, 0);
};

RawModifiersContext.prototype.But = function() {
    return this.getToken(HisyeoParser.But, 0);
};

RawModifiersContext.prototype.Buku = function() {
    return this.getToken(HisyeoParser.Buku, 0);
};

RawModifiersContext.prototype.Bunxin = function() {
    return this.getToken(HisyeoParser.Bunxin, 0);
};

RawModifiersContext.prototype.Bundu = function() {
    return this.getToken(HisyeoParser.Bundu, 0);
};

RawModifiersContext.prototype.Bugot = function() {
    return this.getToken(HisyeoParser.Bugot, 0);
};

RawModifiersContext.prototype.Busin = function() {
    return this.getToken(HisyeoParser.Busin, 0);
};

RawModifiersContext.prototype.Buihi = function() {
    return this.getToken(HisyeoParser.Buihi, 0);
};

RawModifiersContext.prototype.Budiko = function() {
    return this.getToken(HisyeoParser.Budiko, 0);
};

RawModifiersContext.prototype.Bulo = function() {
    return this.getToken(HisyeoParser.Bulo, 0);
};

RawModifiersContext.prototype.Buslu = function() {
    return this.getToken(HisyeoParser.Buslu, 0);
};

RawModifiersContext.prototype.Fonfuk = function() {
    return this.getToken(HisyeoParser.Fonfuk, 0);
};

RawModifiersContext.prototype.Fonmot = function() {
    return this.getToken(HisyeoParser.Fonmot, 0);
};

RawModifiersContext.prototype.Fogicin = function() {
    return this.getToken(HisyeoParser.Fogicin, 0);
};

RawModifiersContext.prototype.Felkono = function() {
    return this.getToken(HisyeoParser.Felkono, 0);
};

RawModifiersContext.prototype.Folni = function() {
    return this.getToken(HisyeoParser.Folni, 0);
};

RawModifiersContext.prototype.Felcin = function() {
    return this.getToken(HisyeoParser.Felcin, 0);
};

RawModifiersContext.prototype.Fildonbun = function() {
    return this.getToken(HisyeoParser.Fildonbun, 0);
};

RawModifiersContext.prototype.Fiectu = function() {
    return this.getToken(HisyeoParser.Fiectu, 0);
};

RawModifiersContext.prototype.Fiki = function() {
    return this.getToken(HisyeoParser.Fiki, 0);
};

RawModifiersContext.prototype.Ficwo = function() {
    return this.getToken(HisyeoParser.Ficwo, 0);
};

RawModifiersContext.prototype.Fimosyos = function() {
    return this.getToken(HisyeoParser.Fimosyos, 0);
};

RawModifiersContext.prototype.Fitikos = function() {
    return this.getToken(HisyeoParser.Fitikos, 0);
};

RawModifiersContext.prototype.Funsut = function() {
    return this.getToken(HisyeoParser.Funsut, 0);
};

RawModifiersContext.prototype.Funlit = function() {
    return this.getToken(HisyeoParser.Funlit, 0);
};

RawModifiersContext.prototype.Funbetsi = function() {
    return this.getToken(HisyeoParser.Funbetsi, 0);
};

RawModifiersContext.prototype.Moskul = function() {
    return this.getToken(HisyeoParser.Moskul, 0);
};

RawModifiersContext.prototype.Moziko = function() {
    return this.getToken(HisyeoParser.Moziko, 0);
};

RawModifiersContext.prototype.Moxo = function() {
    return this.getToken(HisyeoParser.Moxo, 0);
};

RawModifiersContext.prototype.Momoki = function() {
    return this.getToken(HisyeoParser.Momoki, 0);
};

RawModifiersContext.prototype.Montuksol = function() {
    return this.getToken(HisyeoParser.Montuksol, 0);
};

RawModifiersContext.prototype.Mokwon = function() {
    return this.getToken(HisyeoParser.Mokwon, 0);
};

RawModifiersContext.prototype.Mocibo = function() {
    return this.getToken(HisyeoParser.Mocibo, 0);
};

RawModifiersContext.prototype.Mefus = function() {
    return this.getToken(HisyeoParser.Mefus, 0);
};

RawModifiersContext.prototype.Mofi = function() {
    return this.getToken(HisyeoParser.Mofi, 0);
};

RawModifiersContext.prototype.Metlios = function() {
    return this.getToken(HisyeoParser.Metlios, 0);
};

RawModifiersContext.prototype.Monbili = function() {
    return this.getToken(HisyeoParser.Monbili, 0);
};

RawModifiersContext.prototype.Meduson = function() {
    return this.getToken(HisyeoParser.Meduson, 0);
};

RawModifiersContext.prototype.Miou = function() {
    return this.getToken(HisyeoParser.Miou, 0);
};

RawModifiersContext.prototype.Mihuon = function() {
    return this.getToken(HisyeoParser.Mihuon, 0);
};

RawModifiersContext.prototype.Miteten = function() {
    return this.getToken(HisyeoParser.Miteten, 0);
};

RawModifiersContext.prototype.Mistu = function() {
    return this.getToken(HisyeoParser.Mistu, 0);
};

RawModifiersContext.prototype.Mile = function() {
    return this.getToken(HisyeoParser.Mile, 0);
};

RawModifiersContext.prototype.Muilo = function() {
    return this.getToken(HisyeoParser.Muilo, 0);
};

RawModifiersContext.prototype.Mixofo = function() {
    return this.getToken(HisyeoParser.Mixofo, 0);
};

RawModifiersContext.prototype.Muun = function() {
    return this.getToken(HisyeoParser.Muun, 0);
};

RawModifiersContext.prototype.Mukno = function() {
    return this.getToken(HisyeoParser.Mukno, 0);
};

RawModifiersContext.prototype.Mustokin = function() {
    return this.getToken(HisyeoParser.Mustokin, 0);
};

RawModifiersContext.prototype.Muncu = function() {
    return this.getToken(HisyeoParser.Muncu, 0);
};

RawModifiersContext.prototype.Mulu = function() {
    return this.getToken(HisyeoParser.Mulu, 0);
};

RawModifiersContext.prototype.Nokdo = function() {
    return this.getToken(HisyeoParser.Nokdo, 0);
};

RawModifiersContext.prototype.Mufeu = function() {
    return this.getToken(HisyeoParser.Mufeu, 0);
};

RawModifiersContext.prototype.No = function() {
    return this.getToken(HisyeoParser.No, 0);
};

RawModifiersContext.prototype.Nexe = function() {
    return this.getToken(HisyeoParser.Nexe, 0);
};

RawModifiersContext.prototype.Nebu = function() {
    return this.getToken(HisyeoParser.Nebu, 0);
};

RawModifiersContext.prototype.Nendol = function() {
    return this.getToken(HisyeoParser.Nendol, 0);
};

RawModifiersContext.prototype.Neos = function() {
    return this.getToken(HisyeoParser.Neos, 0);
};

RawModifiersContext.prototype.Nexodi = function() {
    return this.getToken(HisyeoParser.Nexodi, 0);
};

RawModifiersContext.prototype.Nelo = function() {
    return this.getToken(HisyeoParser.Nelo, 0);
};

RawModifiersContext.prototype.Nikful = function() {
    return this.getToken(HisyeoParser.Nikful, 0);
};

RawModifiersContext.prototype.Niok = function() {
    return this.getToken(HisyeoParser.Niok, 0);
};

RawModifiersContext.prototype.Niecni = function() {
    return this.getToken(HisyeoParser.Niecni, 0);
};

RawModifiersContext.prototype.Nungo = function() {
    return this.getToken(HisyeoParser.Nungo, 0);
};

RawModifiersContext.prototype.Nulto = function() {
    return this.getToken(HisyeoParser.Nulto, 0);
};

RawModifiersContext.prototype.Nubuso = function() {
    return this.getToken(HisyeoParser.Nubuso, 0);
};

RawModifiersContext.prototype.Nulun = function() {
    return this.getToken(HisyeoParser.Nulun, 0);
};

RawModifiersContext.prototype.Wohi = function() {
    return this.getToken(HisyeoParser.Wohi, 0);
};

RawModifiersContext.prototype.Wodino = function() {
    return this.getToken(HisyeoParser.Wodino, 0);
};

RawModifiersContext.prototype.Wonkuk = function() {
    return this.getToken(HisyeoParser.Wonkuk, 0);
};

RawModifiersContext.prototype.Welto = function() {
    return this.getToken(HisyeoParser.Welto, 0);
};

RawModifiersContext.prototype.Winit = function() {
    return this.getToken(HisyeoParser.Winit, 0);
};

RawModifiersContext.prototype.Wixes = function() {
    return this.getToken(HisyeoParser.Wixes, 0);
};

RawModifiersContext.prototype.Wuktomu = function() {
    return this.getToken(HisyeoParser.Wuktomu, 0);
};

RawModifiersContext.prototype.Wili = function() {
    return this.getToken(HisyeoParser.Wili, 0);
};

RawModifiersContext.prototype.Lohot = function() {
    return this.getToken(HisyeoParser.Lohot, 0);
};

RawModifiersContext.prototype.Losol = function() {
    return this.getToken(HisyeoParser.Losol, 0);
};

RawModifiersContext.prototype.Londuluk = function() {
    return this.getToken(HisyeoParser.Londuluk, 0);
};

RawModifiersContext.prototype.Loc = function() {
    return this.getToken(HisyeoParser.Loc, 0);
};

RawModifiersContext.prototype.Legefu = function() {
    return this.getToken(HisyeoParser.Legefu, 0);
};

RawModifiersContext.prototype.Lefotol = function() {
    return this.getToken(HisyeoParser.Lefotol, 0);
};

RawModifiersContext.prototype.Lionxin = function() {
    return this.getToken(HisyeoParser.Lionxin, 0);
};

RawModifiersContext.prototype.Liule = function() {
    return this.getToken(HisyeoParser.Liule, 0);
};

RawModifiersContext.prototype.Litiwe = function() {
    return this.getToken(HisyeoParser.Litiwe, 0);
};

RawModifiersContext.prototype.Lis = function() {
    return this.getToken(HisyeoParser.Lis, 0);
};

RawModifiersContext.prototype.Lito = function() {
    return this.getToken(HisyeoParser.Lito, 0);
};

RawModifiersContext.prototype.Luko = function() {
    return this.getToken(HisyeoParser.Luko, 0);
};

RawModifiersContext.prototype.Lucik = function() {
    return this.getToken(HisyeoParser.Lucik, 0);
};

RawModifiersContext.prototype.Lunti = function() {
    return this.getToken(HisyeoParser.Lunti, 0);
};

RawModifiersContext.prototype.Youmok = function() {
    return this.getToken(HisyeoParser.Youmok, 0);
};

RawModifiersContext.prototype.Yobe = function() {
    return this.getToken(HisyeoParser.Yobe, 0);
};

RawModifiersContext.prototype.Yonlus = function() {
    return this.getToken(HisyeoParser.Yonlus, 0);
};

RawModifiersContext.prototype.Youli = function() {
    return this.getToken(HisyeoParser.Youli, 0);
};

RawModifiersContext.prototype.Yumon = function() {
    return this.getToken(HisyeoParser.Yumon, 0);
};

RawModifiersContext.prototype.Yinsuk = function() {
    return this.getToken(HisyeoParser.Yinsuk, 0);
};

RawModifiersContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterRawModifiers(this);
	}
};

RawModifiersContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitRawModifiers(this);
	}
};

RawModifiersContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitRawModifiers(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.RawModifiersContext = RawModifiersContext;

HisyeoParser.prototype.rawModifiers = function() {

    var localctx = new RawModifiersContext(this, this._ctx, this.state);
    this.enterRule(localctx, 56, HisyeoParser.RULE_rawModifiers);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 281;
        _la = this._input.LA(1);
        if(!(((((_la - 10)) & ~0x1f) == 0 && ((1 << (_la - 10)) & ((1 << (HisyeoParser.Oksios - 10)) | (1 << (HisyeoParser.Ogoge - 10)) | (1 << (HisyeoParser.Otos - 10)) | (1 << (HisyeoParser.Osyen - 10)) | (1 << (HisyeoParser.Obunyun - 10)) | (1 << (HisyeoParser.Ofine - 10)) | (1 << (HisyeoParser.Omulto - 10)) | (1 << (HisyeoParser.Osole - 10)) | (1 << (HisyeoParser.Oltu - 10)))) !== 0) || ((((_la - 46)) & ~0x1f) == 0 && ((1 << (_la - 46)) & ((1 << (HisyeoParser.Odon - 46)) | (1 << (HisyeoParser.Obok - 46)) | (1 << (HisyeoParser.Elentet - 46)) | (1 << (HisyeoParser.Eme - 46)) | (1 << (HisyeoParser.Efun - 46)) | (1 << (HisyeoParser.Eleo - 46)) | (1 << (HisyeoParser.Isbulyol - 46)) | (1 << (HisyeoParser.Iwote - 46)) | (1 << (HisyeoParser.Infultin - 46)))) !== 0) || ((((_la - 81)) & ~0x1f) == 0 && ((1 << (_la - 81)) & ((1 << (HisyeoParser.Ibudu - 81)) | (1 << (HisyeoParser.Uklo - 81)) | (1 << (HisyeoParser.Usundul - 81)) | (1 << (HisyeoParser.Ubolni - 81)) | (1 << (HisyeoParser.Ilxizuk - 81)) | (1 << (HisyeoParser.Ubenus - 81)) | (1 << (HisyeoParser.Ufulit - 81)) | (1 << (HisyeoParser.Unbol - 81)) | (1 << (HisyeoParser.Usowo - 81)) | (1 << (HisyeoParser.Utok - 81)) | (1 << (HisyeoParser.Umomi - 81)) | (1 << (HisyeoParser.Unidu - 81)))) !== 0) || ((((_la - 114)) & ~0x1f) == 0 && ((1 << (_la - 114)) & ((1 << (HisyeoParser.Uncoi - 114)) | (1 << (HisyeoParser.Ulkefi - 114)) | (1 << (HisyeoParser.Ulgukin - 114)) | (1 << (HisyeoParser.Hokiki - 114)) | (1 << (HisyeoParser.Hokuxi - 114)) | (1 << (HisyeoParser.Homus - 114)) | (1 << (HisyeoParser.Hoos - 114)) | (1 << (HisyeoParser.Hosin - 114)) | (1 << (HisyeoParser.Hondot - 114)) | (1 << (HisyeoParser.Henonde - 114)) | (1 << (HisyeoParser.Helxun - 114)))) !== 0) || ((((_la - 148)) & ~0x1f) == 0 && ((1 << (_la - 148)) & ((1 << (HisyeoParser.Hitnodet - 148)) | (1 << (HisyeoParser.Hizon - 148)) | (1 << (HisyeoParser.Huluko - 148)) | (1 << (HisyeoParser.Huunhu - 148)) | (1 << (HisyeoParser.Hudul - 148)) | (1 << (HisyeoParser.Hunsik - 148)) | (1 << (HisyeoParser.Hiyoli - 148)) | (1 << (HisyeoParser.Hiklihos - 148)) | (1 << (HisyeoParser.Kocko - 148)) | (1 << (HisyeoParser.Kotilmok - 148)) | (1 << (HisyeoParser.Kobut - 148)) | (1 << (HisyeoParser.Kotonhon - 148)) | (1 << (HisyeoParser.Konxo - 148)) | (1 << (HisyeoParser.Konbokbo - 148)) | (1 << (HisyeoParser.Konwo - 148)))) !== 0) || ((((_la - 186)) & ~0x1f) == 0 && ((1 << (_la - 186)) & ((1 << (HisyeoParser.Koxente - 186)) | (1 << (HisyeoParser.Kotikol - 186)) | (1 << (HisyeoParser.Konen - 186)) | (1 << (HisyeoParser.Kodus - 186)) | (1 << (HisyeoParser.Kondonse - 186)) | (1 << (HisyeoParser.Konyec - 186)) | (1 << (HisyeoParser.Konbo - 186)) | (1 << (HisyeoParser.Keskin - 186)) | (1 << (HisyeoParser.Kexik - 186)) | (1 << (HisyeoParser.Kikolo - 186)) | (1 << (HisyeoParser.Kioso - 186)) | (1 << (HisyeoParser.Kiluku - 186)) | (1 << (HisyeoParser.Kinoxi - 186)) | (1 << (HisyeoParser.Kinlik - 186)) | (1 << (HisyeoParser.Kildo - 186)) | (1 << (HisyeoParser.Kiyo - 186)))) !== 0) || ((((_la - 219)) & ~0x1f) == 0 && ((1 << (_la - 219)) & ((1 << (HisyeoParser.Kutin - 219)) | (1 << (HisyeoParser.Kuonlon - 219)) | (1 << (HisyeoParser.Kuzou - 219)) | (1 << (HisyeoParser.Gosil - 219)) | (1 << (HisyeoParser.Kuyo - 219)) | (1 << (HisyeoParser.Gonzil - 219)) | (1 << (HisyeoParser.Golfon - 219)) | (1 << (HisyeoParser.Golbinus - 219)))) !== 0) || ((((_la - 251)) & ~0x1f) == 0 && ((1 << (_la - 251)) & ((1 << (HisyeoParser.Go - 251)) | (1 << (HisyeoParser.Gonyumon - 251)) | (1 << (HisyeoParser.Gowo - 251)) | (1 << (HisyeoParser.Gemolen - 251)) | (1 << (HisyeoParser.Goluo - 251)) | (1 << (HisyeoParser.Gelmis - 251)) | (1 << (HisyeoParser.Gion - 251)) | (1 << (HisyeoParser.Gik - 251)) | (1 << (HisyeoParser.Gufis - 251)) | (1 << (HisyeoParser.Guso - 251)) | (1 << (HisyeoParser.Gunokol - 251)) | (1 << (HisyeoParser.Gulobi - 251)) | (1 << (HisyeoParser.Totsi - 251)))) !== 0) || ((((_la - 291)) & ~0x1f) == 0 && ((1 << (_la - 291)) & ((1 << (HisyeoParser.Tocit - 291)) | (1 << (HisyeoParser.Toncoi - 291)) | (1 << (HisyeoParser.Tolki - 291)) | (1 << (HisyeoParser.Tigoyo - 291)) | (1 << (HisyeoParser.Tifulci - 291)) | (1 << (HisyeoParser.Tonko - 291)) | (1 << (HisyeoParser.Tiku - 291)) | (1 << (HisyeoParser.Tikel - 291)) | (1 << (HisyeoParser.Tulkolyun - 291)) | (1 << (HisyeoParser.Tut - 291)) | (1 << (HisyeoParser.Cok - 291)) | (1 << (HisyeoParser.Cokyen - 291)))) !== 0) || ((((_la - 324)) & ~0x1f) == 0 && ((1 << (_la - 324)) & ((1 << (HisyeoParser.Cosni - 324)) | (1 << (HisyeoParser.Colot - 324)) | (1 << (HisyeoParser.Conzodo - 324)) | (1 << (HisyeoParser.Cot - 324)) | (1 << (HisyeoParser.Counton - 324)) | (1 << (HisyeoParser.Comel - 324)) | (1 << (HisyeoParser.Conkok - 324)) | (1 << (HisyeoParser.Centik - 324)) | (1 << (HisyeoParser.Cenci - 324)) | (1 << (HisyeoParser.Cenbo - 324)) | (1 << (HisyeoParser.Cifulo - 324)) | (1 << (HisyeoParser.Cinobu - 324)) | (1 << (HisyeoParser.Cies - 324)) | (1 << (HisyeoParser.Cienxin - 324)))) !== 0) || ((((_la - 356)) & ~0x1f) == 0 && ((1 << (_la - 356)) & ((1 << (HisyeoParser.Cinzon - 356)) | (1 << (HisyeoParser.Cunyu - 356)) | (1 << (HisyeoParser.Cuti - 356)) | (1 << (HisyeoParser.Cubu - 356)) | (1 << (HisyeoParser.Cuxien - 356)) | (1 << (HisyeoParser.Cunfu - 356)) | (1 << (HisyeoParser.Sohou - 356)) | (1 << (HisyeoParser.Sokol - 356)) | (1 << (HisyeoParser.Sodolun - 356)) | (1 << (HisyeoParser.Sodilu - 356)) | (1 << (HisyeoParser.Sobuni - 356)))) !== 0) || ((((_la - 389)) & ~0x1f) == 0 && ((1 << (_la - 389)) & ((1 << (HisyeoParser.Sonkon - 389)) | (1 << (HisyeoParser.Sofin - 389)) | (1 << (HisyeoParser.Sonti - 389)) | (1 << (HisyeoParser.Sonsus - 389)) | (1 << (HisyeoParser.Sondonos - 389)) | (1 << (HisyeoParser.Soltustik - 389)) | (1 << (HisyeoParser.Selbo - 389)) | (1 << (HisyeoParser.Senzo - 389)) | (1 << (HisyeoParser.Siokbi - 389)) | (1 << (HisyeoParser.Sinexis - 389)))) !== 0) || ((((_la - 426)) & ~0x1f) == 0 && ((1 << (_la - 426)) & ((1 << (HisyeoParser.Sumon - 426)) | (1 << (HisyeoParser.Sunbulno - 426)) | (1 << (HisyeoParser.Sunyotni - 426)) | (1 << (HisyeoParser.Suit - 426)) | (1 << (HisyeoParser.Xoinbo - 426)) | (1 << (HisyeoParser.Subol - 426)) | (1 << (HisyeoParser.Xobek - 426)) | (1 << (HisyeoParser.Xonluk - 426)) | (1 << (HisyeoParser.Xoboi - 426)) | (1 << (HisyeoParser.Xowose - 426)) | (1 << (HisyeoParser.Xecinoc - 426)) | (1 << (HisyeoParser.Xolxili - 426)) | (1 << (HisyeoParser.Xon - 426)))) !== 0) || ((((_la - 460)) & ~0x1f) == 0 && ((1 << (_la - 460)) & ((1 << (HisyeoParser.Xentil - 460)) | (1 << (HisyeoParser.Xiko - 460)) | (1 << (HisyeoParser.Xidetli - 460)) | (1 << (HisyeoParser.Xisu - 460)) | (1 << (HisyeoParser.Xulmindo - 460)) | (1 << (HisyeoParser.Xiyocu - 460)) | (1 << (HisyeoParser.Dohil - 460)) | (1 << (HisyeoParser.Dondun - 460)) | (1 << (HisyeoParser.Dokcon - 460)) | (1 << (HisyeoParser.Dode - 460)))) !== 0) || ((((_la - 503)) & ~0x1f) == 0 && ((1 << (_la - 503)) & ((1 << (HisyeoParser.Didozu - 503)) | (1 << (HisyeoParser.Dile - 503)) | (1 << (HisyeoParser.Dukwelit - 503)) | (1 << (HisyeoParser.Dusul - 503)) | (1 << (HisyeoParser.Dundon - 503)) | (1 << (HisyeoParser.Zonubi - 503)) | (1 << (HisyeoParser.Zomuni - 503)) | (1 << (HisyeoParser.Zoi - 503)))) !== 0) || ((((_la - 535)) & ~0x1f) == 0 && ((1 << (_la - 535)) & ((1 << (HisyeoParser.Zelen - 535)) | (1 << (HisyeoParser.Zensi - 535)) | (1 << (HisyeoParser.Zigil - 535)) | (1 << (HisyeoParser.Zingu - 535)) | (1 << (HisyeoParser.Ziwit - 535)) | (1 << (HisyeoParser.Zilyois - 535)) | (1 << (HisyeoParser.Botuk - 535)) | (1 << (HisyeoParser.Bodi - 535)))) !== 0) || ((((_la - 567)) & ~0x1f) == 0 && ((1 << (_la - 567)) & ((1 << (HisyeoParser.Bono - 567)) | (1 << (HisyeoParser.Botyoto - 567)) | (1 << (HisyeoParser.Bonoxo - 567)) | (1 << (HisyeoParser.Bolimot - 567)) | (1 << (HisyeoParser.Bongosi - 567)) | (1 << (HisyeoParser.Boyok - 567)) | (1 << (HisyeoParser.Bomoge - 567)) | (1 << (HisyeoParser.Bolute - 567)) | (1 << (HisyeoParser.Belisis - 567)) | (1 << (HisyeoParser.Besu - 567)) | (1 << (HisyeoParser.Bilit - 567)) | (1 << (HisyeoParser.Bikonte - 567)))) !== 0) || ((((_la - 600)) & ~0x1f) == 0 && ((1 << (_la - 600)) & ((1 << (HisyeoParser.Bicuon - 600)) | (1 << (HisyeoParser.Bisu - 600)) | (1 << (HisyeoParser.Bibok - 600)) | (1 << (HisyeoParser.Binhun - 600)) | (1 << (HisyeoParser.Buku - 600)) | (1 << (HisyeoParser.Bunxin - 600)) | (1 << (HisyeoParser.Bundu - 600)) | (1 << (HisyeoParser.Bugot - 600)) | (1 << (HisyeoParser.Buihi - 600)) | (1 << (HisyeoParser.Busin - 600)) | (1 << (HisyeoParser.Buslu - 600)) | (1 << (HisyeoParser.Budiko - 600)) | (1 << (HisyeoParser.Bulo - 600)) | (1 << (HisyeoParser.Bilus - 600)))) !== 0) || ((((_la - 632)) & ~0x1f) == 0 && ((1 << (_la - 632)) & ((1 << (HisyeoParser.But - 632)) | (1 << (HisyeoParser.Fonmot - 632)) | (1 << (HisyeoParser.Fogicin - 632)) | (1 << (HisyeoParser.Folni - 632)) | (1 << (HisyeoParser.Fonfuk - 632)) | (1 << (HisyeoParser.Felkono - 632)) | (1 << (HisyeoParser.Felcin - 632)) | (1 << (HisyeoParser.Fildonbun - 632)) | (1 << (HisyeoParser.Fiectu - 632)) | (1 << (HisyeoParser.Fitikos - 632)) | (1 << (HisyeoParser.Fimosyos - 632)) | (1 << (HisyeoParser.Ficwo - 632)) | (1 << (HisyeoParser.Funsut - 632)))) !== 0) || ((((_la - 664)) & ~0x1f) == 0 && ((1 << (_la - 664)) & ((1 << (HisyeoParser.Funlit - 664)) | (1 << (HisyeoParser.Funbetsi - 664)) | (1 << (HisyeoParser.Fiki - 664)) | (1 << (HisyeoParser.Moskul - 664)) | (1 << (HisyeoParser.Moziko - 664)) | (1 << (HisyeoParser.Momoki - 664)) | (1 << (HisyeoParser.Moxo - 664)) | (1 << (HisyeoParser.Montuksol - 664)) | (1 << (HisyeoParser.Mokwon - 664)) | (1 << (HisyeoParser.Mocibo - 664)) | (1 << (HisyeoParser.Mofi - 664)))) !== 0) || ((((_la - 697)) & ~0x1f) == 0 && ((1 << (_la - 697)) & ((1 << (HisyeoParser.Mefus - 697)) | (1 << (HisyeoParser.Metlios - 697)) | (1 << (HisyeoParser.Meduson - 697)) | (1 << (HisyeoParser.Monbili - 697)) | (1 << (HisyeoParser.Mixofo - 697)) | (1 << (HisyeoParser.Miou - 697)) | (1 << (HisyeoParser.Miteten - 697)) | (1 << (HisyeoParser.Mile - 697)) | (1 << (HisyeoParser.Mihuon - 697)) | (1 << (HisyeoParser.Muilo - 697)) | (1 << (HisyeoParser.Mistu - 697)) | (1 << (HisyeoParser.Muun - 697)) | (1 << (HisyeoParser.Mukno - 697)) | (1 << (HisyeoParser.Mustokin - 697)))) !== 0) || ((((_la - 730)) & ~0x1f) == 0 && ((1 << (_la - 730)) & ((1 << (HisyeoParser.Mufeu - 730)) | (1 << (HisyeoParser.Mulu - 730)) | (1 << (HisyeoParser.Nokdo - 730)) | (1 << (HisyeoParser.Muncu - 730)) | (1 << (HisyeoParser.No - 730)) | (1 << (HisyeoParser.Nexe - 730)) | (1 << (HisyeoParser.Nebu - 730)) | (1 << (HisyeoParser.Nendol - 730)) | (1 << (HisyeoParser.Nexodi - 730)) | (1 << (HisyeoParser.Neos - 730)) | (1 << (HisyeoParser.Nelo - 730)) | (1 << (HisyeoParser.Nikful - 730)))) !== 0) || ((((_la - 767)) & ~0x1f) == 0 && ((1 << (_la - 767)) & ((1 << (HisyeoParser.Niok - 767)) | (1 << (HisyeoParser.Niecni - 767)) | (1 << (HisyeoParser.Nubuso - 767)) | (1 << (HisyeoParser.Nungo - 767)) | (1 << (HisyeoParser.Nulto - 767)) | (1 << (HisyeoParser.Wohi - 767)) | (1 << (HisyeoParser.Nulun - 767)) | (1 << (HisyeoParser.Wodino - 767)) | (1 << (HisyeoParser.Wonkuk - 767)) | (1 << (HisyeoParser.Welto - 767)))) !== 0) || ((((_la - 800)) & ~0x1f) == 0 && ((1 << (_la - 800)) & ((1 << (HisyeoParser.Winit - 800)) | (1 << (HisyeoParser.Wixes - 800)) | (1 << (HisyeoParser.Wili - 800)) | (1 << (HisyeoParser.Wuktomu - 800)) | (1 << (HisyeoParser.Losol - 800)) | (1 << (HisyeoParser.Lohot - 800)) | (1 << (HisyeoParser.Londuluk - 800)) | (1 << (HisyeoParser.Loc - 800)))) !== 0) || ((((_la - 832)) & ~0x1f) == 0 && ((1 << (_la - 832)) & ((1 << (HisyeoParser.Legefu - 832)) | (1 << (HisyeoParser.Lefotol - 832)) | (1 << (HisyeoParser.Lionxin - 832)) | (1 << (HisyeoParser.Liule - 832)) | (1 << (HisyeoParser.Lis - 832)) | (1 << (HisyeoParser.Lito - 832)) | (1 << (HisyeoParser.Litiwe - 832)) | (1 << (HisyeoParser.Luko - 832)) | (1 << (HisyeoParser.Lucik - 832)) | (1 << (HisyeoParser.Youmok - 832)) | (1 << (HisyeoParser.Lunti - 832)) | (1 << (HisyeoParser.Yobe - 832)))) !== 0) || ((((_la - 865)) & ~0x1f) == 0 && ((1 << (_la - 865)) & ((1 << (HisyeoParser.Youli - 865)) | (1 << (HisyeoParser.Yonlus - 865)) | (1 << (HisyeoParser.Yinsuk - 865)) | (1 << (HisyeoParser.Yumon - 865)))) !== 0))) {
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
    this.ruleIndex = HisyeoParser.RULE_connector;
    return this;
}

ConnectorContext.prototype = Object.create(antlr4.ParserRuleContext.prototype);
ConnectorContext.prototype.constructor = ConnectorContext;

ConnectorContext.prototype.En = function() {
    return this.getToken(HisyeoParser.En, 0);
};

ConnectorContext.prototype.Un = function() {
    return this.getToken(HisyeoParser.Un, 0);
};

ConnectorContext.prototype.Bine = function() {
    return this.getToken(HisyeoParser.Bine, 0);
};

ConnectorContext.prototype.Lekin = function() {
    return this.getToken(HisyeoParser.Lekin, 0);
};

ConnectorContext.prototype.Yodo = function() {
    return this.getToken(HisyeoParser.Yodo, 0);
};

ConnectorContext.prototype.enterRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.enterConnector(this);
	}
};

ConnectorContext.prototype.exitRule = function(listener) {
    if(listener instanceof HisyeoParserListener ) {
        listener.exitConnector(this);
	}
};

ConnectorContext.prototype.accept = function(visitor) {
    if ( visitor instanceof HisyeoParserVisitor ) {
        return visitor.visitConnector(this);
    } else {
        return visitor.visitChildren(this);
    }
};




HisyeoParser.ConnectorContext = ConnectorContext;

HisyeoParser.prototype.connector = function() {

    var localctx = new ConnectorContext(this, this._ctx, this.state);
    this.enterRule(localctx, 58, HisyeoParser.RULE_connector);
    var _la = 0; // Token type
    try {
        this.enterOuterAlt(localctx, 1);
        this.state = 283;
        _la = this._input.LA(1);
        if(!(_la===HisyeoParser.En || _la===HisyeoParser.Un || _la===HisyeoParser.Bine || _la===HisyeoParser.Lekin || _la===HisyeoParser.Yodo)) {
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


exports.HisyeoParser = HisyeoParser;
