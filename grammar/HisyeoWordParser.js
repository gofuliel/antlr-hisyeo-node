// Generated from C:/Users/madca/IdeaProjects/antlr-hisyeo/grammar/HisyeoWordParser.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import HisyeoWordParserListener from './HisyeoWordParserListener.js';
import HisyeoWordParserVisitor from './HisyeoWordParserVisitor.js';

const serializedATN = [4,1,879,25,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,1,0,1,0,1,1,1,1,1,2,1,2,1,3,1,3,1,4,1,4,1,5,1,5,1,5,0,0,6,0,2,
4,6,8,10,0,6,6,0,175,175,349,349,534,534,634,634,822,822,824,824,12,0,21,
21,30,30,44,44,100,100,342,342,499,499,538,538,745,745,758,758,766,766,769,
769,781,781,120,0,6,7,9,9,13,13,25,25,29,29,31,33,36,36,51,51,72,72,78,78,
80,80,90,90,101,101,110,110,113,113,127,127,133,133,140,141,144,144,154,
156,176,176,180,180,183,184,191,192,198,198,211,211,220,220,241,241,243,
243,247,247,250,250,252,252,274,274,276,276,281,281,283,283,296,296,311,
312,316,317,325,325,327,327,339,339,341,341,351,351,355,355,357,357,359,
361,364,365,370,371,373,373,375,375,384,384,386,386,388,388,390,390,399,
399,405,405,413,413,419,419,432,432,438,438,441,443,457,457,461,461,471,
471,475,475,480,480,482,485,491,491,494,494,497,497,501,501,505,506,515,
517,527,527,543,543,550,550,553,553,556,557,575,575,577,578,583,583,585,
587,591,591,601,601,609,609,611,611,627,627,630,630,644,644,652,652,654,
654,658,659,663,663,665,665,673,674,680,680,682,682,694,694,696,696,720,
720,736,736,738,738,763,763,773,773,785,785,790,790,792,792,795,797,801,
801,806,807,818,818,827,827,836,837,847,847,850,850,861,861,871,871,877,
877,879,879,210,0,8,8,11,12,15,15,17,18,22,23,34,35,37,39,42,42,45,45,55,
55,57,57,59,59,62,62,65,67,71,71,73,73,75,75,77,77,79,79,82,83,86,86,89,
89,92,92,94,94,97,97,99,99,103,105,109,109,117,119,121,121,123,123,125,126,
129,129,134,135,137,139,143,143,146,147,149,149,151,151,157,157,160,161,
163,165,167,168,181,182,185,185,189,189,194,195,202,204,208,208,210,210,
213,214,221,223,226,228,230,237,239,240,244,244,246,246,255,255,260,260,
263,265,267,270,273,273,275,275,277,277,282,282,284,289,293,293,295,295,
297,297,307,310,315,315,318,318,320,321,323,323,331,331,335,335,338,338,
344,345,347,347,352,354,358,358,362,362,367,367,374,374,376,376,379,382,
393,395,397,398,403,404,406,408,410,410,412,412,416,418,421,425,427,427,
431,431,433,433,436,437,440,440,448,448,451,451,454,454,458,459,462,462,
465,465,467,469,473,474,476,476,478,479,488,488,490,490,492,493,498,498,
500,500,502,502,504,504,510,511,513,513,519,522,525,526,529,532,537,537,
539,539,542,542,544,544,546,546,548,549,552,552,554,555,558,558,560,561,
564,566,576,576,579,580,582,582,588,588,590,590,592,592,594,595,599,599,
607,607,610,610,613,613,619,619,622,625,628,628,633,633,636,637,639,639,
641,641,645,646,649,649,657,657,661,661,666,669,671,671,675,675,677,678,
681,681,686,686,688,689,691,692,701,701,704,704,706,707,709,710,712,714,
719,719,721,721,723,724,726,726,729,729,732,732,737,737,739,742,744,744,
746,747,749,751,760,760,764,765,771,772,775,775,777,777,779,780,784,784,
787,789,791,791,794,794,798,799,802,802,804,804,809,814,817,817,819,820,
823,823,825,825,829,831,842,842,844,846,848,849,851,851,854,854,857,857,
859,860,864,864,866,866,868,868,870,870,873,874,878,878,192,0,10,10,14,14,
16,16,20,20,24,24,27,28,40,41,46,47,60,60,63,64,68,69,74,74,76,76,81,81,
87,88,91,91,93,93,95,96,98,98,106,108,111,111,114,116,120,120,124,124,128,
128,130,132,142,142,145,145,148,148,150,150,152,153,158,159,162,162,166,
166,169,169,171,174,178,179,186,188,190,190,193,193,196,197,200,201,205,
207,209,209,215,217,219,219,225,225,229,229,238,238,242,242,245,245,248,
249,251,251,253,254,256,258,261,262,266,266,271,272,279,280,291,292,294,
294,298,298,300,301,304,304,306,306,313,314,319,319,322,322,324,324,326,
326,328,330,332,334,336,337,343,343,346,346,348,348,350,350,356,356,363,
363,366,366,368,369,372,372,377,378,383,383,385,385,387,387,389,389,391,
392,396,396,401,402,409,409,411,411,415,415,420,420,426,426,428,430,434,
435,444,444,446,447,450,450,452,453,455,455,460,460,463,464,466,466,470,
470,472,472,481,481,486,487,489,489,503,503,507,507,509,509,514,514,518,
518,523,524,528,528,535,536,541,541,545,545,547,547,551,551,562,563,567,
571,573,574,581,581,584,584,589,589,597,598,600,600,603,603,605,606,608,
608,612,612,614,618,620,620,626,626,631,632,635,635,640,640,642,643,647,
648,650,651,653,653,655,656,662,662,664,664,670,670,672,672,676,676,679,
679,683,685,690,690,693,693,695,695,697,700,703,703,708,708,711,711,715,
718,722,722,727,728,730,730,733,735,748,748,752,757,761,761,767,768,770,
770,774,774,776,776,778,778,782,783,786,786,793,793,800,800,803,803,805,
805,808,808,815,816,826,826,828,828,832,834,839,841,843,843,852,853,855,
855,858,858,862,862,865,865,867,867,875,876,5,0,56,56,112,112,604,604,835,
835,863,863,18,0,12,1,0,0,0,2,14,1,0,0,0,4,16,1,0,0,0,6,18,1,0,0,0,8,20,
1,0,0,0,10,22,1,0,0,0,12,13,7,0,0,0,13,1,1,0,0,0,14,15,7,1,0,0,15,3,1,0,
0,0,16,17,7,2,0,0,17,5,1,0,0,0,18,19,7,3,0,0,19,7,1,0,0,0,20,21,7,4,0,0,
21,9,1,0,0,0,22,23,7,5,0,0,23,11,1,0,0,0,0];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class HisyeoWordParser extends antlr4.Parser {

    static grammarFileName = "HisyeoWordParser.g4";
    static literalNames = [ null, null, null, "','", null, "'.'", "'o\\u00FBt\\u00F4'", 
                            "'ok\\u00FBlo'", "'o\\u00FBd\\u00EE'", "'ok\\u00F4t'", 
                            "'oks\\u00EE\\u00F4s'", "'oklumun'", "'oks\\u00FBn'", 
                            "'ogolol'", "'ogog\\u00EA'", "'oc\\u00FBo'", 
                            "'ot\\u00F4s'", "'okoxu'", "'ostok'", "'odigon'", 
                            "'osyen'", "'oz\\u00FBul'", "'obok\\u00EE'", 
                            "'ob\\u00F4'", "'obunyun'", "'ob\\u00FBl\\u00FB'", 
                            "'ofek'", "'of\\u00EEn\\u00EA'", "'om\\u00FBlto'", 
                            "'onk\\u00FBol'", "'on\\u00F4'", "'onkonu'", 
                            "'onc\\u00EAmon'", "'ondo'", "'ong\\u00F4l\\u00F4'", 
                            "'\\u00F4h\\u00EAl'", "'\\u00F4\\u00EEtun'", 
                            "'onwon\\u00EE'", "'\\u00F4ts\\u00F4tot'", "'onf\\u00EEb\\u00EE'", 
                            "'\\u00F4s\\u00F4l\\u00EA'", "'olt\\u00FB'", 
                            "'\\u00F4st\\u00EE'", "'oldis'", "'\\u00F4fo'", 
                            "'\\u00F4z\\u00EEl'", "'\\u00F4don'", "'\\u00F4bok'", 
                            "'\\u00F4n\\u00EE'", "'et'", "'eson'", "'\\u00F4nt\\u00F4n'", 
                            "'\\u00F4nsu'", "'eswen'", "'\\u00F4l\\u00EA'", 
                            "'eloi'", "'en'", "'elek\\u00EA'", "'\\u00EAo'", 
                            "'\\u00EAts\\u00F4'", "'elent\\u00EAt'", "'elf\\u00FB'", 
                            "'\\u00EAb\\u00F4l'", "'\\u00EAm\\u00EA'", "'\\u00EAfun'", 
                            "'itihos'", "'\\u00EAnbukun'", "'\\u00EAnk\\u00F4m\\u00F4n'", 
                            "'\\u00EAl\\u00EAo'", "'isbulyol'", "'\\u00EAto'", 
                            "'\\u00EEc\\u00EEw\\u00FB'", "'\\u00EEcwon'", 
                            "'istihol'", "'iwot\\u00EA'", "'\\u00EEs\\u00EAns\\u00F4'", 
                            "'infult\\u00EEn'", "'\\u00EEsb\\u00F4nxu'", 
                            "'\\u00EEsk\\u00F4'", "'\\u00EEx\\u00F4l\\u00F4'", 
                            "'\\u00EEmon'", "'\\u00EEb\\u00FBd\\u00FB'", 
                            "'\\u00EEs\\u00EEb\\u00F4'", "'\\u00EEb\\u00FBw\\u00EA'", 
                            "'ilik'", "'\\u00EEn'", "'\\u00EEbol\\u00EA'", 
                            "'uklo'", "'us\\u00FBndul'", "'\\u00EEnbol\\u00EE'", 
                            "'usk\\u00EEfo'", "'ub\\u00F4lni'", "'\\u00EEl\\u00EA'", 
                            "'\\u00EElx\\u00EEzuk'", "'umo'", "'ub\\u00EAnus'", 
                            "'uf\\u00FBl\\u00EEt'", "'undof\\u00F4l'", "'unbol'", 
                            "'uyo'", "'uly\\u00F4'", "'unon'", "'\\u00FB'", 
                            "'unb\\u00FB'", "'\\u00FBs\\u00EAn'", "'\\u00FBc\\u00FBm\\u00EE'", 
                            "'\\u00FBsowo'", "'\\u00FBtok'", "'\\u00FBmom\\u00EE'", 
                            "'\\u00FBsmon'", "'\\u00FBsl\\u00EAk'", "'\\u00FBn\\u00EEd\\u00FB'", 
                            "'\\u00FBn'", "'\\u00FBnhilun'", "'\\u00FBnco\\u00EE'", 
                            "'\\u00FBlk\\u00EAf\\u00EE'", "'\\u00FBlg\\u00FBk\\u00EEn'", 
                            "'\\u00FBlonf\\u00FB'", "'\\u00FBl\\u00F4gun'", 
                            "'\\u00FBnf\\u00FBn\\u00F4'", "'hok\\u00EEk\\u00EE'", 
                            "'\\u00FBlzo'", "'ho\\u00EE'", "'hok\\u00F4l\\u00EE'", 
                            "'hok\\u00FBxi'", "'hoso\\u00FBn'", "'hoxob\\u00EA'", 
                            "'hob\\u00EEy\\u00F4'", "'hom\\u00FBs'", "'hondon'", 
                            "'ho\\u00F4s'", "'hos\\u00EEn'", "'hond\\u00F4t'", 
                            "'hofo'", "'h\\u00F4ktun'", "'h\\u00F4fez\\u00EE'", 
                            "'h\\u00F4n'", "'h\\u00F4nc\\u00F4\\u00FB'", 
                            "'h\\u00F4l\\u00FBk'", "'h\\u00F4lmo'", "'h\\u00F4d\\u00F4k\\u00FB'", 
                            "'h\\u00EAf\\u00EEn'", "'henond\\u00EA'", "'h\\u00F4nyo'", 
                            "'helgo'", "'h\\u00EAlxun'", "'h\\u00EAn\\u00EAl\\u00F4'", 
                            "'hitsu'", "'h\\u00EEtn\\u00F4d\\u00EAt'", "'h\\u00EEsmo'", 
                            "'h\\u00EEzon'", "'hunz\\u00EEd\\u00FB'", "'hul\\u00FBk\\u00F4'", 
                            "'h\\u00FBunhu'", "'h\\u00FBk\\u00EA'", "'h\\u00FBkun'", 
                            "'h\\u00FBsku'", "'h\\u00FBstun'", "'h\\u00FBdul'", 
                            "'h\\u00FBnsik'", "'h\\u00FBzon'", "'h\\u00FBns\\u00FBon'", 
                            "'h\\u00EEy\\u00F4l\\u00EE'", "'h\\u00FBwuncul'", 
                            "'h\\u00FBwu'", "'h\\u00EEsk\\u00FBnco'", "'hiklihos'", 
                            "'h\\u00FBlod\\u00EAk'", "'h\\u00FBl\\u00FB'", 
                            "'kocko'", "'kon'", "'kotilmok'", "'kob\\u00FBt'", 
                            "'kotonhon'", "'konxo'", "'ko'", "'kontol'", 
                            "'k\\u00F4\\u00EE'", "'konbokbo'", "'konwo'", 
                            "'k\\u00F4to'", "'kolowu'", "'k\\u00F4kok\\u00FB'", 
                            "'k\\u00F4s'", "'k\\u00F4son'", "'k\\u00F4tf\\u00FBsu'", 
                            "'k\\u00F4xent\\u00EA'", "'k\\u00F4t\\u00EEk\\u00F4l'", 
                            "'k\\u00F4n\\u00EAn'", "'k\\u00F4m\\u00FB'", 
                            "'k\\u00F4dus'", "'k\\u00F4ndod\\u00FB'", "'k\\u00F4nt\\u00EAsto'", 
                            "'k\\u00F4ndons\\u00EA'", "'k\\u00F4lm\\u00FBdul'", 
                            "'k\\u00F4sm\\u00F4'", "'k\\u00F4ny\\u00EAc'", 
                            "'k\\u00F4nbo'", "'kelo'", "'ke'", "'k\\u00EAsk\\u00EEn'", 
                            "'k\\u00EAx\\u00EEk'", "'k\\u00EAl\\u00F4s'", 
                            "'k\\u00EE\\u00FBng\\u00F4'", "'kistos\\u00EA'", 
                            "'k\\u00EEk\\u00F4l\\u00F4'", "'k\\u00EE\\u00F4s\\u00F4'", 
                            "'kiluk\\u00FB'", "'k\\u00EEsk\\u00F4'", "'k\\u00EEn\\u00F4x\\u00EE'", 
                            "'k\\u00EEno'", "'k\\u00EEso'", "'k\\u00EEns\\u00EA'", 
                            "'ku\\u00FBnm\\u00EA'", "'k\\u00EEnyosel'", 
                            "'k\\u00EEnlik'", "'k\\u00EEldo'", "'k\\u00EEy\\u00F4'", 
                            "'kut'", "'kutin'", "'kud\\u00FBdo'", "'kukwon'", 
                            "'k\\u00FBon'", "'k\\u00FB\\u00F4cyo'", "'k\\u00FBu'", 
                            "'k\\u00FBonl\\u00F4n'", "'k\\u00FBkmut'", "'k\\u00FBsow\\u00EE'", 
                            "'k\\u00FBnont\\u00EE'", "'k\\u00FBzo\\u00FB'", 
                            "'k\\u00FBdu'", "'k\\u00FBmun'", "'k\\u00FB\\u00F4xi'", 
                            "'k\\u00FBnh\\u00EEun'", "'k\\u00FBnc\\u00EEen'", 
                            "'k\\u00FBng\\u00EEyo'", "'k\\u00FBnb\\u00EE'", 
                            "'k\\u00FBld\\u00FB'", "'gos\\u00EEl'", "'gos'", 
                            "'k\\u00FBl\\u00FBnun'", "'gom\\u00EE'", "'k\\u00FBy\\u00F4'", 
                            "'gon\\u00EEso'", "'gonbu'", "'gonz\\u00EEl'", 
                            "'gongox\\u00EE'", "'golo'", "'golfon'", "'golbin\\u00FBs'", 
                            "'golun'", "'g\\u00F4'", "'g\\u00F4c\\u00EEdon'", 
                            "'g\\u00F4nyumon'", "'g\\u00F4wo'", "'g\\u00F4yu'", 
                            "'gemolen'", "'g\\u00F4l\\u00FBo'", "'gelmis'", 
                            "'gitno'", "'g\\u00EAk\\u00F4'", "'g\\u00EE\\u00F4n'", 
                            "'g\\u00EEk'", "'g\\u00EEto'", "'gubuyo'", "'g\\u00EEsg\\u00FBl'", 
                            "'gufis'", "'g\\u00FB\\u00EAy\\u00FB'", "'g\\u00FBexo'", 
                            "'gundol\\u00EA'", "'g\\u00FBdol\\u00F4'", "'g\\u00FBso'", 
                            "'g\\u00FBnokol'", "'g\\u00FBm\\u00EE'", "'g\\u00FBwolo'", 
                            "'g\\u00FBfox\\u00EA'", "'g\\u00FBf\\u00EE\\u00F4'", 
                            "'g\\u00FBl\\u00FB'", "'to\\u00FB'", "'g\\u00FBlob\\u00EE'", 
                            "'totsi'", "'to\\u00FByen'", "'tohil\\u00F4k'", 
                            "'tosw\\u00EEl'", "'toliyo'", "'tow\\u00EA'", 
                            "'tonbokcut'", "'tol\\u00EAn'", "'tol\\u00EEko'", 
                            "'tolx\\u00EAto'", "'t\\u00F4'", "'t\\u00F4c\\u00EEt'", 
                            "'t\\u00F4nco\\u00EE'", "'t\\u00F4m\\u00F4s'", 
                            "'t\\u00F4lk\\u00EE'", "'t\\u00F4x\\u00FBtsi'", 
                            "'tenk\\u00EEn'", "'tet\\u00EAk'", "'tigoyo'", 
                            "'tel\\u00F4'", "'tif\\u00FBlci'", "'t\\u00F4nk\\u00F4'", 
                            "'t\\u00EE\\u00FB'", "'til'", "'t\\u00EEk\\u00FB'", 
                            "'tukwos'", "'t\\u00EEk\\u00EAl'", "'t\\u00EEx\\u00F4'", 
                            "'tub\\u00F4'", "'t\\u00EEton'", "'t\\u00EEm\\u00EEok'", 
                            "'tuluti'", "'t\\u00FBek'", "'tulkolyun'", "'t\\u00FBt'", 
                            "'t\\u00FBnd\\u00FB'", "'t\\u00FBu'", "'t\\u00FBlokon'", 
                            "'t\\u00FBl\\u00F4no'", "'cok'", "'comen'", 
                            "'cokwoli'", "'cokyen'", "'con\\u00F4\\u00EE'", 
                            "'cosn\\u00EE'", "'conw\\u00EAbo'", "'colot'", 
                            "'c\\u00F4\\u00FBfon'", "'conzodo'", "'c\\u00F4t'", 
                            "'c\\u00F4\\u00FBnton'", "'c\\u00F4cko'", "'c\\u00F4m\\u00EAl'", 
                            "'c\\u00F4nk\\u00F4k'", "'centik'", "'c\\u00EA\\u00F4'", 
                            "'cenc\\u00EE'", "'c\\u00EAnb\\u00F4'", "'c\\u00EAn'", 
                            "'cix\\u00EEn'", "'cih\\u00F4\\u00FB'", "'cif\\u00FB'", 
                            "'ciz\\u00EE'", "'cifulo'", "'cino'", "'cing\\u00EE'", 
                            "'cin\\u00F4bu'", "'ciw\\u00EEnd\\u00EE'", "'c\\u00EEes'", 
                            "'c\\u00EE'", "'c\\u00EEenx\\u00EEn'", "'c\\u00EEhun'", 
                            "'c\\u00EEk\\u00EEn\\u00EEl'", "'c\\u00EEbon'", 
                            "'c\\u00EEg\\u00EElsu'", "'c\\u00EEts\\u00EA'", 
                            "'c\\u00EEnzon'", "'c\\u00EEnl\\u00EE'", "'cusk\\u00EEd\\u00F4'", 
                            "'cukto'", "'cunl\\u00EE\\u00FB'", "'cunc\\u00EEon'", 
                            "'c\\u00FBonwun'", "'cuny\\u00FB'", "'cutn\\u00EA'", 
                            "'culono'", "'c\\u00FBt\\u00EE'", "'c\\u00FB\\u00EE'", 
                            "'c\\u00FBb\\u00FB'", "'c\\u00FBx\\u00EEen'", 
                            "'c\\u00FBdo'", "'c\\u00FBfo'", "'c\\u00FBnf\\u00FB'", 
                            "'c\\u00FBngo'", "'c\\u00FBnd\\u00F4l'", "'c\\u00FBlosun'", 
                            "'sokof\\u00FB'", "'soho\\u00FB'", "'sokol'", 
                            "'c\\u00FBlc\\u00EE'", "'sotn\\u00EEn'", "'c\\u00FBl\\u00FBl'", 
                            "'soden'", "'sodolun'", "'socok'", "'sodil\\u00FB'", 
                            "'sob\\u00F4l\\u00EA'", "'sob\\u00FBn\\u00EE'", 
                            "'sobis'", "'sonkon'", "'somo'", "'sof\\u00EEn'", 
                            "'sont\\u00EE'", "'sol\\u00EElo'", "'solw\\u00F4c'", 
                            "'s\\u00F4t\\u00FBn'", "'s\\u00F4ns\\u00FBs'", 
                            "'s\\u00F4ho\\u00FBk'", "'s\\u00F4bo'", "'s\\u00F4l\\u00FB'", 
                            "'ses'", "'s\\u00F4ndon\\u00F4s'", "'s\\u00F4lt\\u00FBstik'", 
                            "'senwic'", "'s\\u00EAk\\u00EE'", "'sel\\u00F4h\\u00F4'", 
                            "'s\\u00EAdu'", "'s\\u00EAmoi'", "'s\\u00EAk\\u00EEton'", 
                            "'s\\u00EAlb\\u00F4'", "'siskin'", "'s\\u00EAnz\\u00F4'", 
                            "'s\\u00EAl'", "'sityo'", "'s\\u00EE'", "'s\\u00EEokb\\u00EE'", 
                            "'s\\u00EE\\u00EAt\\u00F4'", "'sins\\u00EE'", 
                            "'s\\u00EEkot'", "'s\\u00EE\\u00FBfo'", "'s\\u00EEn\\u00EAx\\u00EEs'", 
                            "'s\\u00EEntokmo'", "'s\\u00EEk\\u00EEn'", "'suhot'", 
                            "'sukyunik'", "'sufo\\u00FBn'", "'sumon'", "'sund\\u00EEbot'", 
                            "'sunb\\u00FBlno'", "'sunyotn\\u00EE'", "'s\\u00FB\\u00EEt'", 
                            "'s\\u00FBt\\u00FB\\u00F4'", "'s\\u00FB\\u00F4xic'", 
                            "'s\\u00FBs\\u00F4n'", "'xo\\u00EEnbo'", "'s\\u00FBb\\u00F4l'", 
                            "'xohofec'", "'s\\u00FBnb\\u00EEd\\u00FB'", 
                            "'s\\u00FBko'", "'s\\u00FBn'", "'xof\\u00F4'", 
                            "'xok\\u00FBl\\u00FB'", "'xobo'", "'xont\\u00FBn'", 
                            "'xob\\u00EAk'", "'xok\\u00F4n'", "'xonluk'", 
                            "'x\\u00F4bo\\u00EE'", "'x\\u00F4m\\u00FBtl\\u00F4'", 
                            "'xe'", "'xowos\\u00EA'", "'xolu'", "'xec\\u00EEnoc'", 
                            "'xolx\\u00EEl\\u00EE'", "'xem\\u00EAtsen'", 
                            "'x\\u00F4n'", "'x\\u00EAt\\u00EE'", "'xef\\u00EEzec'", 
                            "'xing\\u00F4'", "'xifon'", "'x\\u00EAnt\\u00EEl'", 
                            "'x\\u00EE\\u00FBf\\u00FB'", "'x\\u00EE\\u00FBlo'", 
                            "'x\\u00EEk\\u00F4'", "'x\\u00EEd\\u00EAtl\\u00EE'", 
                            "'x\\u00EExulko'", "'x\\u00EEs\\u00FB'", "'x\\u00EEmol'", 
                            "'x\\u00EEnc\\u00FBon'", "'x\\u00EEmu'", "'xulmindo'", 
                            "'x\\u00EEwon'", "'x\\u00EEy\\u00F4c\\u00FB'", 
                            "'x\\u00FBto'", "'x\\u00FBk'", "'x\\u00FBsten'", 
                            "'do\\u00EE'", "'x\\u00FBnyu'", "'x\\u00FBxok'", 
                            "'do\\u00EEnb\\u00EE'", "'doho'", "'doh\\u00EEl'", 
                            "'do\\u00EEc\\u00EAl'", "'dokdogo'", "'dod\\u00F4\\u00FB'", 
                            "'dokn\\u00FB'", "'dondun'", "'d\\u00F4kcon'", 
                            "'d\\u00F4n\\u00FBs'", "'dod\\u00EA'", "'d\\u00F4cu\\u00EE'", 
                            "'d\\u00F4stoc'", "'d\\u00F4n\\u00FBxin'", "'deku'", 
                            "'d\\u00EAko'", "'d\\u00EAs'", "'d\\u00EAn'", 
                            "'d\\u00EE'", "'dibo'", "'d\\u00EEzel'", "'d\\u00EAto\\u00EE'", 
                            "'d\\u00EAn\\u00EAm\\u00EAk'", "'d\\u00EEnc\\u00EE'", 
                            "'d\\u00EEd\\u00F4z\\u00FB'", "'d\\u00EEnzo\\u00FB'", 
                            "'d\\u00EEyond\\u00EA'", "'du\\u00FBhon'", "'d\\u00EEl\\u00EA'", 
                            "'dus'", "'dukw\\u00EAlit'", "'dumoko'", "'duw\\u00F4n\\u00EE'", 
                            "'d\\u00FB\\u00EE'", "'d\\u00FBunc\\u00EEt'", 
                            "'d\\u00FBsul'", "'d\\u00FBbono'", "'d\\u00FBstu'", 
                            "'d\\u00FBngo'", "'d\\u00FBndon'", "'zoso'", 
                            "'zomo'", "'zoston'", "'zom\\u00EE'", "'zon\\u00FBb\\u00EE'", 
                            "'zom\\u00FBn\\u00EE'", "'zonwul'", "'zowo'", 
                            "'zoh\\u00EEt'", "'z\\u00F4\\u00EE'", "'zolon\\u00EE'", 
                            "'z\\u00F4h\\u00FBn'", "'zol\\u00EE'", "'z\\u00F4goc'", 
                            "'z\\u00F4t\\u00EAst\\u00F4'", "'ze'", "'zelen'", 
                            "'z\\u00EAns\\u00EE'", "'z\\u00EAsto'", "'zik'", 
                            "'zizime'", "'ziy\\u00F4n'", "'z\\u00EEg\\u00EEl'", 
                            "'zinkon'", "'z\\u00EEco\\u00FB'", "'z\\u00EEx\\u00EEt\\u00FB'", 
                            "'z\\u00EEngu'", "'z\\u00EEz\\u00EEyo'", "'z\\u00EEwit'", 
                            "'zuko'", "'zusbot'", "'zuwob\\u00FB'", "'z\\u00EElyo\\u00EEs'", 
                            "'z\\u00FBng\\u00F4'", "'z\\u00FBt\\u00F4'", 
                            "'z\\u00FBnt\\u00FBlu'", "'z\\u00FBhu'", "'z\\u00FByi'", 
                            "'bo\\u00EEf\\u00F4n'", "'z\\u00FBnlo'", "'boit'", 
                            "'boholon'", "'bog\\u00F4'", "'botuk'", "'bod\\u00EE'", 
                            "'bostof\\u00EEs'", "'box\\u00F4'", "'bob\\u00F4un'", 
                            "'bono'", "'botyoto'", "'bon\\u00F4xo'", "'bol\\u00EEmot'", 
                            "'bong\\u00F4s\\u00EE'", "'bole'", "'boyok'", 
                            "'bomoge'", "'b\\u00F4k\\u00F4foc'", "'bolce'", 
                            "'b\\u00F4kl\\u00F4n'", "'b\\u00F4sol'", "'b\\u00F4nti'", 
                            "'b\\u00F4kb\\u00FBn'", "'bolut\\u00EA'", "'b\\u00F4lf\\u00EAl\\u00EA'", 
                            "'bet\\u00EEdo'", "'bel\\u00EEs\\u00EEs'", "'besol'", 
                            "'bel\\u00EAxu'", "'b\\u00EA\\u00FBdo'", "'b\\u00EA\\u00EEku'", 
                            "'b\\u00EAsu'", "'b\\u00EAl\\u00EAt\\u00EA'", 
                            "'b\\u00EAsn\\u00EAhot'", "'bind\\u00FB'", "'bi'", 
                            "'binl\\u00EA\\u00F4'", "'bit\\u00FBn'", "'b\\u00EEol\\u00EE'", 
                            "'bil\\u00EEt'", "'b\\u00EEkont\\u00EA'", "'b\\u00EE\\u00F4mu'", 
                            "'b\\u00EEc\\u00FBon'", "'b\\u00EEek'", "'b\\u00EEt'", 
                            "'b\\u00EEs\\u00FB'", "'b\\u00EEn\\u00EA'", 
                            "'b\\u00EEb\\u00F4k'", "'b\\u00EEnh\\u00FBn'", 
                            "'b\\u00EEnton'", "'buk\\u00FB'", "'bucono'", 
                            "'busw\\u00EAlin'", "'buswen'", "'bunxin'", 
                            "'buyencok'", "'bundu'", "'b\\u00FBgot'", "'b\\u00FB\\u00EEh\\u00EE'", 
                            "'b\\u00FBsin'", "'b\\u00FBsl\\u00FB'", "'b\\u00FBdogo'", 
                            "'b\\u00FBd\\u00EEk\\u00F4'", "'b\\u00FBz\\u00F4k'", 
                            "'b\\u00FBm\\u00EE'", "'b\\u00FBnt\\u00FBt'", 
                            "'b\\u00FBnd\\u00FBk\\u00EE'", "'fo\\u00FBt'", 
                            "'b\\u00FBlo'", "'fohoso'", "'b\\u00FBl\\u00FBs\\u00EE'", 
                            "'fos'", "'b\\u00EAmon'", "'b\\u00EEl\\u00FBs'", 
                            "'but'", "'fonolon'", "'foxo'", "'fonmot'", 
                            "'fonx\\u00EEn'", "'folo'", "'foko'", "'f\\u00F4hon'", 
                            "'f\\u00F4g\\u00EEc\\u00EEn'", "'f\\u00F4doloc'", 
                            "'f\\u00F4ln\\u00EE'", "'fonf\\u00FBk'", "'f\\u00F4lun'", 
                            "'fecko'", "'fikwun'", "'f\\u00EAlkon\\u00F4'", 
                            "'f\\u00EAlc\\u00EEn'", "'fen\\u00FBo'", "'fildonbun'", 
                            "'f\\u00EEectu'", "'fisun'", "'f\\u00EEt\\u00EEk\\u00F4s'", 
                            "'fiy\\u00FBx\\u00EEt'", "'f\\u00EEm\\u00F4sy\\u00F4s'", 
                            "'f\\u00EEcwo'", "'f\\u00EElo'", "'f\\u00EEz\\u00EE'", 
                            "'fu\\u00EE'", "'f\\u00EEy\\u00EAn'", "'fun'", 
                            "'funs\\u00FBt'", "'fulk\\u00F4\\u00EE'", "'funl\\u00EEt'", 
                            "'f\\u00FBts\\u00FBn'", "'f\\u00FBongok'", "'f\\u00FBk\\u00FBxi'", 
                            "'f\\u00FBus'", "'f\\u00FBx\\u00FBb\\u00EEn'", 
                            "'f\\u00FBnb\\u00EAtsi'", "'f\\u00FBnl\\u00F4k'", 
                            "'f\\u00EEk\\u00EE'", "'mokon'", "'f\\u00FBnb\\u00F4'", 
                            "'mot\\u00FBo'", "'mosk\\u00FBl'", "'mocko'", 
                            "'mozulis'", "'moz\\u00EEk\\u00F4'", "'motsi'", 
                            "'moz\\u00FBn'", "'monodo'", "'momok\\u00EE'", 
                            "'moxo'", "'mont\\u00FBksol'", "'mong\\u00F4'", 
                            "'m\\u00F4\\u00EE'", "'m\\u00F4k\\u00F4fo'", 
                            "'m\\u00F4t\\u00F4'", "'m\\u00F4kwon'", "'m\\u00F4towo'", 
                            "'m\\u00F4t\\u00EEf\\u00F4'", "'m\\u00F4c\\u00EEbo'", 
                            "'m\\u00F4tsil\\u00EA'", "'m\\u00F4f\\u00EE'", 
                            "'m\\u00F4n\\u00EEso'", "'mef\\u00FBs'", "'m\\u00EAtl\\u00EE\\u00F4s'", 
                            "'m\\u00EAd\\u00FBson'", "'m\\u00F4nbili'", 
                            "'m\\u00EAny\\u00FBu'", "'m\\u00EAn\\u00FBs'", 
                            "'mixofo'", "'m\\u00EAloc'", "'misli'", "'minyoto'", 
                            "'miny\\u00F4'", "'m\\u00EEo\\u00FB'", "'m\\u00EEkdol'", 
                            "'m\\u00EE\\u00EAbil'", "'m\\u00EEtet\\u00EAn'", 
                            "'m\\u00EEtmo'", "'m\\u00EEc\\u00EEn'", "'m\\u00EEencok'", 
                            "'m\\u00EEle'", "'m\\u00EEh\\u00FBon'", "'mu\\u00EEl\\u00F4'", 
                            "'m\\u00EEstu'", "'mun\\u00EE'", "'munyufo'", 
                            "'mutyu'", "'m\\u00FBun'", "'m\\u00FB\\u00EAs\\u00EE'", 
                            "'m\\u00FBk\\u00F4nun'", "'m\\u00FBt'", "'m\\u00FBhoyon'", 
                            "'m\\u00FBkno'", "'m\\u00FBstok\\u00EEn'", "'m\\u00FBx\\u00EE'", 
                            "'m\\u00FBf\\u00EA\\u00FB'", "'no\\u00EE'", 
                            "'no\\u00F4'", "'m\\u00FBl\\u00FB'", "'nokdo'", 
                            "'m\\u00FBnc\\u00FB'", "'m\\u00FBncot\\u00EE'", 
                            "'no\\u00FBku'", "'noc\\u00EEdo'", "'noz\\u00EE'", 
                            "'non'", "'nom\\u00FB'", "'nos\\u00F4'", "'nonk\\u00FB'", 
                            "'nodu'", "'noyo'", "'nonto'", "'ne\\u00EEgin'", 
                            "'n\\u00F4'", "'n\\u00F4kso'", "'n\\u00F4\\u00EElu'", 
                            "'nec'", "'nex\\u00EA'", "'nebu'", "'nendol'", 
                            "'n\\u00EAx\\u00F4d\\u00EE'", "'n\\u00EA\\u00F4s'", 
                            "'n\\u00EAl\\u00F4'", "'ni'", "'n\\u00EAnko'", 
                            "'nicu'", "'nikf\\u00FBl'", "'nisw\\u00EE'", 
                            "'niwos'", "'nix\\u00EEn'", "'nilol'", "'n\\u00EEo'", 
                            "'n\\u00EE\\u00F4k'", "'n\\u00EEecni'", "'n\\u00EEm\\u00FB'", 
                            "'nubuso'", "'nucoto'", "'nukul\\u00F4'", "'n\\u00EElt\\u00FBgu'", 
                            "'nungo'", "'num\\u00FBno'", "'nulto'", "'nul\\u00FBhu'", 
                            "'woh\\u00EE'", "'n\\u00FByo'", "'wok\\u00FBt'", 
                            "'n\\u00FBs'", "'nulun'", "'wod\\u00EEno'", 
                            "'wokto'", "'wofok'", "'wonk\\u00FBk'", "'wob\\u00EE'", 
                            "'woy\\u00FB'", "'woloko'", "'wedo'", "'wowo\\u00EA'", 
                            "'w\\u00EA\\u00EElun'", "'welt\\u00F4'", "'w\\u00F4lik'", 
                            "'w\\u00EAko'", "'w\\u00EAtod\\u00FB'", "'w\\u00EAk\\u00EAso'", 
                            "'w\\u00EAx\\u00F4n'", "'wikse'", "'win\\u00EEt'", 
                            "'w\\u00EAt\\u00FB'", "'wixon\\u00FB'", "'w\\u00EEx\\u00EAs'", 
                            "'w\\u00EEbolo'", "'w\\u00EEl\\u00EE'", "'w\\u00EAloi'", 
                            "'wu\\u00EEts\\u00EE'", "'wuktom\\u00FB'", "'wuto'", 
                            "'wutun'", "'w\\u00EEk'", "'w\\u00EEl\\u00FBwo'", 
                            "'wulus'", "'w\\u00FB\\u00F4t'", "'losol'", 
                            "'lohot'", "'loz\\u00EEd\\u00F4'", "'lobot\\u00F4l'", 
                            "'longi'", "'loz\\u00F4'", "'lon'", "'l\\u00F4\\u00EEc\\u00F4k'", 
                            "'lono'", "'l\\u00F4tfen'", "'lol\\u00FB'", 
                            "'londuluk'", "'l\\u00F4z\\u00EEc'", "'l\\u00F4c'", 
                            "'l\\u00F4nkin'", "'leknek'", "'lexetko'", "'leg\\u00EAf\\u00FB'", 
                            "'l\\u00EAf\\u00F4tol'", "'l\\u00EEonx\\u00EEn'", 
                            "'l\\u00EAkin'", "'l\\u00EEun'", "'l\\u00EE\\u00FBb\\u00EEt'", 
                            "'li'", "'l\\u00EE\\u00FBl\\u00EA'", "'l\\u00EEs'", 
                            "'l\\u00EEt\\u00F4'", "'l\\u00EEb\\u00FB'", 
                            "'l\\u00EEtiwe'", "'l\\u00EEsto'", "'luh\\u00FB'", 
                            "'l\\u00EEm\\u00EEen'", "'lufono'", "'l\\u00EEsmu'", 
                            "'l\\u00FB\\u00EEc\\u00FB'", "'lunsol'", "'l\\u00FBok'", 
                            "'l\\u00FBko'", "'l\\u00FBcik'", "'l\\u00FBcku'", 
                            "'yo\\u00FBmok'", "'yo\\u00FBt\\u00EE'", "'yok\\u00FBnt\\u00EEk'", 
                            "'l\\u00FBnt\\u00EE'", "'yosk\\u00EEnyo'", "'yog\\u00F4'", 
                            "'yosten'", "'yob\\u00EA'", "'yodo'", "'yof\\u00FBk'", 
                            "'y\\u00F4\\u00FBl\\u00EE'", "'yold\\u00FBn'", 
                            "'yonl\\u00FBs'", "'y\\u00F4\\u00FBx\\u00EEn'", 
                            "'y\\u00F4k'", "'y\\u00F4cno'", "'y\\u00F4n'", 
                            "'y\\u00EA'", "'y\\u00F4n\\u00EA'", "'yiny\\u00FBnc\\u00EE'", 
                            "'yins\\u00FBk'", "'yumon'", "'yund\\u00F4\\u00FB'", 
                            "'y\\u00FBkwo\\u00EE'", "'y\\u00FBnl\\u00F4n'" ];
    static symbolicNames = [ null, "WS", "ProperNoun", "Comma", "Colon", 
                             "Period", "Outo", "Okulo", "Oudi", "Okot", 
                             "Oksios", "Oklumun", "Oksun", "Ogolol", "Ogoge", 
                             "Ocuo", "Otos", "Okoxu", "Ostok", "Odigon", 
                             "Osyen", "Ozuul", "Oboki", "Obo", "Obunyun", 
                             "Obulu", "Ofek", "Ofine", "Omulto", "Onkuol", 
                             "Ono", "Onkonu", "Oncemon", "Ondo", "Ongolo", 
                             "Ohel", "Oitun", "Onwoni", "Otsotot", "Onfibi", 
                             "Osole", "Oltu", "Osti", "Oldis", "Ofo", "Ozil", 
                             "Odon", "Obok", "Oni", "Et", "Eson", "Onton", 
                             "Onsu", "Eswen", "Ole", "Eloi", "En", "Eleke", 
                             "Eo", "Etso", "Elentet", "Elfu", "Ebol", "Eme", 
                             "Efun", "Itihos", "Enbukun", "Enkomon", "Eleo", 
                             "Isbulyol", "Eto", "Iciwu", "Icwon", "Istihol", 
                             "Iwote", "Isenso", "Infultin", "Isbonxu", "Isko", 
                             "Ixolo", "Imon", "Ibudu", "Isibo", "Ibuwe", 
                             "Ilik", "In", "Ibole", "Uklo", "Usundul", "Inboli", 
                             "Uskifo", "Ubolni", "Ile", "Ilxizuk", "Umo", 
                             "Ubenus", "Ufulit", "Undofol", "Unbol", "Uyo", 
                             "Ulyo", "Unon", "U", "Unbu", "Usen", "Ucumi", 
                             "Usowo", "Utok", "Umomi", "Usmon", "Uslek", 
                             "Unidu", "Un", "Unhilun", "Uncoi", "Ulkefi", 
                             "Ulgukin", "Ulonfu", "Ulogun", "Unfuno", "Hokiki", 
                             "Ulzo", "Hoi", "Hokoli", "Hokuxi", "Hosoun", 
                             "Hoxobe", "Hobiyo", "Homus", "Hondon", "Hoos", 
                             "Hosin", "Hondot", "Hofo", "Hoktun", "Hofezi", 
                             "Hon", "Honcou", "Holuk", "Holmo", "Hodoku", 
                             "Hefin", "Henonde", "Honyo", "Helgo", "Helxun", 
                             "Henelo", "Hitsu", "Hitnodet", "Hismo", "Hizon", 
                             "Hunzidu", "Huluko", "Huunhu", "Huke", "Hukun", 
                             "Husku", "Hustun", "Hudul", "Hunsik", "Huzon", 
                             "Hunsuon", "Hiyoli", "Huwuncul", "Huwu", "Hiskunco", 
                             "Hiklihos", "Hulodek", "Hulu", "Kocko", "Kon", 
                             "Kotilmok", "Kobut", "Kotonhon", "Konxo", "Ko", 
                             "Kontol", "Koi", "Konbokbo", "Konwo", "Koto", 
                             "Kolowu", "Kokoku", "Kos", "Koson", "Kotfusu", 
                             "Koxente", "Kotikol", "Konen", "Komu", "Kodus", 
                             "Kondodu", "Kontesto", "Kondonse", "Kolmudul", 
                             "Kosmo", "Konyec", "Konbo", "Kelo", "Ke", "Keskin", 
                             "Kexik", "Kelos", "Kiungo", "Kistose", "Kikolo", 
                             "Kioso", "Kiluku", "Kisko", "Kinoxi", "Kino", 
                             "Kiso", "Kinse", "Kuunme", "Kinyosel", "Kinlik", 
                             "Kildo", "Kiyo", "Kut", "Kutin", "Kududo", 
                             "Kukwon", "Kuon", "Kuocyo", "Kuu", "Kuonlon", 
                             "Kukmut", "Kusowi", "Kunonti", "Kuzou", "Kudu", 
                             "Kumun", "Kuoxi", "Kunhiun", "Kuncien", "Kungiyo", 
                             "Kunbi", "Kuldu", "Gosil", "Gos", "Kulunun", 
                             "Gomi", "Kuyo", "Goniso", "Gonbu", "Gonzil", 
                             "Gongoxi", "Golo", "Golfon", "Golbinus", "Golun", 
                             "Go", "Gocidon", "Gonyumon", "Gowo", "Goyu", 
                             "Gemolen", "Goluo", "Gelmis", "Gitno", "Geko", 
                             "Gion", "Gik", "Gito", "Gubuyo", "Gisgul", 
                             "Gufis", "Gueyu", "Guexo", "Gundole", "Gudolo", 
                             "Guso", "Gunokol", "Gumi", "Guwolo", "Gufoxe", 
                             "Gufio", "Gulu", "Tou", "Gulobi", "Totsi", 
                             "Touyen", "Tohilok", "Toswil", "Toliyo", "Towe", 
                             "Tonbokcut", "Tolen", "Toliko", "Tolxeto", 
                             "To", "Tocit", "Toncoi", "Tomos", "Tolki", 
                             "Toxutsi", "Tenkin", "Tetek", "Tigoyo", "Telo", 
                             "Tifulci", "Tonko", "Tiu", "Til", "Tiku", "Tukwos", 
                             "Tikel", "Tixo", "Tubo", "Titon", "Timiok", 
                             "Tuluti", "Tuek", "Tulkolyun", "Tut", "Tundu", 
                             "Tuu", "Tulokon", "Tulono", "Cok", "Comen", 
                             "Cokwoli", "Cokyen", "Conoi", "Cosni", "Conwebo", 
                             "Colot", "Coufon", "Conzodo", "Cot", "Counton", 
                             "Cocko", "Comel", "Conkok", "Centik", "Ceo", 
                             "Cenci", "Cenbo", "Cen", "Cixin", "Cihou", 
                             "Cifu", "Cizi", "Cifulo", "Cino", "Cingi", 
                             "Cinobu", "Ciwindi", "Cies", "Ci", "Cienxin", 
                             "Cihun", "Cikinil", "Cibon", "Cigilsu", "Citse", 
                             "Cinzon", "Cinli", "Cuskido", "Cukto", "Cunliu", 
                             "Cuncion", "Cuonwun", "Cunyu", "Cutne", "Culono", 
                             "Cuti", "Cui", "Cubu", "Cuxien", "Cudo", "Cufo", 
                             "Cunfu", "Cungo", "Cundol", "Culosun", "Sokofu", 
                             "Sohou", "Sokol", "Culci", "Sotnin", "Culul", 
                             "Soden", "Sodolun", "Socok", "Sodilu", "Sobole", 
                             "Sobuni", "Sobis", "Sonkon", "Somo", "Sofin", 
                             "Sonti", "Solilo", "Solwoc", "Sotun", "Sonsus", 
                             "Sohouk", "Sobo", "Solu", "Ses", "Sondonos", 
                             "Soltustik", "Senwic", "Seki", "Seloho", "Sedu", 
                             "Semoi", "Sekiton", "Selbo", "Siskin", "Senzo", 
                             "Sel", "Sityo", "Si", "Siokbi", "Sieto", "Sinsi", 
                             "Sikot", "Siufo", "Sinexis", "Sintokmo", "Sikin", 
                             "Suhot", "Sukyunik", "Sufoun", "Sumon", "Sundibot", 
                             "Sunbulno", "Sunyotni", "Suit", "Sutuo", "Suoxic", 
                             "Suson", "Xoinbo", "Subol", "Xohofec", "Sunbidu", 
                             "Suko", "Sun", "Xofo", "Xokulu", "Xobo", "Xontun", 
                             "Xobek", "Xokon", "Xonluk", "Xoboi", "Xomutlo", 
                             "Xe", "Xowose", "Xolu", "Xecinoc", "Xolxili", 
                             "Xemetsen", "Xon", "Xeti", "Xefizec", "Xingo", 
                             "Xifon", "Xentil", "Xiufu", "Xiulo", "Xiko", 
                             "Xidetli", "Xixulko", "Xisu", "Ximol", "Xincuon", 
                             "Ximu", "Xulmindo", "Xiwon", "Xiyocu", "Xuto", 
                             "Xuk", "Xusten", "Doi", "Xunyu", "Xuxok", "Doinbi", 
                             "Doho", "Dohil", "Doicel", "Dokdogo", "Dodou", 
                             "Doknu", "Dondun", "Dokcon", "Donus", "Dode", 
                             "Docui", "Dostoc", "Donuxin", "Deku", "Deko", 
                             "Des", "Den", "Di", "Dibo", "Dizel", "Detoi", 
                             "Denemek", "Dinci", "Didozu", "Dinzou", "Diyonde", 
                             "Duuhon", "Dile", "Dus", "Dukwelit", "Dumoko", 
                             "Duwoni", "Dui", "Duuncit", "Dusul", "Dubono", 
                             "Dustu", "Dungo", "Dundon", "Zoso", "Zomo", 
                             "Zoston", "Zomi", "Zonubi", "Zomuni", "Zonwul", 
                             "Zowo", "Zohit", "Zoi", "Zoloni", "Zohun", 
                             "Zoli", "Zogoc", "Zotesto", "Ze", "Zelen", 
                             "Zensi", "Zesto", "Zik", "Zizime", "Ziyon", 
                             "Zigil", "Zinkon", "Zicou", "Zixitu", "Zingu", 
                             "Ziziyo", "Ziwit", "Zuko", "Zusbot", "Zuwobu", 
                             "Zilyois", "Zungo", "Zuto", "Zuntulu", "Zuhu", 
                             "Zuyi", "Boifon", "Zunlo", "Boit", "Boholon", 
                             "Bogo", "Botuk", "Bodi", "Bostofis", "Boxo", 
                             "Boboun", "Bono", "Botyoto", "Bonoxo", "Bolimot", 
                             "Bongosi", "Bole", "Boyok", "Bomoge", "Bokofoc", 
                             "Bolce", "Boklon", "Bosol", "Bonti", "Bokbun", 
                             "Bolute", "Bolfele", "Betido", "Belisis", "Besol", 
                             "Belexu", "Beudo", "Beiku", "Besu", "Belete", 
                             "Besnehot", "Bindu", "Bi", "Binleo", "Bitun", 
                             "Bioli", "Bilit", "Bikonte", "Biomu", "Bicuon", 
                             "Biek", "Bit", "Bisu", "Bine", "Bibok", "Binhun", 
                             "Binton", "Buku", "Bucono", "Buswelin", "Buswen", 
                             "Bunxin", "Buyencok", "Bundu", "Bugot", "Buihi", 
                             "Busin", "Buslu", "Budogo", "Budiko", "Buzok", 
                             "Bumi", "Buntut", "Bunduki", "Fout", "Bulo", 
                             "Fohoso", "Bulusi", "Fos", "Bemon", "Bilus", 
                             "But", "Fonolon", "Foxo", "Fonmot", "Fonxin", 
                             "Folo", "Foko", "Fohon", "Fogicin", "Fodoloc", 
                             "Folni", "Fonfuk", "Folun", "Fecko", "Fikwun", 
                             "Felkono", "Felcin", "Fenuo", "Fildonbun", 
                             "Fiectu", "Fisun", "Fitikos", "Fiyuxit", "Fimosyos", 
                             "Ficwo", "Filo", "Fizi", "Fui", "Fiyen", "Fun", 
                             "Funsut", "Fulkoi", "Funlit", "Futsun", "Fuongok", 
                             "Fukuxi", "Fuus", "Fuxubin", "Funbetsi", "Funlok", 
                             "Fiki", "Mokon", "Funbo", "Motuo", "Moskul", 
                             "Mocko", "Mozulis", "Moziko", "Motsi", "Mozun", 
                             "Monodo", "Momoki", "Moxo", "Montuksol", "Mongo", 
                             "Moi", "Mokofo", "Moto", "Mokwon", "Motowo", 
                             "Motifo", "Mocibo", "Motsile", "Mofi", "Moniso", 
                             "Mefus", "Metlios", "Meduson", "Monbili", "Menyuu", 
                             "Menus", "Mixofo", "Meloc", "Misli", "Minyoto", 
                             "Minyo", "Miou", "Mikdol", "Miebil", "Miteten", 
                             "Mitmo", "Micin", "Miencok", "Mile", "Mihuon", 
                             "Muilo", "Mistu", "Muni", "Munyufo", "Mutyu", 
                             "Muun", "Muesi", "Mukonun", "Mut", "Muhoyon", 
                             "Mukno", "Mustokin", "Muxi", "Mufeu", "Noi", 
                             "Noo", "Mulu", "Nokdo", "Muncu", "Muncoti", 
                             "Nouku", "Nocido", "Nozi", "Non", "Nomu", "Noso", 
                             "Nonku", "Nodu", "Noyo", "Nonto", "Neigin", 
                             "No", "Nokso", "Noilu", "Nec", "Nexe", "Nebu", 
                             "Nendol", "Nexodi", "Neos", "Nelo", "Ni", "Nenko", 
                             "Nicu", "Nikful", "Niswi", "Niwos", "Nixin", 
                             "Nilol", "Nio", "Niok", "Niecni", "Nimu", "Nubuso", 
                             "Nucoto", "Nukulo", "Niltugu", "Nungo", "Numuno", 
                             "Nulto", "Nuluhu", "Wohi", "Nuyo", "Wokut", 
                             "Nus", "Nulun", "Wodino", "Wokto", "Wofok", 
                             "Wonkuk", "Wobi", "Woyu", "Woloko", "Wedo", 
                             "Wowoe", "Weilun", "Welto", "Wolik", "Weko", 
                             "Wetodu", "Wekeso", "Wexon", "Wikse", "Winit", 
                             "Wetu", "Wixonu", "Wixes", "Wibolo", "Wili", 
                             "Weloi", "Wuitsi", "Wuktomu", "Wuto", "Wutun", 
                             "Wik", "Wiluwo", "Wulus", "Wuot", "Losol", 
                             "Lohot", "Lozido", "Lobotol", "Longi", "Lozo", 
                             "Lon", "Loicok", "Lono", "Lotfen", "Lolu", 
                             "Londuluk", "Lozic", "Loc", "Lonkin", "Leknek", 
                             "Lexetko", "Legefu", "Lefotol", "Lionxin", 
                             "Lekin", "Liun", "Liubit", "Li", "Liule", "Lis", 
                             "Lito", "Libu", "Litiwe", "Listo", "Luhu", 
                             "Limien", "Lufono", "Lismu", "Luicu", "Lunsol", 
                             "Luok", "Luko", "Lucik", "Lucku", "Youmok", 
                             "Youti", "Yokuntik", "Lunti", "Yoskinyo", "Yogo", 
                             "Yosten", "Yobe", "Yodo", "Yofuk", "Youli", 
                             "Yoldun", "Yonlus", "Youxin", "Yok", "Yocno", 
                             "Yon", "Ye", "Yone", "Yinyunci", "Yinsuk", 
                             "Yumon", "Yundou", "Yukwoi", "Yunlon" ];
    static ruleNames = [ "postposition", "pronoun", "rawVerbs", "rawNouns", 
                         "rawModifiers", "connector" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = HisyeoWordParser.ruleNames;
        this.literalNames = HisyeoWordParser.literalNames;
        this.symbolicNames = HisyeoWordParser.symbolicNames;
    }



	postposition() {
	    let localctx = new PostpositionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, HisyeoWordParser.RULE_postposition);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 12;
	        _la = this._input.LA(1);
	        if(!(_la===175 || _la===349 || _la===534 || _la===634 || _la===822 || _la===824)) {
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
	}



	pronoun() {
	    let localctx = new PronounContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, HisyeoWordParser.RULE_pronoun);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 14;
	        _la = this._input.LA(1);
	        if(!(((((_la - 21)) & ~0x1f) === 0 && ((1 << (_la - 21)) & 8389121) !== 0) || _la===100 || _la===342 || _la===499 || _la===538 || ((((_la - 745)) & ~0x1f) === 0 && ((1 << (_la - 745)) & 18882561) !== 0) || _la===781)) {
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
	}



	rawVerbs() {
	    let localctx = new RawVerbsContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, HisyeoWordParser.RULE_rawVerbs);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 16;
	        _la = this._input.LA(1);
	        if(!(((((_la - 6)) & ~0x1f) === 0 && ((1 << (_la - 6)) & 1317535883) !== 0) || ((((_la - 51)) & ~0x1f) === 0 && ((1 << (_la - 51)) & 673185793) !== 0) || ((((_la - 90)) & ~0x1f) === 0 && ((1 << (_la - 90)) & 9439233) !== 0) || ((((_la - 127)) & ~0x1f) === 0 && ((1 << (_la - 127)) & 939679809) !== 0) || ((((_la - 176)) & ~0x1f) === 0 && ((1 << (_la - 176)) & 4293009) !== 0) || ((((_la - 211)) & ~0x1f) === 0 && ((1 << (_la - 211)) & 1073742337) !== 0) || ((((_la - 243)) & ~0x1f) === 0 && ((1 << (_la - 243)) & 2147484305) !== 0) || ((((_la - 276)) & ~0x1f) === 0 && ((1 << (_la - 276)) & 1048737) !== 0) || ((((_la - 311)) & ~0x1f) === 0 && ((1 << (_la - 311)) & 1342259299) !== 0) || ((((_la - 351)) & ~0x1f) === 0 && ((1 << (_la - 351)) & 22570833) !== 0) || ((((_la - 384)) & ~0x1f) === 0 && ((1 << (_la - 384)) & 539000917) !== 0) || ((((_la - 419)) & ~0x1f) === 0 && ((1 << (_la - 419)) & 29892609) !== 0) || ((((_la - 457)) & ~0x1f) === 0 && ((1 << (_la - 457)) & 511983633) !== 0) || ((((_la - 491)) & ~0x1f) === 0 && ((1 << (_la - 491)) & 117490761) !== 0) || ((((_la - 527)) & ~0x1f) === 0 && ((1 << (_la - 527)) & 1686175745) !== 0) || ((((_la - 575)) & ~0x1f) === 0 && ((1 << (_la - 575)) & 67181837) !== 0) || ((((_la - 609)) & ~0x1f) === 0 && ((1 << (_la - 609)) & 2359301) !== 0) || ((((_la - 644)) & ~0x1f) === 0 && ((1 << (_la - 644)) & 1613284609) !== 0) || ((((_la - 680)) & ~0x1f) === 0 && ((1 << (_la - 680)) & 81925) !== 0) || ((((_la - 720)) & ~0x1f) === 0 && ((1 << (_la - 720)) & 327681) !== 0) || ((((_la - 763)) & ~0x1f) === 0 && ((1 << (_la - 763)) & 675283969) !== 0) || ((((_la - 795)) & ~0x1f) === 0 && ((1 << (_la - 795)) & 8394823) !== 0) || ((((_la - 827)) & ~0x1f) === 0 && ((1 << (_la - 827)) & 9438721) !== 0) || ((((_la - 861)) & ~0x1f) === 0 && ((1 << (_la - 861)) & 328705) !== 0))) {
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
	}



	rawNouns() {
	    let localctx = new RawNounsContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, HisyeoWordParser.RULE_rawNouns);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 18;
	        _la = this._input.LA(1);
	        if(!(((((_la - 8)) & ~0x1f) === 0 && ((1 << (_la - 8)) & 3959473817) !== 0) || ((((_la - 42)) & ~0x1f) === 0 && ((1 << (_la - 42)) & 2744295433) !== 0) || ((((_la - 75)) & ~0x1f) === 0 && ((1 << (_la - 75)) & 1900693909) !== 0) || ((((_la - 109)) & ~0x1f) === 0 && ((1 << (_la - 109)) & 1980978945) !== 0) || ((((_la - 143)) & ~0x1f) === 0 && ((1 << (_la - 143)) & 58081625) !== 0) || ((((_la - 181)) & ~0x1f) === 0 && ((1 << (_la - 181)) & 685793555) !== 0) || ((((_la - 213)) & ~0x1f) === 0 && ((1 << (_la - 213)) & 2382292739) !== 0) || ((((_la - 246)) & ~0x1f) === 0 && ((1 << (_la - 246)) & 2850963969) !== 0) || ((((_la - 282)) & ~0x1f) === 0 && ((1 << (_la - 282)) & 503359741) !== 0) || ((((_la - 315)) & ~0x1f) === 0 && ((1 << (_la - 315)) & 1620115817) !== 0) || ((((_la - 347)) & ~0x1f) === 0 && ((1 << (_la - 347)) & 672172257) !== 0) || ((((_la - 379)) & ~0x1f) === 0 && ((1 << (_la - 379)) & 3138240527) !== 0) || ((((_la - 412)) & ~0x1f) === 0 && ((1 << (_la - 412)) & 321437297) !== 0) || ((((_la - 448)) & ~0x1f) === 0 && ((1 << (_la - 448)) & 3594144841) !== 0) || ((((_la - 488)) & ~0x1f) === 0 && ((1 << (_la - 488)) & 2193708085) !== 0) || ((((_la - 520)) & ~0x1f) === 0 && ((1 << (_la - 520)) & 894049895) !== 0) || ((((_la - 552)) & ~0x1f) === 0 && ((1 << (_la - 552)) & 1493201741) !== 0) || ((((_la - 588)) & ~0x1f) === 0 && ((1 << (_la - 588)) & 2185758933) !== 0) || ((((_la - 622)) & ~0x1f) === 0 && ((1 << (_la - 622)) & 160090191) !== 0) || ((((_la - 657)) & ~0x1f) === 0 && ((1 << (_la - 657)) & 2704563729) !== 0) || ((((_la - 689)) & ~0x1f) === 0 && ((1 << (_la - 689)) & 1136037901) !== 0) || ((((_la - 721)) & ~0x1f) === 0 && ((1 << (_la - 721)) & 1992100141) !== 0) || ((((_la - 760)) & ~0x1f) === 0 && ((1 << (_la - 760)) & 3105527857) !== 0) || ((((_la - 794)) & ~0x1f) === 0 && ((1 << (_la - 794)) & 2795472177) !== 0) || ((((_la - 829)) & ~0x1f) === 0 && ((1 << (_la - 829)) & 3529220103) !== 0) || ((((_la - 864)) & ~0x1f) === 0 && ((1 << (_la - 864)) & 18005) !== 0))) {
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
	}



	rawModifiers() {
	    let localctx = new RawModifiersContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, HisyeoWordParser.RULE_rawModifiers);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 20;
	        _la = this._input.LA(1);
	        if(!(((((_la - 10)) & ~0x1f) === 0 && ((1 << (_la - 10)) & 3221636177) !== 0) || ((((_la - 46)) & ~0x1f) === 0 && ((1 << (_la - 46)) & 1355169795) !== 0) || ((((_la - 81)) & ~0x1f) === 0 && ((1 << (_la - 81)) & 1308808385) !== 0) || ((((_la - 114)) & ~0x1f) === 0 && ((1 << (_la - 114)) & 2416395335) !== 0) || ((((_la - 148)) & ~0x1f) === 0 && ((1 << (_la - 148)) & 3349433397) !== 0) || ((((_la - 186)) & ~0x1f) === 0 && ((1 << (_la - 186)) & 3770207383) !== 0) || ((((_la - 219)) & ~0x1f) === 0 && ((1 << (_la - 219)) & 1686635585) !== 0) || ((((_la - 251)) & ~0x1f) === 0 && ((1 << (_la - 251)) & 808488173) !== 0) || ((((_la - 291)) & ~0x1f) === 0 && ((1 << (_la - 291)) & 2428544651) !== 0) || ((((_la - 324)) & ~0x1f) === 0 && ((1 << (_la - 324)) & 88618869) !== 0) || ((((_la - 356)) & ~0x1f) === 0 && ((1 << (_la - 356)) & 2824942721) !== 0) || ((((_la - 389)) & ~0x1f) === 0 && ((1 << (_la - 389)) & 2219847821) !== 0) || ((((_la - 426)) & ~0x1f) === 0 && ((1 << (_la - 426)) & 758383389) !== 0) || ((((_la - 460)) & ~0x1f) === 0 && ((1 << (_la - 460)) & 740299865) !== 0) || ((((_la - 503)) & ~0x1f) === 0 && ((1 << (_la - 503)) & 36735057) !== 0) || ((((_la - 535)) & ~0x1f) === 0 && ((1 << (_la - 535)) & 402723907) !== 0) || ((((_la - 567)) & ~0x1f) === 0 && ((1 << (_la - 567)) & 3225567455) !== 0) || ((((_la - 600)) & ~0x1f) === 0 && ((1 << (_la - 600)) & 2216153449) !== 0) || ((((_la - 632)) & ~0x1f) === 0 && ((1 << (_la - 632)) & 1101892873) !== 0) || ((((_la - 664)) & ~0x1f) === 0 && ((1 << (_la - 664)) & 2755170625) !== 0) || ((((_la - 697)) & ~0x1f) === 0 && ((1 << (_la - 697)) & 3258730575) !== 0) || ((((_la - 730)) & ~0x1f) === 0 && ((1 << (_la - 730)) & 2411987001) !== 0) || ((((_la - 767)) & ~0x1f) === 0 && ((1 << (_la - 767)) & 67734155) !== 0) || ((((_la - 800)) & ~0x1f) === 0 && ((1 << (_la - 800)) & 335642921) !== 0) || ((((_la - 832)) & ~0x1f) === 0 && ((1 << (_la - 832)) & 1152387975) !== 0) || ((((_la - 865)) & ~0x1f) === 0 && ((1 << (_la - 865)) & 3077) !== 0))) {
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
	}



	connector() {
	    let localctx = new ConnectorContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, HisyeoWordParser.RULE_connector);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 22;
	        _la = this._input.LA(1);
	        if(!(_la===56 || _la===112 || _la===604 || _la===835 || _la===863)) {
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
	}


}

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

class PostpositionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = HisyeoWordParser.RULE_postposition;
    }

	Ko() {
	    return this.getToken(HisyeoWordParser.Ko, 0);
	};

	Ci() {
	    return this.getToken(HisyeoWordParser.Ci, 0);
	};

	Ze() {
	    return this.getToken(HisyeoWordParser.Ze, 0);
	};

	Foxo() {
	    return this.getToken(HisyeoWordParser.Foxo, 0);
	};

	Lotfen() {
	    return this.getToken(HisyeoWordParser.Lotfen, 0);
	};

	Loicok() {
	    return this.getToken(HisyeoWordParser.Loicok, 0);
	};

	enterRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.enterPostposition(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.exitPostposition(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof HisyeoWordParserVisitor ) {
	        return visitor.visitPostposition(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class PronounContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = HisyeoWordParser.RULE_pronoun;
    }

	Ozuul() {
	    return this.getToken(HisyeoWordParser.Ozuul, 0);
	};

	Ono() {
	    return this.getToken(HisyeoWordParser.Ono, 0);
	};

	Ofo() {
	    return this.getToken(HisyeoWordParser.Ofo, 0);
	};

	Ulyo() {
	    return this.getToken(HisyeoWordParser.Ulyo, 0);
	};

	Cizi() {
	    return this.getToken(HisyeoWordParser.Cizi, 0);
	};

	Dizel() {
	    return this.getToken(HisyeoWordParser.Dizel, 0);
	};

	Zik() {
	    return this.getToken(HisyeoWordParser.Zik, 0);
	};

	Noyo() {
	    return this.getToken(HisyeoWordParser.Noyo, 0);
	};

	Ni() {
	    return this.getToken(HisyeoWordParser.Ni, 0);
	};

	Nio() {
	    return this.getToken(HisyeoWordParser.Nio, 0);
	};

	Nimu() {
	    return this.getToken(HisyeoWordParser.Nimu, 0);
	};

	Nus() {
	    return this.getToken(HisyeoWordParser.Nus, 0);
	};

	enterRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.enterPronoun(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.exitPronoun(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof HisyeoWordParserVisitor ) {
	        return visitor.visitPronoun(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class RawVerbsContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = HisyeoWordParser.RULE_rawVerbs;
    }

	Outo() {
	    return this.getToken(HisyeoWordParser.Outo, 0);
	};

	Okot() {
	    return this.getToken(HisyeoWordParser.Okot, 0);
	};

	Okulo() {
	    return this.getToken(HisyeoWordParser.Okulo, 0);
	};

	Ogolol() {
	    return this.getToken(HisyeoWordParser.Ogolol, 0);
	};

	Obulu() {
	    return this.getToken(HisyeoWordParser.Obulu, 0);
	};

	Onkonu() {
	    return this.getToken(HisyeoWordParser.Onkonu, 0);
	};

	Onkuol() {
	    return this.getToken(HisyeoWordParser.Onkuol, 0);
	};

	Oncemon() {
	    return this.getToken(HisyeoWordParser.Oncemon, 0);
	};

	Ondo() {
	    return this.getToken(HisyeoWordParser.Ondo, 0);
	};

	Oitun() {
	    return this.getToken(HisyeoWordParser.Oitun, 0);
	};

	Onton() {
	    return this.getToken(HisyeoWordParser.Onton, 0);
	};

	Isko() {
	    return this.getToken(HisyeoWordParser.Isko, 0);
	};

	Imon() {
	    return this.getToken(HisyeoWordParser.Imon, 0);
	};

	Icwon() {
	    return this.getToken(HisyeoWordParser.Icwon, 0);
	};

	Uskifo() {
	    return this.getToken(HisyeoWordParser.Uskifo, 0);
	};

	Unon() {
	    return this.getToken(HisyeoWordParser.Unon, 0);
	};

	Uslek() {
	    return this.getToken(HisyeoWordParser.Uslek, 0);
	};

	Unhilun() {
	    return this.getToken(HisyeoWordParser.Unhilun, 0);
	};

	Hobiyo() {
	    return this.getToken(HisyeoWordParser.Hobiyo, 0);
	};

	Hofo() {
	    return this.getToken(HisyeoWordParser.Hofo, 0);
	};

	Hodoku() {
	    return this.getToken(HisyeoWordParser.Hodoku, 0);
	};

	Hefin() {
	    return this.getToken(HisyeoWordParser.Hefin, 0);
	};

	Helgo() {
	    return this.getToken(HisyeoWordParser.Helgo, 0);
	};

	Huke() {
	    return this.getToken(HisyeoWordParser.Huke, 0);
	};

	Hukun() {
	    return this.getToken(HisyeoWordParser.Hukun, 0);
	};

	Husku() {
	    return this.getToken(HisyeoWordParser.Husku, 0);
	};

	Kontol() {
	    return this.getToken(HisyeoWordParser.Kontol, 0);
	};

	Koto() {
	    return this.getToken(HisyeoWordParser.Koto, 0);
	};

	Kos() {
	    return this.getToken(HisyeoWordParser.Kos, 0);
	};

	Koson() {
	    return this.getToken(HisyeoWordParser.Koson, 0);
	};

	Kontesto() {
	    return this.getToken(HisyeoWordParser.Kontesto, 0);
	};

	Kondodu() {
	    return this.getToken(HisyeoWordParser.Kondodu, 0);
	};

	Kelo() {
	    return this.getToken(HisyeoWordParser.Kelo, 0);
	};

	Kiso() {
	    return this.getToken(HisyeoWordParser.Kiso, 0);
	};

	Kududo() {
	    return this.getToken(HisyeoWordParser.Kududo, 0);
	};

	Gomi() {
	    return this.getToken(HisyeoWordParser.Gomi, 0);
	};

	Goniso() {
	    return this.getToken(HisyeoWordParser.Goniso, 0);
	};

	Golun() {
	    return this.getToken(HisyeoWordParser.Golun, 0);
	};

	Golo() {
	    return this.getToken(HisyeoWordParser.Golo, 0);
	};

	Gocidon() {
	    return this.getToken(HisyeoWordParser.Gocidon, 0);
	};

	Gufio() {
	    return this.getToken(HisyeoWordParser.Gufio, 0);
	};

	Guwolo() {
	    return this.getToken(HisyeoWordParser.Guwolo, 0);
	};

	Toswil() {
	    return this.getToken(HisyeoWordParser.Toswil, 0);
	};

	Touyen() {
	    return this.getToken(HisyeoWordParser.Touyen, 0);
	};

	Tenkin() {
	    return this.getToken(HisyeoWordParser.Tenkin, 0);
	};

	Tuluti() {
	    return this.getToken(HisyeoWordParser.Tuluti, 0);
	};

	Tuek() {
	    return this.getToken(HisyeoWordParser.Tuek, 0);
	};

	Tuu() {
	    return this.getToken(HisyeoWordParser.Tuu, 0);
	};

	Tulokon() {
	    return this.getToken(HisyeoWordParser.Tulokon, 0);
	};

	Conwebo() {
	    return this.getToken(HisyeoWordParser.Conwebo, 0);
	};

	Coufon() {
	    return this.getToken(HisyeoWordParser.Coufon, 0);
	};

	Cixin() {
	    return this.getToken(HisyeoWordParser.Cixin, 0);
	};

	Cifu() {
	    return this.getToken(HisyeoWordParser.Cifu, 0);
	};

	Cihun() {
	    return this.getToken(HisyeoWordParser.Cihun, 0);
	};

	Citse() {
	    return this.getToken(HisyeoWordParser.Citse, 0);
	};

	Cukto() {
	    return this.getToken(HisyeoWordParser.Cukto, 0);
	};

	Cinli() {
	    return this.getToken(HisyeoWordParser.Cinli, 0);
	};

	Cutne() {
	    return this.getToken(HisyeoWordParser.Cutne, 0);
	};

	Cuncion() {
	    return this.getToken(HisyeoWordParser.Cuncion, 0);
	};

	Cunliu() {
	    return this.getToken(HisyeoWordParser.Cunliu, 0);
	};

	Culono() {
	    return this.getToken(HisyeoWordParser.Culono, 0);
	};

	Cudo() {
	    return this.getToken(HisyeoWordParser.Cudo, 0);
	};

	Cufo() {
	    return this.getToken(HisyeoWordParser.Cufo, 0);
	};

	Cungo() {
	    return this.getToken(HisyeoWordParser.Cungo, 0);
	};

	Culosun() {
	    return this.getToken(HisyeoWordParser.Culosun, 0);
	};

	Socok() {
	    return this.getToken(HisyeoWordParser.Socok, 0);
	};

	Sobole() {
	    return this.getToken(HisyeoWordParser.Sobole, 0);
	};

	Somo() {
	    return this.getToken(HisyeoWordParser.Somo, 0);
	};

	Sobis() {
	    return this.getToken(HisyeoWordParser.Sobis, 0);
	};

	Solu() {
	    return this.getToken(HisyeoWordParser.Solu, 0);
	};

	Seloho() {
	    return this.getToken(HisyeoWordParser.Seloho, 0);
	};

	Sityo() {
	    return this.getToken(HisyeoWordParser.Sityo, 0);
	};

	Siufo() {
	    return this.getToken(HisyeoWordParser.Siufo, 0);
	};

	Suoxic() {
	    return this.getToken(HisyeoWordParser.Suoxic, 0);
	};

	Suko() {
	    return this.getToken(HisyeoWordParser.Suko, 0);
	};

	Xokulu() {
	    return this.getToken(HisyeoWordParser.Xokulu, 0);
	};

	Xobo() {
	    return this.getToken(HisyeoWordParser.Xobo, 0);
	};

	Xontun() {
	    return this.getToken(HisyeoWordParser.Xontun, 0);
	};

	Xefizec() {
	    return this.getToken(HisyeoWordParser.Xefizec, 0);
	};

	Xiufu() {
	    return this.getToken(HisyeoWordParser.Xiufu, 0);
	};

	Xiwon() {
	    return this.getToken(HisyeoWordParser.Xiwon, 0);
	};

	Xusten() {
	    return this.getToken(HisyeoWordParser.Xusten, 0);
	};

	Doho() {
	    return this.getToken(HisyeoWordParser.Doho, 0);
	};

	Doicel() {
	    return this.getToken(HisyeoWordParser.Doicel, 0);
	};

	Dokdogo() {
	    return this.getToken(HisyeoWordParser.Dokdogo, 0);
	};

	Doknu() {
	    return this.getToken(HisyeoWordParser.Doknu, 0);
	};

	Dodou() {
	    return this.getToken(HisyeoWordParser.Dodou, 0);
	};

	Dostoc() {
	    return this.getToken(HisyeoWordParser.Dostoc, 0);
	};

	Deko() {
	    return this.getToken(HisyeoWordParser.Deko, 0);
	};

	Denemek() {
	    return this.getToken(HisyeoWordParser.Denemek, 0);
	};

	Di() {
	    return this.getToken(HisyeoWordParser.Di, 0);
	};

	Diyonde() {
	    return this.getToken(HisyeoWordParser.Diyonde, 0);
	};

	Duuhon() {
	    return this.getToken(HisyeoWordParser.Duuhon, 0);
	};

	Dustu() {
	    return this.getToken(HisyeoWordParser.Dustu, 0);
	};

	Dungo() {
	    return this.getToken(HisyeoWordParser.Dungo, 0);
	};

	Dubono() {
	    return this.getToken(HisyeoWordParser.Dubono, 0);
	};

	Zohit() {
	    return this.getToken(HisyeoWordParser.Zohit, 0);
	};

	Zicou() {
	    return this.getToken(HisyeoWordParser.Zicou, 0);
	};

	Zuwobu() {
	    return this.getToken(HisyeoWordParser.Zuwobu, 0);
	};

	Zuto() {
	    return this.getToken(HisyeoWordParser.Zuto, 0);
	};

	Zuyi() {
	    return this.getToken(HisyeoWordParser.Zuyi, 0);
	};

	Boifon() {
	    return this.getToken(HisyeoWordParser.Boifon, 0);
	};

	Bokofoc() {
	    return this.getToken(HisyeoWordParser.Bokofoc, 0);
	};

	Bosol() {
	    return this.getToken(HisyeoWordParser.Bosol, 0);
	};

	Boklon() {
	    return this.getToken(HisyeoWordParser.Boklon, 0);
	};

	Betido() {
	    return this.getToken(HisyeoWordParser.Betido, 0);
	};

	Besol() {
	    return this.getToken(HisyeoWordParser.Besol, 0);
	};

	Belexu() {
	    return this.getToken(HisyeoWordParser.Belexu, 0);
	};

	Besnehot() {
	    return this.getToken(HisyeoWordParser.Besnehot, 0);
	};

	Beudo() {
	    return this.getToken(HisyeoWordParser.Beudo, 0);
	};

	Bemon() {
	    return this.getToken(HisyeoWordParser.Bemon, 0);
	};

	Biek() {
	    return this.getToken(HisyeoWordParser.Biek, 0);
	};

	Bucono() {
	    return this.getToken(HisyeoWordParser.Bucono, 0);
	};

	Buswen() {
	    return this.getToken(HisyeoWordParser.Buswen, 0);
	};

	Fohoso() {
	    return this.getToken(HisyeoWordParser.Fohoso, 0);
	};

	Folun() {
	    return this.getToken(HisyeoWordParser.Folun, 0);
	};

	Fisun() {
	    return this.getToken(HisyeoWordParser.Fisun, 0);
	};

	Fiyuxit() {
	    return this.getToken(HisyeoWordParser.Fiyuxit, 0);
	};

	Fizi() {
	    return this.getToken(HisyeoWordParser.Fizi, 0);
	};

	Fui() {
	    return this.getToken(HisyeoWordParser.Fui, 0);
	};

	Fulkoi() {
	    return this.getToken(HisyeoWordParser.Fulkoi, 0);
	};

	Futsun() {
	    return this.getToken(HisyeoWordParser.Futsun, 0);
	};

	Funbo() {
	    return this.getToken(HisyeoWordParser.Funbo, 0);
	};

	Mokon() {
	    return this.getToken(HisyeoWordParser.Mokon, 0);
	};

	Motsi() {
	    return this.getToken(HisyeoWordParser.Motsi, 0);
	};

	Monodo() {
	    return this.getToken(HisyeoWordParser.Monodo, 0);
	};

	Motsile() {
	    return this.getToken(HisyeoWordParser.Motsile, 0);
	};

	Moniso() {
	    return this.getToken(HisyeoWordParser.Moniso, 0);
	};

	Muncoti() {
	    return this.getToken(HisyeoWordParser.Muncoti, 0);
	};

	Nocido() {
	    return this.getToken(HisyeoWordParser.Nocido, 0);
	};

	Munyufo() {
	    return this.getToken(HisyeoWordParser.Munyufo, 0);
	};

	Niltugu() {
	    return this.getToken(HisyeoWordParser.Niltugu, 0);
	};

	Niwos() {
	    return this.getToken(HisyeoWordParser.Niwos, 0);
	};

	Wofok() {
	    return this.getToken(HisyeoWordParser.Wofok, 0);
	};

	Wedo() {
	    return this.getToken(HisyeoWordParser.Wedo, 0);
	};

	Weilun() {
	    return this.getToken(HisyeoWordParser.Weilun, 0);
	};

	Wekeso() {
	    return this.getToken(HisyeoWordParser.Wekeso, 0);
	};

	Wetodu() {
	    return this.getToken(HisyeoWordParser.Wetodu, 0);
	};

	Wetu() {
	    return this.getToken(HisyeoWordParser.Wetu, 0);
	};

	Weko() {
	    return this.getToken(HisyeoWordParser.Weko, 0);
	};

	Weloi() {
	    return this.getToken(HisyeoWordParser.Weloi, 0);
	};

	Wuitsi() {
	    return this.getToken(HisyeoWordParser.Wuitsi, 0);
	};

	Lobotol() {
	    return this.getToken(HisyeoWordParser.Lobotol, 0);
	};

	Lozic() {
	    return this.getToken(HisyeoWordParser.Lozic, 0);
	};

	Liun() {
	    return this.getToken(HisyeoWordParser.Liun, 0);
	};

	Liubit() {
	    return this.getToken(HisyeoWordParser.Liubit, 0);
	};

	Lufono() {
	    return this.getToken(HisyeoWordParser.Lufono, 0);
	};

	Lunsol() {
	    return this.getToken(HisyeoWordParser.Lunsol, 0);
	};

	Yosten() {
	    return this.getToken(HisyeoWordParser.Yosten, 0);
	};

	Yon() {
	    return this.getToken(HisyeoWordParser.Yon, 0);
	};

	Yundou() {
	    return this.getToken(HisyeoWordParser.Yundou, 0);
	};

	Yunlon() {
	    return this.getToken(HisyeoWordParser.Yunlon, 0);
	};

	enterRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.enterRawVerbs(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.exitRawVerbs(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof HisyeoWordParserVisitor ) {
	        return visitor.visitRawVerbs(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class RawNounsContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = HisyeoWordParser.RULE_rawNouns;
    }

	Oudi() {
	    return this.getToken(HisyeoWordParser.Oudi, 0);
	};

	Okoxu() {
	    return this.getToken(HisyeoWordParser.Okoxu, 0);
	};

	Oksun() {
	    return this.getToken(HisyeoWordParser.Oksun, 0);
	};

	Oklumun() {
	    return this.getToken(HisyeoWordParser.Oklumun, 0);
	};

	Ostok() {
	    return this.getToken(HisyeoWordParser.Ostok, 0);
	};

	Ocuo() {
	    return this.getToken(HisyeoWordParser.Ocuo, 0);
	};

	Oboki() {
	    return this.getToken(HisyeoWordParser.Oboki, 0);
	};

	Obo() {
	    return this.getToken(HisyeoWordParser.Obo, 0);
	};

	Ongolo() {
	    return this.getToken(HisyeoWordParser.Ongolo, 0);
	};

	Onfibi() {
	    return this.getToken(HisyeoWordParser.Onfibi, 0);
	};

	Onwoni() {
	    return this.getToken(HisyeoWordParser.Onwoni, 0);
	};

	Osti() {
	    return this.getToken(HisyeoWordParser.Osti, 0);
	};

	Ozil() {
	    return this.getToken(HisyeoWordParser.Ozil, 0);
	};

	Eloi() {
	    return this.getToken(HisyeoWordParser.Eloi, 0);
	};

	Eleke() {
	    return this.getToken(HisyeoWordParser.Eleke, 0);
	};

	Otsotot() {
	    return this.getToken(HisyeoWordParser.Otsotot, 0);
	};

	Etso() {
	    return this.getToken(HisyeoWordParser.Etso, 0);
	};

	Ebol() {
	    return this.getToken(HisyeoWordParser.Ebol, 0);
	};

	Enkomon() {
	    return this.getToken(HisyeoWordParser.Enkomon, 0);
	};

	Ohel() {
	    return this.getToken(HisyeoWordParser.Ohel, 0);
	};

	Itihos() {
	    return this.getToken(HisyeoWordParser.Itihos, 0);
	};

	Enbukun() {
	    return this.getToken(HisyeoWordParser.Enbukun, 0);
	};

	Istihol() {
	    return this.getToken(HisyeoWordParser.Istihol, 0);
	};

	Isibo() {
	    return this.getToken(HisyeoWordParser.Isibo, 0);
	};

	Isenso() {
	    return this.getToken(HisyeoWordParser.Isenso, 0);
	};

	Isbonxu() {
	    return this.getToken(HisyeoWordParser.Isbonxu, 0);
	};

	Ixolo() {
	    return this.getToken(HisyeoWordParser.Ixolo, 0);
	};

	Ibuwe() {
	    return this.getToken(HisyeoWordParser.Ibuwe, 0);
	};

	Ibole() {
	    return this.getToken(HisyeoWordParser.Ibole, 0);
	};

	Iciwu() {
	    return this.getToken(HisyeoWordParser.Iciwu, 0);
	};

	Ile() {
	    return this.getToken(HisyeoWordParser.Ile, 0);
	};

	Inboli() {
	    return this.getToken(HisyeoWordParser.Inboli, 0);
	};

	Umo() {
	    return this.getToken(HisyeoWordParser.Umo, 0);
	};

	Undofol() {
	    return this.getToken(HisyeoWordParser.Undofol, 0);
	};

	Unbu() {
	    return this.getToken(HisyeoWordParser.Unbu, 0);
	};

	Uyo() {
	    return this.getToken(HisyeoWordParser.Uyo, 0);
	};

	Ucumi() {
	    return this.getToken(HisyeoWordParser.Ucumi, 0);
	};

	Usmon() {
	    return this.getToken(HisyeoWordParser.Usmon, 0);
	};

	Usen() {
	    return this.getToken(HisyeoWordParser.Usen, 0);
	};

	Unfuno() {
	    return this.getToken(HisyeoWordParser.Unfuno, 0);
	};

	Ulonfu() {
	    return this.getToken(HisyeoWordParser.Ulonfu, 0);
	};

	Ulogun() {
	    return this.getToken(HisyeoWordParser.Ulogun, 0);
	};

	Ulzo() {
	    return this.getToken(HisyeoWordParser.Ulzo, 0);
	};

	Hokoli() {
	    return this.getToken(HisyeoWordParser.Hokoli, 0);
	};

	Hoxobe() {
	    return this.getToken(HisyeoWordParser.Hoxobe, 0);
	};

	Hosoun() {
	    return this.getToken(HisyeoWordParser.Hosoun, 0);
	};

	Hondon() {
	    return this.getToken(HisyeoWordParser.Hondon, 0);
	};

	Hoktun() {
	    return this.getToken(HisyeoWordParser.Hoktun, 0);
	};

	Honyo() {
	    return this.getToken(HisyeoWordParser.Honyo, 0);
	};

	Hofezi() {
	    return this.getToken(HisyeoWordParser.Hofezi, 0);
	};

	Holuk() {
	    return this.getToken(HisyeoWordParser.Holuk, 0);
	};

	Holmo() {
	    return this.getToken(HisyeoWordParser.Holmo, 0);
	};

	Henelo() {
	    return this.getToken(HisyeoWordParser.Henelo, 0);
	};

	Hitsu() {
	    return this.getToken(HisyeoWordParser.Hitsu, 0);
	};

	Hismo() {
	    return this.getToken(HisyeoWordParser.Hismo, 0);
	};

	Honcou() {
	    return this.getToken(HisyeoWordParser.Honcou, 0);
	};

	Hiskunco() {
	    return this.getToken(HisyeoWordParser.Hiskunco, 0);
	};

	Hunzidu() {
	    return this.getToken(HisyeoWordParser.Hunzidu, 0);
	};

	Hustun() {
	    return this.getToken(HisyeoWordParser.Hustun, 0);
	};

	Hunsuon() {
	    return this.getToken(HisyeoWordParser.Hunsuon, 0);
	};

	Hulodek() {
	    return this.getToken(HisyeoWordParser.Hulodek, 0);
	};

	Huwu() {
	    return this.getToken(HisyeoWordParser.Huwu, 0);
	};

	Hulu() {
	    return this.getToken(HisyeoWordParser.Hulu, 0);
	};

	Huwuncul() {
	    return this.getToken(HisyeoWordParser.Huwuncul, 0);
	};

	Kolowu() {
	    return this.getToken(HisyeoWordParser.Kolowu, 0);
	};

	Kokoku() {
	    return this.getToken(HisyeoWordParser.Kokoku, 0);
	};

	Kotfusu() {
	    return this.getToken(HisyeoWordParser.Kotfusu, 0);
	};

	Huzon() {
	    return this.getToken(HisyeoWordParser.Huzon, 0);
	};

	Kosmo() {
	    return this.getToken(HisyeoWordParser.Kosmo, 0);
	};

	Komu() {
	    return this.getToken(HisyeoWordParser.Komu, 0);
	};

	Kolmudul() {
	    return this.getToken(HisyeoWordParser.Kolmudul, 0);
	};

	Kistose() {
	    return this.getToken(HisyeoWordParser.Kistose, 0);
	};

	Kiungo() {
	    return this.getToken(HisyeoWordParser.Kiungo, 0);
	};

	Kisko() {
	    return this.getToken(HisyeoWordParser.Kisko, 0);
	};

	Kelos() {
	    return this.getToken(HisyeoWordParser.Kelos, 0);
	};

	Kino() {
	    return this.getToken(HisyeoWordParser.Kino, 0);
	};

	Kinyosel() {
	    return this.getToken(HisyeoWordParser.Kinyosel, 0);
	};

	Kukwon() {
	    return this.getToken(HisyeoWordParser.Kukwon, 0);
	};

	Kuunme() {
	    return this.getToken(HisyeoWordParser.Kuunme, 0);
	};

	Kuon() {
	    return this.getToken(HisyeoWordParser.Kuon, 0);
	};

	Kuocyo() {
	    return this.getToken(HisyeoWordParser.Kuocyo, 0);
	};

	Kuoxi() {
	    return this.getToken(HisyeoWordParser.Kuoxi, 0);
	};

	Kukmut() {
	    return this.getToken(HisyeoWordParser.Kukmut, 0);
	};

	Kusowi() {
	    return this.getToken(HisyeoWordParser.Kusowi, 0);
	};

	Kudu() {
	    return this.getToken(HisyeoWordParser.Kudu, 0);
	};

	Kunonti() {
	    return this.getToken(HisyeoWordParser.Kunonti, 0);
	};

	Kumun() {
	    return this.getToken(HisyeoWordParser.Kumun, 0);
	};

	Kunhiun() {
	    return this.getToken(HisyeoWordParser.Kunhiun, 0);
	};

	Kuncien() {
	    return this.getToken(HisyeoWordParser.Kuncien, 0);
	};

	Kunbi() {
	    return this.getToken(HisyeoWordParser.Kunbi, 0);
	};

	Kuldu() {
	    return this.getToken(HisyeoWordParser.Kuldu, 0);
	};

	Gos() {
	    return this.getToken(HisyeoWordParser.Gos, 0);
	};

	Kulunun() {
	    return this.getToken(HisyeoWordParser.Kulunun, 0);
	};

	Gongoxi() {
	    return this.getToken(HisyeoWordParser.Gongoxi, 0);
	};

	Gonbu() {
	    return this.getToken(HisyeoWordParser.Gonbu, 0);
	};

	Kungiyo() {
	    return this.getToken(HisyeoWordParser.Kungiyo, 0);
	};

	Goyu() {
	    return this.getToken(HisyeoWordParser.Goyu, 0);
	};

	Geko() {
	    return this.getToken(HisyeoWordParser.Geko, 0);
	};

	Gito() {
	    return this.getToken(HisyeoWordParser.Gito, 0);
	};

	Gisgul() {
	    return this.getToken(HisyeoWordParser.Gisgul, 0);
	};

	Gubuyo() {
	    return this.getToken(HisyeoWordParser.Gubuyo, 0);
	};

	Guexo() {
	    return this.getToken(HisyeoWordParser.Guexo, 0);
	};

	Gundole() {
	    return this.getToken(HisyeoWordParser.Gundole, 0);
	};

	Gufoxe() {
	    return this.getToken(HisyeoWordParser.Gufoxe, 0);
	};

	Gudolo() {
	    return this.getToken(HisyeoWordParser.Gudolo, 0);
	};

	Gueyu() {
	    return this.getToken(HisyeoWordParser.Gueyu, 0);
	};

	Gumi() {
	    return this.getToken(HisyeoWordParser.Gumi, 0);
	};

	Gulu() {
	    return this.getToken(HisyeoWordParser.Gulu, 0);
	};

	Tohilok() {
	    return this.getToken(HisyeoWordParser.Tohilok, 0);
	};

	Towe() {
	    return this.getToken(HisyeoWordParser.Towe, 0);
	};

	Tonbokcut() {
	    return this.getToken(HisyeoWordParser.Tonbokcut, 0);
	};

	Toliyo() {
	    return this.getToken(HisyeoWordParser.Toliyo, 0);
	};

	Tolen() {
	    return this.getToken(HisyeoWordParser.Tolen, 0);
	};

	Toliko() {
	    return this.getToken(HisyeoWordParser.Toliko, 0);
	};

	Tolxeto() {
	    return this.getToken(HisyeoWordParser.Tolxeto, 0);
	};

	Tomos() {
	    return this.getToken(HisyeoWordParser.Tomos, 0);
	};

	Toxutsi() {
	    return this.getToken(HisyeoWordParser.Toxutsi, 0);
	};

	Tetek() {
	    return this.getToken(HisyeoWordParser.Tetek, 0);
	};

	Titon() {
	    return this.getToken(HisyeoWordParser.Titon, 0);
	};

	Tixo() {
	    return this.getToken(HisyeoWordParser.Tixo, 0);
	};

	Timiok() {
	    return this.getToken(HisyeoWordParser.Timiok, 0);
	};

	Tubo() {
	    return this.getToken(HisyeoWordParser.Tubo, 0);
	};

	Tundu() {
	    return this.getToken(HisyeoWordParser.Tundu, 0);
	};

	Tulono() {
	    return this.getToken(HisyeoWordParser.Tulono, 0);
	};

	Cokwoli() {
	    return this.getToken(HisyeoWordParser.Cokwoli, 0);
	};

	Comen() {
	    return this.getToken(HisyeoWordParser.Comen, 0);
	};

	Conoi() {
	    return this.getToken(HisyeoWordParser.Conoi, 0);
	};

	Cocko() {
	    return this.getToken(HisyeoWordParser.Cocko, 0);
	};

	Ceo() {
	    return this.getToken(HisyeoWordParser.Ceo, 0);
	};

	Cen() {
	    return this.getToken(HisyeoWordParser.Cen, 0);
	};

	Cino() {
	    return this.getToken(HisyeoWordParser.Cino, 0);
	};

	Cingi() {
	    return this.getToken(HisyeoWordParser.Cingi, 0);
	};

	Ciwindi() {
	    return this.getToken(HisyeoWordParser.Ciwindi, 0);
	};

	Cikinil() {
	    return this.getToken(HisyeoWordParser.Cikinil, 0);
	};

	Cigilsu() {
	    return this.getToken(HisyeoWordParser.Cigilsu, 0);
	};

	Cibon() {
	    return this.getToken(HisyeoWordParser.Cibon, 0);
	};

	Cuskido() {
	    return this.getToken(HisyeoWordParser.Cuskido, 0);
	};

	Cuonwun() {
	    return this.getToken(HisyeoWordParser.Cuonwun, 0);
	};

	Cui() {
	    return this.getToken(HisyeoWordParser.Cui, 0);
	};

	Cundol() {
	    return this.getToken(HisyeoWordParser.Cundol, 0);
	};

	Culci() {
	    return this.getToken(HisyeoWordParser.Culci, 0);
	};

	Culul() {
	    return this.getToken(HisyeoWordParser.Culul, 0);
	};

	Sotnin() {
	    return this.getToken(HisyeoWordParser.Sotnin, 0);
	};

	Sokofu() {
	    return this.getToken(HisyeoWordParser.Sokofu, 0);
	};

	Soden() {
	    return this.getToken(HisyeoWordParser.Soden, 0);
	};

	Solilo() {
	    return this.getToken(HisyeoWordParser.Solilo, 0);
	};

	Sohouk() {
	    return this.getToken(HisyeoWordParser.Sohouk, 0);
	};

	Solwoc() {
	    return this.getToken(HisyeoWordParser.Solwoc, 0);
	};

	Sotun() {
	    return this.getToken(HisyeoWordParser.Sotun, 0);
	};

	Sobo() {
	    return this.getToken(HisyeoWordParser.Sobo, 0);
	};

	Senwic() {
	    return this.getToken(HisyeoWordParser.Senwic, 0);
	};

	Seki() {
	    return this.getToken(HisyeoWordParser.Seki, 0);
	};

	Sekiton() {
	    return this.getToken(HisyeoWordParser.Sekiton, 0);
	};

	Sedu() {
	    return this.getToken(HisyeoWordParser.Sedu, 0);
	};

	Sel() {
	    return this.getToken(HisyeoWordParser.Sel, 0);
	};

	Semoi() {
	    return this.getToken(HisyeoWordParser.Semoi, 0);
	};

	Siskin() {
	    return this.getToken(HisyeoWordParser.Siskin, 0);
	};

	Sinsi() {
	    return this.getToken(HisyeoWordParser.Sinsi, 0);
	};

	Sieto() {
	    return this.getToken(HisyeoWordParser.Sieto, 0);
	};

	Sikin() {
	    return this.getToken(HisyeoWordParser.Sikin, 0);
	};

	Sikot() {
	    return this.getToken(HisyeoWordParser.Sikot, 0);
	};

	Sintokmo() {
	    return this.getToken(HisyeoWordParser.Sintokmo, 0);
	};

	Suhot() {
	    return this.getToken(HisyeoWordParser.Suhot, 0);
	};

	Sukyunik() {
	    return this.getToken(HisyeoWordParser.Sukyunik, 0);
	};

	Sufoun() {
	    return this.getToken(HisyeoWordParser.Sufoun, 0);
	};

	Sundibot() {
	    return this.getToken(HisyeoWordParser.Sundibot, 0);
	};

	Sutuo() {
	    return this.getToken(HisyeoWordParser.Sutuo, 0);
	};

	Suson() {
	    return this.getToken(HisyeoWordParser.Suson, 0);
	};

	Xohofec() {
	    return this.getToken(HisyeoWordParser.Xohofec, 0);
	};

	Sunbidu() {
	    return this.getToken(HisyeoWordParser.Sunbidu, 0);
	};

	Xofo() {
	    return this.getToken(HisyeoWordParser.Xofo, 0);
	};

	Xolu() {
	    return this.getToken(HisyeoWordParser.Xolu, 0);
	};

	Xomutlo() {
	    return this.getToken(HisyeoWordParser.Xomutlo, 0);
	};

	Xifon() {
	    return this.getToken(HisyeoWordParser.Xifon, 0);
	};

	Xemetsen() {
	    return this.getToken(HisyeoWordParser.Xemetsen, 0);
	};

	Xingo() {
	    return this.getToken(HisyeoWordParser.Xingo, 0);
	};

	Xiulo() {
	    return this.getToken(HisyeoWordParser.Xiulo, 0);
	};

	Xixulko() {
	    return this.getToken(HisyeoWordParser.Xixulko, 0);
	};

	Ximu() {
	    return this.getToken(HisyeoWordParser.Ximu, 0);
	};

	Ximol() {
	    return this.getToken(HisyeoWordParser.Ximol, 0);
	};

	Xincuon() {
	    return this.getToken(HisyeoWordParser.Xincuon, 0);
	};

	Xuto() {
	    return this.getToken(HisyeoWordParser.Xuto, 0);
	};

	Xuk() {
	    return this.getToken(HisyeoWordParser.Xuk, 0);
	};

	Xuxok() {
	    return this.getToken(HisyeoWordParser.Xuxok, 0);
	};

	Doi() {
	    return this.getToken(HisyeoWordParser.Doi, 0);
	};

	Doinbi() {
	    return this.getToken(HisyeoWordParser.Doinbi, 0);
	};

	Docui() {
	    return this.getToken(HisyeoWordParser.Docui, 0);
	};

	Donuxin() {
	    return this.getToken(HisyeoWordParser.Donuxin, 0);
	};

	Donus() {
	    return this.getToken(HisyeoWordParser.Donus, 0);
	};

	Deku() {
	    return this.getToken(HisyeoWordParser.Deku, 0);
	};

	Detoi() {
	    return this.getToken(HisyeoWordParser.Detoi, 0);
	};

	Dibo() {
	    return this.getToken(HisyeoWordParser.Dibo, 0);
	};

	Dinci() {
	    return this.getToken(HisyeoWordParser.Dinci, 0);
	};

	Dinzou() {
	    return this.getToken(HisyeoWordParser.Dinzou, 0);
	};

	Dumoko() {
	    return this.getToken(HisyeoWordParser.Dumoko, 0);
	};

	Duuncit() {
	    return this.getToken(HisyeoWordParser.Duuncit, 0);
	};

	Duwoni() {
	    return this.getToken(HisyeoWordParser.Duwoni, 0);
	};

	Zoso() {
	    return this.getToken(HisyeoWordParser.Zoso, 0);
	};

	Zoston() {
	    return this.getToken(HisyeoWordParser.Zoston, 0);
	};

	Zomo() {
	    return this.getToken(HisyeoWordParser.Zomo, 0);
	};

	Zomi() {
	    return this.getToken(HisyeoWordParser.Zomi, 0);
	};

	Zonwul() {
	    return this.getToken(HisyeoWordParser.Zonwul, 0);
	};

	Zowo() {
	    return this.getToken(HisyeoWordParser.Zowo, 0);
	};

	Zoloni() {
	    return this.getToken(HisyeoWordParser.Zoloni, 0);
	};

	Zoli() {
	    return this.getToken(HisyeoWordParser.Zoli, 0);
	};

	Zohun() {
	    return this.getToken(HisyeoWordParser.Zohun, 0);
	};

	Zogoc() {
	    return this.getToken(HisyeoWordParser.Zogoc, 0);
	};

	Zesto() {
	    return this.getToken(HisyeoWordParser.Zesto, 0);
	};

	Zizime() {
	    return this.getToken(HisyeoWordParser.Zizime, 0);
	};

	Zinkon() {
	    return this.getToken(HisyeoWordParser.Zinkon, 0);
	};

	Zixitu() {
	    return this.getToken(HisyeoWordParser.Zixitu, 0);
	};

	Ziziyo() {
	    return this.getToken(HisyeoWordParser.Ziziyo, 0);
	};

	Zuko() {
	    return this.getToken(HisyeoWordParser.Zuko, 0);
	};

	Zusbot() {
	    return this.getToken(HisyeoWordParser.Zusbot, 0);
	};

	Zuhu() {
	    return this.getToken(HisyeoWordParser.Zuhu, 0);
	};

	Zungo() {
	    return this.getToken(HisyeoWordParser.Zungo, 0);
	};

	Zuntulu() {
	    return this.getToken(HisyeoWordParser.Zuntulu, 0);
	};

	Zunlo() {
	    return this.getToken(HisyeoWordParser.Zunlo, 0);
	};

	Boholon() {
	    return this.getToken(HisyeoWordParser.Boholon, 0);
	};

	Bogo() {
	    return this.getToken(HisyeoWordParser.Bogo, 0);
	};

	Bostofis() {
	    return this.getToken(HisyeoWordParser.Bostofis, 0);
	};

	Boxo() {
	    return this.getToken(HisyeoWordParser.Boxo, 0);
	};

	Boboun() {
	    return this.getToken(HisyeoWordParser.Boboun, 0);
	};

	Bolce() {
	    return this.getToken(HisyeoWordParser.Bolce, 0);
	};

	Bokbun() {
	    return this.getToken(HisyeoWordParser.Bokbun, 0);
	};

	Bolfele() {
	    return this.getToken(HisyeoWordParser.Bolfele, 0);
	};

	Bonti() {
	    return this.getToken(HisyeoWordParser.Bonti, 0);
	};

	Beiku() {
	    return this.getToken(HisyeoWordParser.Beiku, 0);
	};

	Belete() {
	    return this.getToken(HisyeoWordParser.Belete, 0);
	};

	Bitun() {
	    return this.getToken(HisyeoWordParser.Bitun, 0);
	};

	Binleo() {
	    return this.getToken(HisyeoWordParser.Binleo, 0);
	};

	Biomu() {
	    return this.getToken(HisyeoWordParser.Biomu, 0);
	};

	Bindu() {
	    return this.getToken(HisyeoWordParser.Bindu, 0);
	};

	Binton() {
	    return this.getToken(HisyeoWordParser.Binton, 0);
	};

	Buswelin() {
	    return this.getToken(HisyeoWordParser.Buswelin, 0);
	};

	Buyencok() {
	    return this.getToken(HisyeoWordParser.Buyencok, 0);
	};

	Budogo() {
	    return this.getToken(HisyeoWordParser.Budogo, 0);
	};

	Bumi() {
	    return this.getToken(HisyeoWordParser.Bumi, 0);
	};

	Buntut() {
	    return this.getToken(HisyeoWordParser.Buntut, 0);
	};

	Bunduki() {
	    return this.getToken(HisyeoWordParser.Bunduki, 0);
	};

	Bulusi() {
	    return this.getToken(HisyeoWordParser.Bulusi, 0);
	};

	Fout() {
	    return this.getToken(HisyeoWordParser.Fout, 0);
	};

	Fonxin() {
	    return this.getToken(HisyeoWordParser.Fonxin, 0);
	};

	Fonolon() {
	    return this.getToken(HisyeoWordParser.Fonolon, 0);
	};

	Folo() {
	    return this.getToken(HisyeoWordParser.Folo, 0);
	};

	Fohon() {
	    return this.getToken(HisyeoWordParser.Fohon, 0);
	};

	Fodoloc() {
	    return this.getToken(HisyeoWordParser.Fodoloc, 0);
	};

	Fecko() {
	    return this.getToken(HisyeoWordParser.Fecko, 0);
	};

	Fenuo() {
	    return this.getToken(HisyeoWordParser.Fenuo, 0);
	};

	Fikwun() {
	    return this.getToken(HisyeoWordParser.Fikwun, 0);
	};

	Filo() {
	    return this.getToken(HisyeoWordParser.Filo, 0);
	};

	Fun() {
	    return this.getToken(HisyeoWordParser.Fun, 0);
	};

	Fuus() {
	    return this.getToken(HisyeoWordParser.Fuus, 0);
	};

	Fukuxi() {
	    return this.getToken(HisyeoWordParser.Fukuxi, 0);
	};

	Fuongok() {
	    return this.getToken(HisyeoWordParser.Fuongok, 0);
	};

	Fuxubin() {
	    return this.getToken(HisyeoWordParser.Fuxubin, 0);
	};

	Motuo() {
	    return this.getToken(HisyeoWordParser.Motuo, 0);
	};

	Mocko() {
	    return this.getToken(HisyeoWordParser.Mocko, 0);
	};

	Funlok() {
	    return this.getToken(HisyeoWordParser.Funlok, 0);
	};

	Mozulis() {
	    return this.getToken(HisyeoWordParser.Mozulis, 0);
	};

	Mozun() {
	    return this.getToken(HisyeoWordParser.Mozun, 0);
	};

	Mongo() {
	    return this.getToken(HisyeoWordParser.Mongo, 0);
	};

	Mokofo() {
	    return this.getToken(HisyeoWordParser.Mokofo, 0);
	};

	Motowo() {
	    return this.getToken(HisyeoWordParser.Motowo, 0);
	};

	Moto() {
	    return this.getToken(HisyeoWordParser.Moto, 0);
	};

	Motifo() {
	    return this.getToken(HisyeoWordParser.Motifo, 0);
	};

	Menyuu() {
	    return this.getToken(HisyeoWordParser.Menyuu, 0);
	};

	Meloc() {
	    return this.getToken(HisyeoWordParser.Meloc, 0);
	};

	Minyo() {
	    return this.getToken(HisyeoWordParser.Minyo, 0);
	};

	Miebil() {
	    return this.getToken(HisyeoWordParser.Miebil, 0);
	};

	Miencok() {
	    return this.getToken(HisyeoWordParser.Miencok, 0);
	};

	Mikdol() {
	    return this.getToken(HisyeoWordParser.Mikdol, 0);
	};

	Mitmo() {
	    return this.getToken(HisyeoWordParser.Mitmo, 0);
	};

	Micin() {
	    return this.getToken(HisyeoWordParser.Micin, 0);
	};

	Mutyu() {
	    return this.getToken(HisyeoWordParser.Mutyu, 0);
	};

	Minyoto() {
	    return this.getToken(HisyeoWordParser.Minyoto, 0);
	};

	Muni() {
	    return this.getToken(HisyeoWordParser.Muni, 0);
	};

	Muesi() {
	    return this.getToken(HisyeoWordParser.Muesi, 0);
	};

	Mukonun() {
	    return this.getToken(HisyeoWordParser.Mukonun, 0);
	};

	Muhoyon() {
	    return this.getToken(HisyeoWordParser.Muhoyon, 0);
	};

	Noo() {
	    return this.getToken(HisyeoWordParser.Noo, 0);
	};

	Nouku() {
	    return this.getToken(HisyeoWordParser.Nouku, 0);
	};

	Noso() {
	    return this.getToken(HisyeoWordParser.Noso, 0);
	};

	Nodu() {
	    return this.getToken(HisyeoWordParser.Nodu, 0);
	};

	Nozi() {
	    return this.getToken(HisyeoWordParser.Nozi, 0);
	};

	Nomu() {
	    return this.getToken(HisyeoWordParser.Nomu, 0);
	};

	Non() {
	    return this.getToken(HisyeoWordParser.Non, 0);
	};

	Nonto() {
	    return this.getToken(HisyeoWordParser.Nonto, 0);
	};

	Noilu() {
	    return this.getToken(HisyeoWordParser.Noilu, 0);
	};

	Muxi() {
	    return this.getToken(HisyeoWordParser.Muxi, 0);
	};

	Neigin() {
	    return this.getToken(HisyeoWordParser.Neigin, 0);
	};

	Nec() {
	    return this.getToken(HisyeoWordParser.Nec, 0);
	};

	Nokso() {
	    return this.getToken(HisyeoWordParser.Nokso, 0);
	};

	Nicu() {
	    return this.getToken(HisyeoWordParser.Nicu, 0);
	};

	Nixin() {
	    return this.getToken(HisyeoWordParser.Nixin, 0);
	};

	Nilol() {
	    return this.getToken(HisyeoWordParser.Nilol, 0);
	};

	Nukulo() {
	    return this.getToken(HisyeoWordParser.Nukulo, 0);
	};

	Nucoto() {
	    return this.getToken(HisyeoWordParser.Nucoto, 0);
	};

	Numuno() {
	    return this.getToken(HisyeoWordParser.Numuno, 0);
	};

	Nuluhu() {
	    return this.getToken(HisyeoWordParser.Nuluhu, 0);
	};

	Wokto() {
	    return this.getToken(HisyeoWordParser.Wokto, 0);
	};

	Wobi() {
	    return this.getToken(HisyeoWordParser.Wobi, 0);
	};

	Wokut() {
	    return this.getToken(HisyeoWordParser.Wokut, 0);
	};

	Nuyo() {
	    return this.getToken(HisyeoWordParser.Nuyo, 0);
	};

	Woloko() {
	    return this.getToken(HisyeoWordParser.Woloko, 0);
	};

	Wowoe() {
	    return this.getToken(HisyeoWordParser.Wowoe, 0);
	};

	Woyu() {
	    return this.getToken(HisyeoWordParser.Woyu, 0);
	};

	Wolik() {
	    return this.getToken(HisyeoWordParser.Wolik, 0);
	};

	Wexon() {
	    return this.getToken(HisyeoWordParser.Wexon, 0);
	};

	Wikse() {
	    return this.getToken(HisyeoWordParser.Wikse, 0);
	};

	Wixonu() {
	    return this.getToken(HisyeoWordParser.Wixonu, 0);
	};

	Wik() {
	    return this.getToken(HisyeoWordParser.Wik, 0);
	};

	Wiluwo() {
	    return this.getToken(HisyeoWordParser.Wiluwo, 0);
	};

	Wuto() {
	    return this.getToken(HisyeoWordParser.Wuto, 0);
	};

	Wibolo() {
	    return this.getToken(HisyeoWordParser.Wibolo, 0);
	};

	Wulus() {
	    return this.getToken(HisyeoWordParser.Wulus, 0);
	};

	Wutun() {
	    return this.getToken(HisyeoWordParser.Wutun, 0);
	};

	Wuot() {
	    return this.getToken(HisyeoWordParser.Wuot, 0);
	};

	Lozido() {
	    return this.getToken(HisyeoWordParser.Lozido, 0);
	};

	Lozo() {
	    return this.getToken(HisyeoWordParser.Lozo, 0);
	};

	Lono() {
	    return this.getToken(HisyeoWordParser.Lono, 0);
	};

	Longi() {
	    return this.getToken(HisyeoWordParser.Longi, 0);
	};

	Lolu() {
	    return this.getToken(HisyeoWordParser.Lolu, 0);
	};

	Leknek() {
	    return this.getToken(HisyeoWordParser.Leknek, 0);
	};

	Lonkin() {
	    return this.getToken(HisyeoWordParser.Lonkin, 0);
	};

	Lexetko() {
	    return this.getToken(HisyeoWordParser.Lexetko, 0);
	};

	Lismu() {
	    return this.getToken(HisyeoWordParser.Lismu, 0);
	};

	Listo() {
	    return this.getToken(HisyeoWordParser.Listo, 0);
	};

	Limien() {
	    return this.getToken(HisyeoWordParser.Limien, 0);
	};

	Libu() {
	    return this.getToken(HisyeoWordParser.Libu, 0);
	};

	Luhu() {
	    return this.getToken(HisyeoWordParser.Luhu, 0);
	};

	Luok() {
	    return this.getToken(HisyeoWordParser.Luok, 0);
	};

	Luicu() {
	    return this.getToken(HisyeoWordParser.Luicu, 0);
	};

	Lucku() {
	    return this.getToken(HisyeoWordParser.Lucku, 0);
	};

	Yokuntik() {
	    return this.getToken(HisyeoWordParser.Yokuntik, 0);
	};

	Yogo() {
	    return this.getToken(HisyeoWordParser.Yogo, 0);
	};

	Yoskinyo() {
	    return this.getToken(HisyeoWordParser.Yoskinyo, 0);
	};

	Yoldun() {
	    return this.getToken(HisyeoWordParser.Yoldun, 0);
	};

	Youxin() {
	    return this.getToken(HisyeoWordParser.Youxin, 0);
	};

	Yocno() {
	    return this.getToken(HisyeoWordParser.Yocno, 0);
	};

	Yone() {
	    return this.getToken(HisyeoWordParser.Yone, 0);
	};

	Yinyunci() {
	    return this.getToken(HisyeoWordParser.Yinyunci, 0);
	};

	Yofuk() {
	    return this.getToken(HisyeoWordParser.Yofuk, 0);
	};

	Yukwoi() {
	    return this.getToken(HisyeoWordParser.Yukwoi, 0);
	};

	enterRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.enterRawNouns(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.exitRawNouns(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof HisyeoWordParserVisitor ) {
	        return visitor.visitRawNouns(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class RawModifiersContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = HisyeoWordParser.RULE_rawModifiers;
    }

	Oksios() {
	    return this.getToken(HisyeoWordParser.Oksios, 0);
	};

	Ogoge() {
	    return this.getToken(HisyeoWordParser.Ogoge, 0);
	};

	Osyen() {
	    return this.getToken(HisyeoWordParser.Osyen, 0);
	};

	Otos() {
	    return this.getToken(HisyeoWordParser.Otos, 0);
	};

	Obunyun() {
	    return this.getToken(HisyeoWordParser.Obunyun, 0);
	};

	Ofine() {
	    return this.getToken(HisyeoWordParser.Ofine, 0);
	};

	Omulto() {
	    return this.getToken(HisyeoWordParser.Omulto, 0);
	};

	Oltu() {
	    return this.getToken(HisyeoWordParser.Oltu, 0);
	};

	Osole() {
	    return this.getToken(HisyeoWordParser.Osole, 0);
	};

	Odon() {
	    return this.getToken(HisyeoWordParser.Odon, 0);
	};

	Obok() {
	    return this.getToken(HisyeoWordParser.Obok, 0);
	};

	Elentet() {
	    return this.getToken(HisyeoWordParser.Elentet, 0);
	};

	Efun() {
	    return this.getToken(HisyeoWordParser.Efun, 0);
	};

	Eme() {
	    return this.getToken(HisyeoWordParser.Eme, 0);
	};

	Eleo() {
	    return this.getToken(HisyeoWordParser.Eleo, 0);
	};

	Isbulyol() {
	    return this.getToken(HisyeoWordParser.Isbulyol, 0);
	};

	Infultin() {
	    return this.getToken(HisyeoWordParser.Infultin, 0);
	};

	Ibudu() {
	    return this.getToken(HisyeoWordParser.Ibudu, 0);
	};

	Iwote() {
	    return this.getToken(HisyeoWordParser.Iwote, 0);
	};

	Usundul() {
	    return this.getToken(HisyeoWordParser.Usundul, 0);
	};

	Ilxizuk() {
	    return this.getToken(HisyeoWordParser.Ilxizuk, 0);
	};

	Uklo() {
	    return this.getToken(HisyeoWordParser.Uklo, 0);
	};

	Ubenus() {
	    return this.getToken(HisyeoWordParser.Ubenus, 0);
	};

	Ubolni() {
	    return this.getToken(HisyeoWordParser.Ubolni, 0);
	};

	Ufulit() {
	    return this.getToken(HisyeoWordParser.Ufulit, 0);
	};

	Unbol() {
	    return this.getToken(HisyeoWordParser.Unbol, 0);
	};

	Utok() {
	    return this.getToken(HisyeoWordParser.Utok, 0);
	};

	Usowo() {
	    return this.getToken(HisyeoWordParser.Usowo, 0);
	};

	Umomi() {
	    return this.getToken(HisyeoWordParser.Umomi, 0);
	};

	Uncoi() {
	    return this.getToken(HisyeoWordParser.Uncoi, 0);
	};

	Unidu() {
	    return this.getToken(HisyeoWordParser.Unidu, 0);
	};

	Ulkefi() {
	    return this.getToken(HisyeoWordParser.Ulkefi, 0);
	};

	Hoos() {
	    return this.getToken(HisyeoWordParser.Hoos, 0);
	};

	Ulgukin() {
	    return this.getToken(HisyeoWordParser.Ulgukin, 0);
	};

	Hokuxi() {
	    return this.getToken(HisyeoWordParser.Hokuxi, 0);
	};

	Hokiki() {
	    return this.getToken(HisyeoWordParser.Hokiki, 0);
	};

	Hosin() {
	    return this.getToken(HisyeoWordParser.Hosin, 0);
	};

	Homus() {
	    return this.getToken(HisyeoWordParser.Homus, 0);
	};

	Hondot() {
	    return this.getToken(HisyeoWordParser.Hondot, 0);
	};

	Henonde() {
	    return this.getToken(HisyeoWordParser.Henonde, 0);
	};

	Hiklihos() {
	    return this.getToken(HisyeoWordParser.Hiklihos, 0);
	};

	Helxun() {
	    return this.getToken(HisyeoWordParser.Helxun, 0);
	};

	Hitnodet() {
	    return this.getToken(HisyeoWordParser.Hitnodet, 0);
	};

	Hiyoli() {
	    return this.getToken(HisyeoWordParser.Hiyoli, 0);
	};

	Hizon() {
	    return this.getToken(HisyeoWordParser.Hizon, 0);
	};

	Huunhu() {
	    return this.getToken(HisyeoWordParser.Huunhu, 0);
	};

	Huluko() {
	    return this.getToken(HisyeoWordParser.Huluko, 0);
	};

	Hunsik() {
	    return this.getToken(HisyeoWordParser.Hunsik, 0);
	};

	Hudul() {
	    return this.getToken(HisyeoWordParser.Hudul, 0);
	};

	Kotonhon() {
	    return this.getToken(HisyeoWordParser.Kotonhon, 0);
	};

	Kocko() {
	    return this.getToken(HisyeoWordParser.Kocko, 0);
	};

	Kotilmok() {
	    return this.getToken(HisyeoWordParser.Kotilmok, 0);
	};

	Kobut() {
	    return this.getToken(HisyeoWordParser.Kobut, 0);
	};

	Konxo() {
	    return this.getToken(HisyeoWordParser.Konxo, 0);
	};

	Konwo() {
	    return this.getToken(HisyeoWordParser.Konwo, 0);
	};

	Konbokbo() {
	    return this.getToken(HisyeoWordParser.Konbokbo, 0);
	};

	Kotikol() {
	    return this.getToken(HisyeoWordParser.Kotikol, 0);
	};

	Koxente() {
	    return this.getToken(HisyeoWordParser.Koxente, 0);
	};

	Kodus() {
	    return this.getToken(HisyeoWordParser.Kodus, 0);
	};

	Konen() {
	    return this.getToken(HisyeoWordParser.Konen, 0);
	};

	Kondonse() {
	    return this.getToken(HisyeoWordParser.Kondonse, 0);
	};

	Konyec() {
	    return this.getToken(HisyeoWordParser.Konyec, 0);
	};

	Keskin() {
	    return this.getToken(HisyeoWordParser.Keskin, 0);
	};

	Kexik() {
	    return this.getToken(HisyeoWordParser.Kexik, 0);
	};

	Kiluku() {
	    return this.getToken(HisyeoWordParser.Kiluku, 0);
	};

	Konbo() {
	    return this.getToken(HisyeoWordParser.Konbo, 0);
	};

	Kioso() {
	    return this.getToken(HisyeoWordParser.Kioso, 0);
	};

	Kikolo() {
	    return this.getToken(HisyeoWordParser.Kikolo, 0);
	};

	Kinoxi() {
	    return this.getToken(HisyeoWordParser.Kinoxi, 0);
	};

	Kildo() {
	    return this.getToken(HisyeoWordParser.Kildo, 0);
	};

	Kiyo() {
	    return this.getToken(HisyeoWordParser.Kiyo, 0);
	};

	Kutin() {
	    return this.getToken(HisyeoWordParser.Kutin, 0);
	};

	Kinlik() {
	    return this.getToken(HisyeoWordParser.Kinlik, 0);
	};

	Kuonlon() {
	    return this.getToken(HisyeoWordParser.Kuonlon, 0);
	};

	Kuzou() {
	    return this.getToken(HisyeoWordParser.Kuzou, 0);
	};

	Gosil() {
	    return this.getToken(HisyeoWordParser.Gosil, 0);
	};

	Kuyo() {
	    return this.getToken(HisyeoWordParser.Kuyo, 0);
	};

	Gonzil() {
	    return this.getToken(HisyeoWordParser.Gonzil, 0);
	};

	Golbinus() {
	    return this.getToken(HisyeoWordParser.Golbinus, 0);
	};

	Golfon() {
	    return this.getToken(HisyeoWordParser.Golfon, 0);
	};

	Go() {
	    return this.getToken(HisyeoWordParser.Go, 0);
	};

	Gonyumon() {
	    return this.getToken(HisyeoWordParser.Gonyumon, 0);
	};

	Goluo() {
	    return this.getToken(HisyeoWordParser.Goluo, 0);
	};

	Gowo() {
	    return this.getToken(HisyeoWordParser.Gowo, 0);
	};

	Gemolen() {
	    return this.getToken(HisyeoWordParser.Gemolen, 0);
	};

	Gelmis() {
	    return this.getToken(HisyeoWordParser.Gelmis, 0);
	};

	Gik() {
	    return this.getToken(HisyeoWordParser.Gik, 0);
	};

	Gion() {
	    return this.getToken(HisyeoWordParser.Gion, 0);
	};

	Gufis() {
	    return this.getToken(HisyeoWordParser.Gufis, 0);
	};

	Guso() {
	    return this.getToken(HisyeoWordParser.Guso, 0);
	};

	Gunokol() {
	    return this.getToken(HisyeoWordParser.Gunokol, 0);
	};

	Gulobi() {
	    return this.getToken(HisyeoWordParser.Gulobi, 0);
	};

	Totsi() {
	    return this.getToken(HisyeoWordParser.Totsi, 0);
	};

	Tocit() {
	    return this.getToken(HisyeoWordParser.Tocit, 0);
	};

	Toncoi() {
	    return this.getToken(HisyeoWordParser.Toncoi, 0);
	};

	Tonko() {
	    return this.getToken(HisyeoWordParser.Tonko, 0);
	};

	Tolki() {
	    return this.getToken(HisyeoWordParser.Tolki, 0);
	};

	Tigoyo() {
	    return this.getToken(HisyeoWordParser.Tigoyo, 0);
	};

	Tifulci() {
	    return this.getToken(HisyeoWordParser.Tifulci, 0);
	};

	Tiku() {
	    return this.getToken(HisyeoWordParser.Tiku, 0);
	};

	Tikel() {
	    return this.getToken(HisyeoWordParser.Tikel, 0);
	};

	Tulkolyun() {
	    return this.getToken(HisyeoWordParser.Tulkolyun, 0);
	};

	Tut() {
	    return this.getToken(HisyeoWordParser.Tut, 0);
	};

	Cok() {
	    return this.getToken(HisyeoWordParser.Cok, 0);
	};

	Cosni() {
	    return this.getToken(HisyeoWordParser.Cosni, 0);
	};

	Conzodo() {
	    return this.getToken(HisyeoWordParser.Conzodo, 0);
	};

	Colot() {
	    return this.getToken(HisyeoWordParser.Colot, 0);
	};

	Counton() {
	    return this.getToken(HisyeoWordParser.Counton, 0);
	};

	Cokyen() {
	    return this.getToken(HisyeoWordParser.Cokyen, 0);
	};

	Cot() {
	    return this.getToken(HisyeoWordParser.Cot, 0);
	};

	Comel() {
	    return this.getToken(HisyeoWordParser.Comel, 0);
	};

	Conkok() {
	    return this.getToken(HisyeoWordParser.Conkok, 0);
	};

	Centik() {
	    return this.getToken(HisyeoWordParser.Centik, 0);
	};

	Cenci() {
	    return this.getToken(HisyeoWordParser.Cenci, 0);
	};

	Cenbo() {
	    return this.getToken(HisyeoWordParser.Cenbo, 0);
	};

	Cifulo() {
	    return this.getToken(HisyeoWordParser.Cifulo, 0);
	};

	Cies() {
	    return this.getToken(HisyeoWordParser.Cies, 0);
	};

	Cienxin() {
	    return this.getToken(HisyeoWordParser.Cienxin, 0);
	};

	Cinobu() {
	    return this.getToken(HisyeoWordParser.Cinobu, 0);
	};

	Cinzon() {
	    return this.getToken(HisyeoWordParser.Cinzon, 0);
	};

	Cunyu() {
	    return this.getToken(HisyeoWordParser.Cunyu, 0);
	};

	Cuti() {
	    return this.getToken(HisyeoWordParser.Cuti, 0);
	};

	Cubu() {
	    return this.getToken(HisyeoWordParser.Cubu, 0);
	};

	Cuxien() {
	    return this.getToken(HisyeoWordParser.Cuxien, 0);
	};

	Cunfu() {
	    return this.getToken(HisyeoWordParser.Cunfu, 0);
	};

	Sohou() {
	    return this.getToken(HisyeoWordParser.Sohou, 0);
	};

	Sokol() {
	    return this.getToken(HisyeoWordParser.Sokol, 0);
	};

	Sodolun() {
	    return this.getToken(HisyeoWordParser.Sodolun, 0);
	};

	Sodilu() {
	    return this.getToken(HisyeoWordParser.Sodilu, 0);
	};

	Sobuni() {
	    return this.getToken(HisyeoWordParser.Sobuni, 0);
	};

	Sofin() {
	    return this.getToken(HisyeoWordParser.Sofin, 0);
	};

	Sonkon() {
	    return this.getToken(HisyeoWordParser.Sonkon, 0);
	};

	Sonti() {
	    return this.getToken(HisyeoWordParser.Sonti, 0);
	};

	Sonsus() {
	    return this.getToken(HisyeoWordParser.Sonsus, 0);
	};

	Soltustik() {
	    return this.getToken(HisyeoWordParser.Soltustik, 0);
	};

	Sondonos() {
	    return this.getToken(HisyeoWordParser.Sondonos, 0);
	};

	Selbo() {
	    return this.getToken(HisyeoWordParser.Selbo, 0);
	};

	Siokbi() {
	    return this.getToken(HisyeoWordParser.Siokbi, 0);
	};

	Senzo() {
	    return this.getToken(HisyeoWordParser.Senzo, 0);
	};

	Sinexis() {
	    return this.getToken(HisyeoWordParser.Sinexis, 0);
	};

	Sumon() {
	    return this.getToken(HisyeoWordParser.Sumon, 0);
	};

	Sunbulno() {
	    return this.getToken(HisyeoWordParser.Sunbulno, 0);
	};

	Sunyotni() {
	    return this.getToken(HisyeoWordParser.Sunyotni, 0);
	};

	Suit() {
	    return this.getToken(HisyeoWordParser.Suit, 0);
	};

	Xoinbo() {
	    return this.getToken(HisyeoWordParser.Xoinbo, 0);
	};

	Subol() {
	    return this.getToken(HisyeoWordParser.Subol, 0);
	};

	Xobek() {
	    return this.getToken(HisyeoWordParser.Xobek, 0);
	};

	Xonluk() {
	    return this.getToken(HisyeoWordParser.Xonluk, 0);
	};

	Xowose() {
	    return this.getToken(HisyeoWordParser.Xowose, 0);
	};

	Xolxili() {
	    return this.getToken(HisyeoWordParser.Xolxili, 0);
	};

	Xoboi() {
	    return this.getToken(HisyeoWordParser.Xoboi, 0);
	};

	Xon() {
	    return this.getToken(HisyeoWordParser.Xon, 0);
	};

	Xecinoc() {
	    return this.getToken(HisyeoWordParser.Xecinoc, 0);
	};

	Xentil() {
	    return this.getToken(HisyeoWordParser.Xentil, 0);
	};

	Xisu() {
	    return this.getToken(HisyeoWordParser.Xisu, 0);
	};

	Xiko() {
	    return this.getToken(HisyeoWordParser.Xiko, 0);
	};

	Xidetli() {
	    return this.getToken(HisyeoWordParser.Xidetli, 0);
	};

	Xulmindo() {
	    return this.getToken(HisyeoWordParser.Xulmindo, 0);
	};

	Xiyocu() {
	    return this.getToken(HisyeoWordParser.Xiyocu, 0);
	};

	Dohil() {
	    return this.getToken(HisyeoWordParser.Dohil, 0);
	};

	Dode() {
	    return this.getToken(HisyeoWordParser.Dode, 0);
	};

	Dondun() {
	    return this.getToken(HisyeoWordParser.Dondun, 0);
	};

	Dokcon() {
	    return this.getToken(HisyeoWordParser.Dokcon, 0);
	};

	Didozu() {
	    return this.getToken(HisyeoWordParser.Didozu, 0);
	};

	Dile() {
	    return this.getToken(HisyeoWordParser.Dile, 0);
	};

	Dukwelit() {
	    return this.getToken(HisyeoWordParser.Dukwelit, 0);
	};

	Dusul() {
	    return this.getToken(HisyeoWordParser.Dusul, 0);
	};

	Dundon() {
	    return this.getToken(HisyeoWordParser.Dundon, 0);
	};

	Zomuni() {
	    return this.getToken(HisyeoWordParser.Zomuni, 0);
	};

	Zonubi() {
	    return this.getToken(HisyeoWordParser.Zonubi, 0);
	};

	Zoi() {
	    return this.getToken(HisyeoWordParser.Zoi, 0);
	};

	Zelen() {
	    return this.getToken(HisyeoWordParser.Zelen, 0);
	};

	Zensi() {
	    return this.getToken(HisyeoWordParser.Zensi, 0);
	};

	Zigil() {
	    return this.getToken(HisyeoWordParser.Zigil, 0);
	};

	Ziwit() {
	    return this.getToken(HisyeoWordParser.Ziwit, 0);
	};

	Zingu() {
	    return this.getToken(HisyeoWordParser.Zingu, 0);
	};

	Zilyois() {
	    return this.getToken(HisyeoWordParser.Zilyois, 0);
	};

	Botyoto() {
	    return this.getToken(HisyeoWordParser.Botyoto, 0);
	};

	Botuk() {
	    return this.getToken(HisyeoWordParser.Botuk, 0);
	};

	Bodi() {
	    return this.getToken(HisyeoWordParser.Bodi, 0);
	};

	Bono() {
	    return this.getToken(HisyeoWordParser.Bono, 0);
	};

	Bomoge() {
	    return this.getToken(HisyeoWordParser.Bomoge, 0);
	};

	Bongosi() {
	    return this.getToken(HisyeoWordParser.Bongosi, 0);
	};

	Bonoxo() {
	    return this.getToken(HisyeoWordParser.Bonoxo, 0);
	};

	Bolute() {
	    return this.getToken(HisyeoWordParser.Bolute, 0);
	};

	Bolimot() {
	    return this.getToken(HisyeoWordParser.Bolimot, 0);
	};

	Boyok() {
	    return this.getToken(HisyeoWordParser.Boyok, 0);
	};

	Belisis() {
	    return this.getToken(HisyeoWordParser.Belisis, 0);
	};

	Besu() {
	    return this.getToken(HisyeoWordParser.Besu, 0);
	};

	Bilit() {
	    return this.getToken(HisyeoWordParser.Bilit, 0);
	};

	Bikonte() {
	    return this.getToken(HisyeoWordParser.Bikonte, 0);
	};

	Bicuon() {
	    return this.getToken(HisyeoWordParser.Bicuon, 0);
	};

	Bibok() {
	    return this.getToken(HisyeoWordParser.Bibok, 0);
	};

	Bisu() {
	    return this.getToken(HisyeoWordParser.Bisu, 0);
	};

	Binhun() {
	    return this.getToken(HisyeoWordParser.Binhun, 0);
	};

	Bilus() {
	    return this.getToken(HisyeoWordParser.Bilus, 0);
	};

	But() {
	    return this.getToken(HisyeoWordParser.But, 0);
	};

	Buku() {
	    return this.getToken(HisyeoWordParser.Buku, 0);
	};

	Bunxin() {
	    return this.getToken(HisyeoWordParser.Bunxin, 0);
	};

	Bundu() {
	    return this.getToken(HisyeoWordParser.Bundu, 0);
	};

	Bugot() {
	    return this.getToken(HisyeoWordParser.Bugot, 0);
	};

	Busin() {
	    return this.getToken(HisyeoWordParser.Busin, 0);
	};

	Buihi() {
	    return this.getToken(HisyeoWordParser.Buihi, 0);
	};

	Budiko() {
	    return this.getToken(HisyeoWordParser.Budiko, 0);
	};

	Bulo() {
	    return this.getToken(HisyeoWordParser.Bulo, 0);
	};

	Buslu() {
	    return this.getToken(HisyeoWordParser.Buslu, 0);
	};

	Fonfuk() {
	    return this.getToken(HisyeoWordParser.Fonfuk, 0);
	};

	Fonmot() {
	    return this.getToken(HisyeoWordParser.Fonmot, 0);
	};

	Fogicin() {
	    return this.getToken(HisyeoWordParser.Fogicin, 0);
	};

	Felkono() {
	    return this.getToken(HisyeoWordParser.Felkono, 0);
	};

	Folni() {
	    return this.getToken(HisyeoWordParser.Folni, 0);
	};

	Felcin() {
	    return this.getToken(HisyeoWordParser.Felcin, 0);
	};

	Fildonbun() {
	    return this.getToken(HisyeoWordParser.Fildonbun, 0);
	};

	Fiectu() {
	    return this.getToken(HisyeoWordParser.Fiectu, 0);
	};

	Fiki() {
	    return this.getToken(HisyeoWordParser.Fiki, 0);
	};

	Ficwo() {
	    return this.getToken(HisyeoWordParser.Ficwo, 0);
	};

	Fimosyos() {
	    return this.getToken(HisyeoWordParser.Fimosyos, 0);
	};

	Fitikos() {
	    return this.getToken(HisyeoWordParser.Fitikos, 0);
	};

	Funsut() {
	    return this.getToken(HisyeoWordParser.Funsut, 0);
	};

	Funlit() {
	    return this.getToken(HisyeoWordParser.Funlit, 0);
	};

	Funbetsi() {
	    return this.getToken(HisyeoWordParser.Funbetsi, 0);
	};

	Moskul() {
	    return this.getToken(HisyeoWordParser.Moskul, 0);
	};

	Moziko() {
	    return this.getToken(HisyeoWordParser.Moziko, 0);
	};

	Moxo() {
	    return this.getToken(HisyeoWordParser.Moxo, 0);
	};

	Momoki() {
	    return this.getToken(HisyeoWordParser.Momoki, 0);
	};

	Montuksol() {
	    return this.getToken(HisyeoWordParser.Montuksol, 0);
	};

	Mokwon() {
	    return this.getToken(HisyeoWordParser.Mokwon, 0);
	};

	Mocibo() {
	    return this.getToken(HisyeoWordParser.Mocibo, 0);
	};

	Mefus() {
	    return this.getToken(HisyeoWordParser.Mefus, 0);
	};

	Mofi() {
	    return this.getToken(HisyeoWordParser.Mofi, 0);
	};

	Metlios() {
	    return this.getToken(HisyeoWordParser.Metlios, 0);
	};

	Monbili() {
	    return this.getToken(HisyeoWordParser.Monbili, 0);
	};

	Meduson() {
	    return this.getToken(HisyeoWordParser.Meduson, 0);
	};

	Miou() {
	    return this.getToken(HisyeoWordParser.Miou, 0);
	};

	Mihuon() {
	    return this.getToken(HisyeoWordParser.Mihuon, 0);
	};

	Miteten() {
	    return this.getToken(HisyeoWordParser.Miteten, 0);
	};

	Mistu() {
	    return this.getToken(HisyeoWordParser.Mistu, 0);
	};

	Mile() {
	    return this.getToken(HisyeoWordParser.Mile, 0);
	};

	Muilo() {
	    return this.getToken(HisyeoWordParser.Muilo, 0);
	};

	Mixofo() {
	    return this.getToken(HisyeoWordParser.Mixofo, 0);
	};

	Muun() {
	    return this.getToken(HisyeoWordParser.Muun, 0);
	};

	Mukno() {
	    return this.getToken(HisyeoWordParser.Mukno, 0);
	};

	Mustokin() {
	    return this.getToken(HisyeoWordParser.Mustokin, 0);
	};

	Muncu() {
	    return this.getToken(HisyeoWordParser.Muncu, 0);
	};

	Mulu() {
	    return this.getToken(HisyeoWordParser.Mulu, 0);
	};

	Nokdo() {
	    return this.getToken(HisyeoWordParser.Nokdo, 0);
	};

	Mufeu() {
	    return this.getToken(HisyeoWordParser.Mufeu, 0);
	};

	No() {
	    return this.getToken(HisyeoWordParser.No, 0);
	};

	Nexe() {
	    return this.getToken(HisyeoWordParser.Nexe, 0);
	};

	Nebu() {
	    return this.getToken(HisyeoWordParser.Nebu, 0);
	};

	Nendol() {
	    return this.getToken(HisyeoWordParser.Nendol, 0);
	};

	Neos() {
	    return this.getToken(HisyeoWordParser.Neos, 0);
	};

	Nexodi() {
	    return this.getToken(HisyeoWordParser.Nexodi, 0);
	};

	Nelo() {
	    return this.getToken(HisyeoWordParser.Nelo, 0);
	};

	Nikful() {
	    return this.getToken(HisyeoWordParser.Nikful, 0);
	};

	Niok() {
	    return this.getToken(HisyeoWordParser.Niok, 0);
	};

	Niecni() {
	    return this.getToken(HisyeoWordParser.Niecni, 0);
	};

	Nungo() {
	    return this.getToken(HisyeoWordParser.Nungo, 0);
	};

	Nulto() {
	    return this.getToken(HisyeoWordParser.Nulto, 0);
	};

	Nubuso() {
	    return this.getToken(HisyeoWordParser.Nubuso, 0);
	};

	Nulun() {
	    return this.getToken(HisyeoWordParser.Nulun, 0);
	};

	Wohi() {
	    return this.getToken(HisyeoWordParser.Wohi, 0);
	};

	Wodino() {
	    return this.getToken(HisyeoWordParser.Wodino, 0);
	};

	Wonkuk() {
	    return this.getToken(HisyeoWordParser.Wonkuk, 0);
	};

	Welto() {
	    return this.getToken(HisyeoWordParser.Welto, 0);
	};

	Winit() {
	    return this.getToken(HisyeoWordParser.Winit, 0);
	};

	Wixes() {
	    return this.getToken(HisyeoWordParser.Wixes, 0);
	};

	Wuktomu() {
	    return this.getToken(HisyeoWordParser.Wuktomu, 0);
	};

	Wili() {
	    return this.getToken(HisyeoWordParser.Wili, 0);
	};

	Lohot() {
	    return this.getToken(HisyeoWordParser.Lohot, 0);
	};

	Losol() {
	    return this.getToken(HisyeoWordParser.Losol, 0);
	};

	Londuluk() {
	    return this.getToken(HisyeoWordParser.Londuluk, 0);
	};

	Loc() {
	    return this.getToken(HisyeoWordParser.Loc, 0);
	};

	Legefu() {
	    return this.getToken(HisyeoWordParser.Legefu, 0);
	};

	Lefotol() {
	    return this.getToken(HisyeoWordParser.Lefotol, 0);
	};

	Lionxin() {
	    return this.getToken(HisyeoWordParser.Lionxin, 0);
	};

	Liule() {
	    return this.getToken(HisyeoWordParser.Liule, 0);
	};

	Litiwe() {
	    return this.getToken(HisyeoWordParser.Litiwe, 0);
	};

	Lis() {
	    return this.getToken(HisyeoWordParser.Lis, 0);
	};

	Lito() {
	    return this.getToken(HisyeoWordParser.Lito, 0);
	};

	Luko() {
	    return this.getToken(HisyeoWordParser.Luko, 0);
	};

	Lucik() {
	    return this.getToken(HisyeoWordParser.Lucik, 0);
	};

	Lunti() {
	    return this.getToken(HisyeoWordParser.Lunti, 0);
	};

	Youmok() {
	    return this.getToken(HisyeoWordParser.Youmok, 0);
	};

	Yobe() {
	    return this.getToken(HisyeoWordParser.Yobe, 0);
	};

	Yonlus() {
	    return this.getToken(HisyeoWordParser.Yonlus, 0);
	};

	Youli() {
	    return this.getToken(HisyeoWordParser.Youli, 0);
	};

	Yumon() {
	    return this.getToken(HisyeoWordParser.Yumon, 0);
	};

	Yinsuk() {
	    return this.getToken(HisyeoWordParser.Yinsuk, 0);
	};

	enterRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.enterRawModifiers(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.exitRawModifiers(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof HisyeoWordParserVisitor ) {
	        return visitor.visitRawModifiers(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ConnectorContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = HisyeoWordParser.RULE_connector;
    }

	En() {
	    return this.getToken(HisyeoWordParser.En, 0);
	};

	Un() {
	    return this.getToken(HisyeoWordParser.Un, 0);
	};

	Bine() {
	    return this.getToken(HisyeoWordParser.Bine, 0);
	};

	Lekin() {
	    return this.getToken(HisyeoWordParser.Lekin, 0);
	};

	Yodo() {
	    return this.getToken(HisyeoWordParser.Yodo, 0);
	};

	enterRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.enterConnector(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof HisyeoWordParserListener ) {
	        listener.exitConnector(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof HisyeoWordParserVisitor ) {
	        return visitor.visitConnector(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




HisyeoWordParser.PostpositionContext = PostpositionContext; 
HisyeoWordParser.PronounContext = PronounContext; 
HisyeoWordParser.RawVerbsContext = RawVerbsContext; 
HisyeoWordParser.RawNounsContext = RawNounsContext; 
HisyeoWordParser.RawModifiersContext = RawModifiersContext; 
HisyeoWordParser.ConnectorContext = ConnectorContext; 
