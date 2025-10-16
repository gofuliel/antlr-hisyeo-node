// Generated from C:/Users/madca/IdeaProjects/antlr-hisyeo/grammar/HisyeoWordParser.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import HisyeoWordParserListener from './HisyeoWordParserListener.js';
import HisyeoWordParserVisitor from './HisyeoWordParserVisitor.js';

const serializedATN = [4,1,883,25,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,1,0,1,0,1,1,1,1,1,2,1,2,1,3,1,3,1,4,1,4,1,5,1,5,1,5,0,0,6,0,2,
4,6,8,10,0,6,6,0,179,179,353,353,538,538,638,638,826,826,828,828,12,0,25,
25,34,34,48,48,104,104,346,346,503,503,542,542,749,749,762,762,770,770,773,
773,785,785,120,0,10,11,13,13,17,17,29,29,33,33,35,37,40,40,55,55,76,76,
82,82,84,84,94,94,105,105,114,114,117,117,131,131,137,137,144,145,148,148,
158,160,180,180,184,184,187,188,195,196,202,202,215,215,224,224,245,245,
247,247,251,251,254,254,256,256,278,278,280,280,285,285,287,287,300,300,
315,316,320,321,329,329,331,331,343,343,345,345,355,355,359,359,361,361,
363,365,368,369,374,375,377,377,379,379,388,388,390,390,392,392,394,394,
403,403,409,409,417,417,423,423,436,436,442,442,445,447,461,461,465,465,
475,475,479,479,484,484,486,489,495,495,498,498,501,501,505,505,509,510,
519,521,531,531,547,547,554,554,557,557,560,561,579,579,581,582,587,587,
589,591,595,595,605,605,613,613,615,615,631,631,634,634,648,648,656,656,
658,658,662,663,667,667,669,669,677,678,684,684,686,686,698,698,700,700,
724,724,740,740,742,742,767,767,777,777,789,789,794,794,796,796,799,801,
805,805,810,811,822,822,831,831,840,841,851,851,854,854,865,865,875,875,
881,881,883,883,210,0,12,12,15,16,19,19,21,22,26,27,38,39,41,43,46,46,49,
49,59,59,61,61,63,63,66,66,69,71,75,75,77,77,79,79,81,81,83,83,86,87,90,
90,93,93,96,96,98,98,101,101,103,103,107,109,113,113,121,123,125,125,127,
127,129,130,133,133,138,139,141,143,147,147,150,151,153,153,155,155,161,
161,164,165,167,169,171,172,185,186,189,189,193,193,198,199,206,208,212,
212,214,214,217,218,225,227,230,232,234,241,243,244,248,248,250,250,259,
259,264,264,267,269,271,274,277,277,279,279,281,281,286,286,288,293,297,
297,299,299,301,301,311,314,319,319,322,322,324,325,327,327,335,335,339,
339,342,342,348,349,351,351,356,358,362,362,366,366,371,371,378,378,380,
380,383,386,397,399,401,402,407,408,410,412,414,414,416,416,420,422,425,
429,431,431,435,435,437,437,440,441,444,444,452,452,455,455,458,458,462,
463,466,466,469,469,471,473,477,478,480,480,482,483,492,492,494,494,496,
497,502,502,504,504,506,506,508,508,514,515,517,517,523,526,529,530,533,
536,541,541,543,543,546,546,548,548,550,550,552,553,556,556,558,559,562,
562,564,565,568,570,580,580,583,584,586,586,592,592,594,594,596,596,598,
599,603,603,611,611,614,614,617,617,623,623,626,629,632,632,637,637,640,
641,643,643,645,645,649,650,653,653,661,661,665,665,670,673,675,675,679,
679,681,682,685,685,690,690,692,693,695,696,705,705,708,708,710,711,713,
714,716,718,723,723,725,725,727,728,730,730,733,733,736,736,741,741,743,
746,748,748,750,751,753,755,764,764,768,769,775,776,779,779,781,781,783,
784,788,788,791,793,795,795,798,798,802,803,806,806,808,808,813,818,821,
821,823,824,827,827,829,829,833,835,846,846,848,850,852,853,855,855,858,
858,861,861,863,864,868,868,870,870,872,872,874,874,877,878,882,882,192,
0,14,14,18,18,20,20,24,24,28,28,31,32,44,45,50,51,64,64,67,68,72,73,78,78,
80,80,85,85,91,92,95,95,97,97,99,100,102,102,110,112,115,115,118,120,124,
124,128,128,132,132,134,136,146,146,149,149,152,152,154,154,156,157,162,
163,166,166,170,170,173,173,175,178,182,183,190,192,194,194,197,197,200,
201,204,205,209,211,213,213,219,221,223,223,229,229,233,233,242,242,246,
246,249,249,252,253,255,255,257,258,260,262,265,266,270,270,275,276,283,
284,295,296,298,298,302,302,304,305,308,308,310,310,317,318,323,323,326,
326,328,328,330,330,332,334,336,338,340,341,347,347,350,350,352,352,354,
354,360,360,367,367,370,370,372,373,376,376,381,382,387,387,389,389,391,
391,393,393,395,396,400,400,405,406,413,413,415,415,419,419,424,424,430,
430,432,434,438,439,448,448,450,451,454,454,456,457,459,459,464,464,467,
468,470,470,474,474,476,476,485,485,490,491,493,493,507,507,511,511,513,
513,518,518,522,522,527,528,532,532,539,540,545,545,549,549,551,551,555,
555,566,567,571,575,577,578,585,585,588,588,593,593,601,602,604,604,607,
607,609,610,612,612,616,616,618,622,624,624,630,630,635,636,639,639,644,
644,646,647,651,652,654,655,657,657,659,660,666,666,668,668,674,674,676,
676,680,680,683,683,687,689,694,694,697,697,699,699,701,704,707,707,712,
712,715,715,719,722,726,726,731,732,734,734,737,739,752,752,756,761,765,
765,771,772,774,774,778,778,780,780,782,782,786,787,790,790,797,797,804,
804,807,807,809,809,812,812,819,820,830,830,832,832,836,838,843,845,847,
847,856,857,859,859,862,862,866,866,869,869,871,871,879,880,5,0,60,60,116,
116,608,608,839,839,867,867,18,0,12,1,0,0,0,2,14,1,0,0,0,4,16,1,0,0,0,6,
18,1,0,0,0,8,20,1,0,0,0,10,22,1,0,0,0,12,13,7,0,0,0,13,1,1,0,0,0,14,15,7,
1,0,0,15,3,1,0,0,0,16,17,7,2,0,0,17,5,1,0,0,0,18,19,7,3,0,0,19,7,1,0,0,0,
20,21,7,4,0,0,21,9,1,0,0,0,22,23,7,5,0,0,23,11,1,0,0,0,0];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class HisyeoWordParser extends antlr4.Parser {

    static grammarFileName = "HisyeoWordParser.g4";
    static literalNames = [ null, null, null, "','", null, null, "'\\u00BF'", 
                            "'?'", null, null, "'o\\u00FBt\\u00F4'", "'ok\\u00FBlo'", 
                            "'o\\u00FBd\\u00EE'", "'ok\\u00F4t'", "'oks\\u00EE\\u00F4s'", 
                            "'oklumun'", "'oks\\u00FBn'", "'ogolol'", "'ogog\\u00EA'", 
                            "'oc\\u00FBo'", "'ot\\u00F4s'", "'okoxu'", "'ostok'", 
                            "'odigon'", "'osyen'", "'oz\\u00FBul'", "'obok\\u00EE'", 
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
                             "Period", "QuestionStart", "QuestionEnd", "QuotationStart", 
                             "QuotationEnd", "Outo", "Okulo", "Oudi", "Okot", 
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
	        if(!(_la===179 || _la===353 || _la===538 || _la===638 || _la===826 || _la===828)) {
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
	        if(!(((((_la - 25)) & ~0x1f) === 0 && ((1 << (_la - 25)) & 8389121) !== 0) || _la===104 || _la===346 || _la===503 || _la===542 || ((((_la - 749)) & ~0x1f) === 0 && ((1 << (_la - 749)) & 18882561) !== 0) || _la===785)) {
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
	        if(!(((((_la - 10)) & ~0x1f) === 0 && ((1 << (_la - 10)) & 1317535883) !== 0) || ((((_la - 55)) & ~0x1f) === 0 && ((1 << (_la - 55)) & 673185793) !== 0) || ((((_la - 94)) & ~0x1f) === 0 && ((1 << (_la - 94)) & 9439233) !== 0) || ((((_la - 131)) & ~0x1f) === 0 && ((1 << (_la - 131)) & 939679809) !== 0) || ((((_la - 180)) & ~0x1f) === 0 && ((1 << (_la - 180)) & 4293009) !== 0) || ((((_la - 215)) & ~0x1f) === 0 && ((1 << (_la - 215)) & 1073742337) !== 0) || ((((_la - 247)) & ~0x1f) === 0 && ((1 << (_la - 247)) & 2147484305) !== 0) || ((((_la - 280)) & ~0x1f) === 0 && ((1 << (_la - 280)) & 1048737) !== 0) || ((((_la - 315)) & ~0x1f) === 0 && ((1 << (_la - 315)) & 1342259299) !== 0) || ((((_la - 355)) & ~0x1f) === 0 && ((1 << (_la - 355)) & 22570833) !== 0) || ((((_la - 388)) & ~0x1f) === 0 && ((1 << (_la - 388)) & 539000917) !== 0) || ((((_la - 423)) & ~0x1f) === 0 && ((1 << (_la - 423)) & 29892609) !== 0) || ((((_la - 461)) & ~0x1f) === 0 && ((1 << (_la - 461)) & 511983633) !== 0) || ((((_la - 495)) & ~0x1f) === 0 && ((1 << (_la - 495)) & 117490761) !== 0) || ((((_la - 531)) & ~0x1f) === 0 && ((1 << (_la - 531)) & 1686175745) !== 0) || ((((_la - 579)) & ~0x1f) === 0 && ((1 << (_la - 579)) & 67181837) !== 0) || ((((_la - 613)) & ~0x1f) === 0 && ((1 << (_la - 613)) & 2359301) !== 0) || ((((_la - 648)) & ~0x1f) === 0 && ((1 << (_la - 648)) & 1613284609) !== 0) || ((((_la - 684)) & ~0x1f) === 0 && ((1 << (_la - 684)) & 81925) !== 0) || ((((_la - 724)) & ~0x1f) === 0 && ((1 << (_la - 724)) & 327681) !== 0) || ((((_la - 767)) & ~0x1f) === 0 && ((1 << (_la - 767)) & 675283969) !== 0) || ((((_la - 799)) & ~0x1f) === 0 && ((1 << (_la - 799)) & 8394823) !== 0) || ((((_la - 831)) & ~0x1f) === 0 && ((1 << (_la - 831)) & 9438721) !== 0) || ((((_la - 865)) & ~0x1f) === 0 && ((1 << (_la - 865)) & 328705) !== 0))) {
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
	        if(!(((((_la - 12)) & ~0x1f) === 0 && ((1 << (_la - 12)) & 3959473817) !== 0) || ((((_la - 46)) & ~0x1f) === 0 && ((1 << (_la - 46)) & 2744295433) !== 0) || ((((_la - 79)) & ~0x1f) === 0 && ((1 << (_la - 79)) & 1900693909) !== 0) || ((((_la - 113)) & ~0x1f) === 0 && ((1 << (_la - 113)) & 1980978945) !== 0) || ((((_la - 147)) & ~0x1f) === 0 && ((1 << (_la - 147)) & 58081625) !== 0) || ((((_la - 185)) & ~0x1f) === 0 && ((1 << (_la - 185)) & 685793555) !== 0) || ((((_la - 217)) & ~0x1f) === 0 && ((1 << (_la - 217)) & 2382292739) !== 0) || ((((_la - 250)) & ~0x1f) === 0 && ((1 << (_la - 250)) & 2850963969) !== 0) || ((((_la - 286)) & ~0x1f) === 0 && ((1 << (_la - 286)) & 503359741) !== 0) || ((((_la - 319)) & ~0x1f) === 0 && ((1 << (_la - 319)) & 1620115817) !== 0) || ((((_la - 351)) & ~0x1f) === 0 && ((1 << (_la - 351)) & 672172257) !== 0) || ((((_la - 383)) & ~0x1f) === 0 && ((1 << (_la - 383)) & 3138240527) !== 0) || ((((_la - 416)) & ~0x1f) === 0 && ((1 << (_la - 416)) & 321437297) !== 0) || ((((_la - 452)) & ~0x1f) === 0 && ((1 << (_la - 452)) & 3594144841) !== 0) || ((((_la - 492)) & ~0x1f) === 0 && ((1 << (_la - 492)) & 2193708085) !== 0) || ((((_la - 524)) & ~0x1f) === 0 && ((1 << (_la - 524)) & 894049895) !== 0) || ((((_la - 556)) & ~0x1f) === 0 && ((1 << (_la - 556)) & 1493201741) !== 0) || ((((_la - 592)) & ~0x1f) === 0 && ((1 << (_la - 592)) & 2185758933) !== 0) || ((((_la - 626)) & ~0x1f) === 0 && ((1 << (_la - 626)) & 160090191) !== 0) || ((((_la - 661)) & ~0x1f) === 0 && ((1 << (_la - 661)) & 2704563729) !== 0) || ((((_la - 693)) & ~0x1f) === 0 && ((1 << (_la - 693)) & 1136037901) !== 0) || ((((_la - 725)) & ~0x1f) === 0 && ((1 << (_la - 725)) & 1992100141) !== 0) || ((((_la - 764)) & ~0x1f) === 0 && ((1 << (_la - 764)) & 3105527857) !== 0) || ((((_la - 798)) & ~0x1f) === 0 && ((1 << (_la - 798)) & 2795472177) !== 0) || ((((_la - 833)) & ~0x1f) === 0 && ((1 << (_la - 833)) & 3529220103) !== 0) || ((((_la - 868)) & ~0x1f) === 0 && ((1 << (_la - 868)) & 18005) !== 0))) {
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
	        if(!(((((_la - 14)) & ~0x1f) === 0 && ((1 << (_la - 14)) & 3221636177) !== 0) || ((((_la - 50)) & ~0x1f) === 0 && ((1 << (_la - 50)) & 1355169795) !== 0) || ((((_la - 85)) & ~0x1f) === 0 && ((1 << (_la - 85)) & 1308808385) !== 0) || ((((_la - 118)) & ~0x1f) === 0 && ((1 << (_la - 118)) & 2416395335) !== 0) || ((((_la - 152)) & ~0x1f) === 0 && ((1 << (_la - 152)) & 3349433397) !== 0) || ((((_la - 190)) & ~0x1f) === 0 && ((1 << (_la - 190)) & 3770207383) !== 0) || ((((_la - 223)) & ~0x1f) === 0 && ((1 << (_la - 223)) & 1686635585) !== 0) || ((((_la - 255)) & ~0x1f) === 0 && ((1 << (_la - 255)) & 808488173) !== 0) || ((((_la - 295)) & ~0x1f) === 0 && ((1 << (_la - 295)) & 2428544651) !== 0) || ((((_la - 328)) & ~0x1f) === 0 && ((1 << (_la - 328)) & 88618869) !== 0) || ((((_la - 360)) & ~0x1f) === 0 && ((1 << (_la - 360)) & 2824942721) !== 0) || ((((_la - 393)) & ~0x1f) === 0 && ((1 << (_la - 393)) & 2219847821) !== 0) || ((((_la - 430)) & ~0x1f) === 0 && ((1 << (_la - 430)) & 758383389) !== 0) || ((((_la - 464)) & ~0x1f) === 0 && ((1 << (_la - 464)) & 740299865) !== 0) || ((((_la - 507)) & ~0x1f) === 0 && ((1 << (_la - 507)) & 36735057) !== 0) || ((((_la - 539)) & ~0x1f) === 0 && ((1 << (_la - 539)) & 402723907) !== 0) || ((((_la - 571)) & ~0x1f) === 0 && ((1 << (_la - 571)) & 3225567455) !== 0) || ((((_la - 604)) & ~0x1f) === 0 && ((1 << (_la - 604)) & 2216153449) !== 0) || ((((_la - 636)) & ~0x1f) === 0 && ((1 << (_la - 636)) & 1101892873) !== 0) || ((((_la - 668)) & ~0x1f) === 0 && ((1 << (_la - 668)) & 2755170625) !== 0) || ((((_la - 701)) & ~0x1f) === 0 && ((1 << (_la - 701)) & 3258730575) !== 0) || ((((_la - 734)) & ~0x1f) === 0 && ((1 << (_la - 734)) & 2411987001) !== 0) || ((((_la - 771)) & ~0x1f) === 0 && ((1 << (_la - 771)) & 67734155) !== 0) || ((((_la - 804)) & ~0x1f) === 0 && ((1 << (_la - 804)) & 335642921) !== 0) || ((((_la - 836)) & ~0x1f) === 0 && ((1 << (_la - 836)) & 1152387975) !== 0) || ((((_la - 869)) & ~0x1f) === 0 && ((1 << (_la - 869)) & 3077) !== 0))) {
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
	        if(!(_la===60 || _la===116 || _la===608 || _la===839 || _la===867)) {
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
HisyeoWordParser.QuestionStart = 6;
HisyeoWordParser.QuestionEnd = 7;
HisyeoWordParser.QuotationStart = 8;
HisyeoWordParser.QuotationEnd = 9;
HisyeoWordParser.Outo = 10;
HisyeoWordParser.Okulo = 11;
HisyeoWordParser.Oudi = 12;
HisyeoWordParser.Okot = 13;
HisyeoWordParser.Oksios = 14;
HisyeoWordParser.Oklumun = 15;
HisyeoWordParser.Oksun = 16;
HisyeoWordParser.Ogolol = 17;
HisyeoWordParser.Ogoge = 18;
HisyeoWordParser.Ocuo = 19;
HisyeoWordParser.Otos = 20;
HisyeoWordParser.Okoxu = 21;
HisyeoWordParser.Ostok = 22;
HisyeoWordParser.Odigon = 23;
HisyeoWordParser.Osyen = 24;
HisyeoWordParser.Ozuul = 25;
HisyeoWordParser.Oboki = 26;
HisyeoWordParser.Obo = 27;
HisyeoWordParser.Obunyun = 28;
HisyeoWordParser.Obulu = 29;
HisyeoWordParser.Ofek = 30;
HisyeoWordParser.Ofine = 31;
HisyeoWordParser.Omulto = 32;
HisyeoWordParser.Onkuol = 33;
HisyeoWordParser.Ono = 34;
HisyeoWordParser.Onkonu = 35;
HisyeoWordParser.Oncemon = 36;
HisyeoWordParser.Ondo = 37;
HisyeoWordParser.Ongolo = 38;
HisyeoWordParser.Ohel = 39;
HisyeoWordParser.Oitun = 40;
HisyeoWordParser.Onwoni = 41;
HisyeoWordParser.Otsotot = 42;
HisyeoWordParser.Onfibi = 43;
HisyeoWordParser.Osole = 44;
HisyeoWordParser.Oltu = 45;
HisyeoWordParser.Osti = 46;
HisyeoWordParser.Oldis = 47;
HisyeoWordParser.Ofo = 48;
HisyeoWordParser.Ozil = 49;
HisyeoWordParser.Odon = 50;
HisyeoWordParser.Obok = 51;
HisyeoWordParser.Oni = 52;
HisyeoWordParser.Et = 53;
HisyeoWordParser.Eson = 54;
HisyeoWordParser.Onton = 55;
HisyeoWordParser.Onsu = 56;
HisyeoWordParser.Eswen = 57;
HisyeoWordParser.Ole = 58;
HisyeoWordParser.Eloi = 59;
HisyeoWordParser.En = 60;
HisyeoWordParser.Eleke = 61;
HisyeoWordParser.Eo = 62;
HisyeoWordParser.Etso = 63;
HisyeoWordParser.Elentet = 64;
HisyeoWordParser.Elfu = 65;
HisyeoWordParser.Ebol = 66;
HisyeoWordParser.Eme = 67;
HisyeoWordParser.Efun = 68;
HisyeoWordParser.Itihos = 69;
HisyeoWordParser.Enbukun = 70;
HisyeoWordParser.Enkomon = 71;
HisyeoWordParser.Eleo = 72;
HisyeoWordParser.Isbulyol = 73;
HisyeoWordParser.Eto = 74;
HisyeoWordParser.Iciwu = 75;
HisyeoWordParser.Icwon = 76;
HisyeoWordParser.Istihol = 77;
HisyeoWordParser.Iwote = 78;
HisyeoWordParser.Isenso = 79;
HisyeoWordParser.Infultin = 80;
HisyeoWordParser.Isbonxu = 81;
HisyeoWordParser.Isko = 82;
HisyeoWordParser.Ixolo = 83;
HisyeoWordParser.Imon = 84;
HisyeoWordParser.Ibudu = 85;
HisyeoWordParser.Isibo = 86;
HisyeoWordParser.Ibuwe = 87;
HisyeoWordParser.Ilik = 88;
HisyeoWordParser.In = 89;
HisyeoWordParser.Ibole = 90;
HisyeoWordParser.Uklo = 91;
HisyeoWordParser.Usundul = 92;
HisyeoWordParser.Inboli = 93;
HisyeoWordParser.Uskifo = 94;
HisyeoWordParser.Ubolni = 95;
HisyeoWordParser.Ile = 96;
HisyeoWordParser.Ilxizuk = 97;
HisyeoWordParser.Umo = 98;
HisyeoWordParser.Ubenus = 99;
HisyeoWordParser.Ufulit = 100;
HisyeoWordParser.Undofol = 101;
HisyeoWordParser.Unbol = 102;
HisyeoWordParser.Uyo = 103;
HisyeoWordParser.Ulyo = 104;
HisyeoWordParser.Unon = 105;
HisyeoWordParser.U = 106;
HisyeoWordParser.Unbu = 107;
HisyeoWordParser.Usen = 108;
HisyeoWordParser.Ucumi = 109;
HisyeoWordParser.Usowo = 110;
HisyeoWordParser.Utok = 111;
HisyeoWordParser.Umomi = 112;
HisyeoWordParser.Usmon = 113;
HisyeoWordParser.Uslek = 114;
HisyeoWordParser.Unidu = 115;
HisyeoWordParser.Un = 116;
HisyeoWordParser.Unhilun = 117;
HisyeoWordParser.Uncoi = 118;
HisyeoWordParser.Ulkefi = 119;
HisyeoWordParser.Ulgukin = 120;
HisyeoWordParser.Ulonfu = 121;
HisyeoWordParser.Ulogun = 122;
HisyeoWordParser.Unfuno = 123;
HisyeoWordParser.Hokiki = 124;
HisyeoWordParser.Ulzo = 125;
HisyeoWordParser.Hoi = 126;
HisyeoWordParser.Hokoli = 127;
HisyeoWordParser.Hokuxi = 128;
HisyeoWordParser.Hosoun = 129;
HisyeoWordParser.Hoxobe = 130;
HisyeoWordParser.Hobiyo = 131;
HisyeoWordParser.Homus = 132;
HisyeoWordParser.Hondon = 133;
HisyeoWordParser.Hoos = 134;
HisyeoWordParser.Hosin = 135;
HisyeoWordParser.Hondot = 136;
HisyeoWordParser.Hofo = 137;
HisyeoWordParser.Hoktun = 138;
HisyeoWordParser.Hofezi = 139;
HisyeoWordParser.Hon = 140;
HisyeoWordParser.Honcou = 141;
HisyeoWordParser.Holuk = 142;
HisyeoWordParser.Holmo = 143;
HisyeoWordParser.Hodoku = 144;
HisyeoWordParser.Hefin = 145;
HisyeoWordParser.Henonde = 146;
HisyeoWordParser.Honyo = 147;
HisyeoWordParser.Helgo = 148;
HisyeoWordParser.Helxun = 149;
HisyeoWordParser.Henelo = 150;
HisyeoWordParser.Hitsu = 151;
HisyeoWordParser.Hitnodet = 152;
HisyeoWordParser.Hismo = 153;
HisyeoWordParser.Hizon = 154;
HisyeoWordParser.Hunzidu = 155;
HisyeoWordParser.Huluko = 156;
HisyeoWordParser.Huunhu = 157;
HisyeoWordParser.Huke = 158;
HisyeoWordParser.Hukun = 159;
HisyeoWordParser.Husku = 160;
HisyeoWordParser.Hustun = 161;
HisyeoWordParser.Hudul = 162;
HisyeoWordParser.Hunsik = 163;
HisyeoWordParser.Huzon = 164;
HisyeoWordParser.Hunsuon = 165;
HisyeoWordParser.Hiyoli = 166;
HisyeoWordParser.Huwuncul = 167;
HisyeoWordParser.Huwu = 168;
HisyeoWordParser.Hiskunco = 169;
HisyeoWordParser.Hiklihos = 170;
HisyeoWordParser.Hulodek = 171;
HisyeoWordParser.Hulu = 172;
HisyeoWordParser.Kocko = 173;
HisyeoWordParser.Kon = 174;
HisyeoWordParser.Kotilmok = 175;
HisyeoWordParser.Kobut = 176;
HisyeoWordParser.Kotonhon = 177;
HisyeoWordParser.Konxo = 178;
HisyeoWordParser.Ko = 179;
HisyeoWordParser.Kontol = 180;
HisyeoWordParser.Koi = 181;
HisyeoWordParser.Konbokbo = 182;
HisyeoWordParser.Konwo = 183;
HisyeoWordParser.Koto = 184;
HisyeoWordParser.Kolowu = 185;
HisyeoWordParser.Kokoku = 186;
HisyeoWordParser.Kos = 187;
HisyeoWordParser.Koson = 188;
HisyeoWordParser.Kotfusu = 189;
HisyeoWordParser.Koxente = 190;
HisyeoWordParser.Kotikol = 191;
HisyeoWordParser.Konen = 192;
HisyeoWordParser.Komu = 193;
HisyeoWordParser.Kodus = 194;
HisyeoWordParser.Kondodu = 195;
HisyeoWordParser.Kontesto = 196;
HisyeoWordParser.Kondonse = 197;
HisyeoWordParser.Kolmudul = 198;
HisyeoWordParser.Kosmo = 199;
HisyeoWordParser.Konyec = 200;
HisyeoWordParser.Konbo = 201;
HisyeoWordParser.Kelo = 202;
HisyeoWordParser.Ke = 203;
HisyeoWordParser.Keskin = 204;
HisyeoWordParser.Kexik = 205;
HisyeoWordParser.Kelos = 206;
HisyeoWordParser.Kiungo = 207;
HisyeoWordParser.Kistose = 208;
HisyeoWordParser.Kikolo = 209;
HisyeoWordParser.Kioso = 210;
HisyeoWordParser.Kiluku = 211;
HisyeoWordParser.Kisko = 212;
HisyeoWordParser.Kinoxi = 213;
HisyeoWordParser.Kino = 214;
HisyeoWordParser.Kiso = 215;
HisyeoWordParser.Kinse = 216;
HisyeoWordParser.Kuunme = 217;
HisyeoWordParser.Kinyosel = 218;
HisyeoWordParser.Kinlik = 219;
HisyeoWordParser.Kildo = 220;
HisyeoWordParser.Kiyo = 221;
HisyeoWordParser.Kut = 222;
HisyeoWordParser.Kutin = 223;
HisyeoWordParser.Kududo = 224;
HisyeoWordParser.Kukwon = 225;
HisyeoWordParser.Kuon = 226;
HisyeoWordParser.Kuocyo = 227;
HisyeoWordParser.Kuu = 228;
HisyeoWordParser.Kuonlon = 229;
HisyeoWordParser.Kukmut = 230;
HisyeoWordParser.Kusowi = 231;
HisyeoWordParser.Kunonti = 232;
HisyeoWordParser.Kuzou = 233;
HisyeoWordParser.Kudu = 234;
HisyeoWordParser.Kumun = 235;
HisyeoWordParser.Kuoxi = 236;
HisyeoWordParser.Kunhiun = 237;
HisyeoWordParser.Kuncien = 238;
HisyeoWordParser.Kungiyo = 239;
HisyeoWordParser.Kunbi = 240;
HisyeoWordParser.Kuldu = 241;
HisyeoWordParser.Gosil = 242;
HisyeoWordParser.Gos = 243;
HisyeoWordParser.Kulunun = 244;
HisyeoWordParser.Gomi = 245;
HisyeoWordParser.Kuyo = 246;
HisyeoWordParser.Goniso = 247;
HisyeoWordParser.Gonbu = 248;
HisyeoWordParser.Gonzil = 249;
HisyeoWordParser.Gongoxi = 250;
HisyeoWordParser.Golo = 251;
HisyeoWordParser.Golfon = 252;
HisyeoWordParser.Golbinus = 253;
HisyeoWordParser.Golun = 254;
HisyeoWordParser.Go = 255;
HisyeoWordParser.Gocidon = 256;
HisyeoWordParser.Gonyumon = 257;
HisyeoWordParser.Gowo = 258;
HisyeoWordParser.Goyu = 259;
HisyeoWordParser.Gemolen = 260;
HisyeoWordParser.Goluo = 261;
HisyeoWordParser.Gelmis = 262;
HisyeoWordParser.Gitno = 263;
HisyeoWordParser.Geko = 264;
HisyeoWordParser.Gion = 265;
HisyeoWordParser.Gik = 266;
HisyeoWordParser.Gito = 267;
HisyeoWordParser.Gubuyo = 268;
HisyeoWordParser.Gisgul = 269;
HisyeoWordParser.Gufis = 270;
HisyeoWordParser.Gueyu = 271;
HisyeoWordParser.Guexo = 272;
HisyeoWordParser.Gundole = 273;
HisyeoWordParser.Gudolo = 274;
HisyeoWordParser.Guso = 275;
HisyeoWordParser.Gunokol = 276;
HisyeoWordParser.Gumi = 277;
HisyeoWordParser.Guwolo = 278;
HisyeoWordParser.Gufoxe = 279;
HisyeoWordParser.Gufio = 280;
HisyeoWordParser.Gulu = 281;
HisyeoWordParser.Tou = 282;
HisyeoWordParser.Gulobi = 283;
HisyeoWordParser.Totsi = 284;
HisyeoWordParser.Touyen = 285;
HisyeoWordParser.Tohilok = 286;
HisyeoWordParser.Toswil = 287;
HisyeoWordParser.Toliyo = 288;
HisyeoWordParser.Towe = 289;
HisyeoWordParser.Tonbokcut = 290;
HisyeoWordParser.Tolen = 291;
HisyeoWordParser.Toliko = 292;
HisyeoWordParser.Tolxeto = 293;
HisyeoWordParser.To = 294;
HisyeoWordParser.Tocit = 295;
HisyeoWordParser.Toncoi = 296;
HisyeoWordParser.Tomos = 297;
HisyeoWordParser.Tolki = 298;
HisyeoWordParser.Toxutsi = 299;
HisyeoWordParser.Tenkin = 300;
HisyeoWordParser.Tetek = 301;
HisyeoWordParser.Tigoyo = 302;
HisyeoWordParser.Telo = 303;
HisyeoWordParser.Tifulci = 304;
HisyeoWordParser.Tonko = 305;
HisyeoWordParser.Tiu = 306;
HisyeoWordParser.Til = 307;
HisyeoWordParser.Tiku = 308;
HisyeoWordParser.Tukwos = 309;
HisyeoWordParser.Tikel = 310;
HisyeoWordParser.Tixo = 311;
HisyeoWordParser.Tubo = 312;
HisyeoWordParser.Titon = 313;
HisyeoWordParser.Timiok = 314;
HisyeoWordParser.Tuluti = 315;
HisyeoWordParser.Tuek = 316;
HisyeoWordParser.Tulkolyun = 317;
HisyeoWordParser.Tut = 318;
HisyeoWordParser.Tundu = 319;
HisyeoWordParser.Tuu = 320;
HisyeoWordParser.Tulokon = 321;
HisyeoWordParser.Tulono = 322;
HisyeoWordParser.Cok = 323;
HisyeoWordParser.Comen = 324;
HisyeoWordParser.Cokwoli = 325;
HisyeoWordParser.Cokyen = 326;
HisyeoWordParser.Conoi = 327;
HisyeoWordParser.Cosni = 328;
HisyeoWordParser.Conwebo = 329;
HisyeoWordParser.Colot = 330;
HisyeoWordParser.Coufon = 331;
HisyeoWordParser.Conzodo = 332;
HisyeoWordParser.Cot = 333;
HisyeoWordParser.Counton = 334;
HisyeoWordParser.Cocko = 335;
HisyeoWordParser.Comel = 336;
HisyeoWordParser.Conkok = 337;
HisyeoWordParser.Centik = 338;
HisyeoWordParser.Ceo = 339;
HisyeoWordParser.Cenci = 340;
HisyeoWordParser.Cenbo = 341;
HisyeoWordParser.Cen = 342;
HisyeoWordParser.Cixin = 343;
HisyeoWordParser.Cihou = 344;
HisyeoWordParser.Cifu = 345;
HisyeoWordParser.Cizi = 346;
HisyeoWordParser.Cifulo = 347;
HisyeoWordParser.Cino = 348;
HisyeoWordParser.Cingi = 349;
HisyeoWordParser.Cinobu = 350;
HisyeoWordParser.Ciwindi = 351;
HisyeoWordParser.Cies = 352;
HisyeoWordParser.Ci = 353;
HisyeoWordParser.Cienxin = 354;
HisyeoWordParser.Cihun = 355;
HisyeoWordParser.Cikinil = 356;
HisyeoWordParser.Cibon = 357;
HisyeoWordParser.Cigilsu = 358;
HisyeoWordParser.Citse = 359;
HisyeoWordParser.Cinzon = 360;
HisyeoWordParser.Cinli = 361;
HisyeoWordParser.Cuskido = 362;
HisyeoWordParser.Cukto = 363;
HisyeoWordParser.Cunliu = 364;
HisyeoWordParser.Cuncion = 365;
HisyeoWordParser.Cuonwun = 366;
HisyeoWordParser.Cunyu = 367;
HisyeoWordParser.Cutne = 368;
HisyeoWordParser.Culono = 369;
HisyeoWordParser.Cuti = 370;
HisyeoWordParser.Cui = 371;
HisyeoWordParser.Cubu = 372;
HisyeoWordParser.Cuxien = 373;
HisyeoWordParser.Cudo = 374;
HisyeoWordParser.Cufo = 375;
HisyeoWordParser.Cunfu = 376;
HisyeoWordParser.Cungo = 377;
HisyeoWordParser.Cundol = 378;
HisyeoWordParser.Culosun = 379;
HisyeoWordParser.Sokofu = 380;
HisyeoWordParser.Sohou = 381;
HisyeoWordParser.Sokol = 382;
HisyeoWordParser.Culci = 383;
HisyeoWordParser.Sotnin = 384;
HisyeoWordParser.Culul = 385;
HisyeoWordParser.Soden = 386;
HisyeoWordParser.Sodolun = 387;
HisyeoWordParser.Socok = 388;
HisyeoWordParser.Sodilu = 389;
HisyeoWordParser.Sobole = 390;
HisyeoWordParser.Sobuni = 391;
HisyeoWordParser.Sobis = 392;
HisyeoWordParser.Sonkon = 393;
HisyeoWordParser.Somo = 394;
HisyeoWordParser.Sofin = 395;
HisyeoWordParser.Sonti = 396;
HisyeoWordParser.Solilo = 397;
HisyeoWordParser.Solwoc = 398;
HisyeoWordParser.Sotun = 399;
HisyeoWordParser.Sonsus = 400;
HisyeoWordParser.Sohouk = 401;
HisyeoWordParser.Sobo = 402;
HisyeoWordParser.Solu = 403;
HisyeoWordParser.Ses = 404;
HisyeoWordParser.Sondonos = 405;
HisyeoWordParser.Soltustik = 406;
HisyeoWordParser.Senwic = 407;
HisyeoWordParser.Seki = 408;
HisyeoWordParser.Seloho = 409;
HisyeoWordParser.Sedu = 410;
HisyeoWordParser.Semoi = 411;
HisyeoWordParser.Sekiton = 412;
HisyeoWordParser.Selbo = 413;
HisyeoWordParser.Siskin = 414;
HisyeoWordParser.Senzo = 415;
HisyeoWordParser.Sel = 416;
HisyeoWordParser.Sityo = 417;
HisyeoWordParser.Si = 418;
HisyeoWordParser.Siokbi = 419;
HisyeoWordParser.Sieto = 420;
HisyeoWordParser.Sinsi = 421;
HisyeoWordParser.Sikot = 422;
HisyeoWordParser.Siufo = 423;
HisyeoWordParser.Sinexis = 424;
HisyeoWordParser.Sintokmo = 425;
HisyeoWordParser.Sikin = 426;
HisyeoWordParser.Suhot = 427;
HisyeoWordParser.Sukyunik = 428;
HisyeoWordParser.Sufoun = 429;
HisyeoWordParser.Sumon = 430;
HisyeoWordParser.Sundibot = 431;
HisyeoWordParser.Sunbulno = 432;
HisyeoWordParser.Sunyotni = 433;
HisyeoWordParser.Suit = 434;
HisyeoWordParser.Sutuo = 435;
HisyeoWordParser.Suoxic = 436;
HisyeoWordParser.Suson = 437;
HisyeoWordParser.Xoinbo = 438;
HisyeoWordParser.Subol = 439;
HisyeoWordParser.Xohofec = 440;
HisyeoWordParser.Sunbidu = 441;
HisyeoWordParser.Suko = 442;
HisyeoWordParser.Sun = 443;
HisyeoWordParser.Xofo = 444;
HisyeoWordParser.Xokulu = 445;
HisyeoWordParser.Xobo = 446;
HisyeoWordParser.Xontun = 447;
HisyeoWordParser.Xobek = 448;
HisyeoWordParser.Xokon = 449;
HisyeoWordParser.Xonluk = 450;
HisyeoWordParser.Xoboi = 451;
HisyeoWordParser.Xomutlo = 452;
HisyeoWordParser.Xe = 453;
HisyeoWordParser.Xowose = 454;
HisyeoWordParser.Xolu = 455;
HisyeoWordParser.Xecinoc = 456;
HisyeoWordParser.Xolxili = 457;
HisyeoWordParser.Xemetsen = 458;
HisyeoWordParser.Xon = 459;
HisyeoWordParser.Xeti = 460;
HisyeoWordParser.Xefizec = 461;
HisyeoWordParser.Xingo = 462;
HisyeoWordParser.Xifon = 463;
HisyeoWordParser.Xentil = 464;
HisyeoWordParser.Xiufu = 465;
HisyeoWordParser.Xiulo = 466;
HisyeoWordParser.Xiko = 467;
HisyeoWordParser.Xidetli = 468;
HisyeoWordParser.Xixulko = 469;
HisyeoWordParser.Xisu = 470;
HisyeoWordParser.Ximol = 471;
HisyeoWordParser.Xincuon = 472;
HisyeoWordParser.Ximu = 473;
HisyeoWordParser.Xulmindo = 474;
HisyeoWordParser.Xiwon = 475;
HisyeoWordParser.Xiyocu = 476;
HisyeoWordParser.Xuto = 477;
HisyeoWordParser.Xuk = 478;
HisyeoWordParser.Xusten = 479;
HisyeoWordParser.Doi = 480;
HisyeoWordParser.Xunyu = 481;
HisyeoWordParser.Xuxok = 482;
HisyeoWordParser.Doinbi = 483;
HisyeoWordParser.Doho = 484;
HisyeoWordParser.Dohil = 485;
HisyeoWordParser.Doicel = 486;
HisyeoWordParser.Dokdogo = 487;
HisyeoWordParser.Dodou = 488;
HisyeoWordParser.Doknu = 489;
HisyeoWordParser.Dondun = 490;
HisyeoWordParser.Dokcon = 491;
HisyeoWordParser.Donus = 492;
HisyeoWordParser.Dode = 493;
HisyeoWordParser.Docui = 494;
HisyeoWordParser.Dostoc = 495;
HisyeoWordParser.Donuxin = 496;
HisyeoWordParser.Deku = 497;
HisyeoWordParser.Deko = 498;
HisyeoWordParser.Des = 499;
HisyeoWordParser.Den = 500;
HisyeoWordParser.Di = 501;
HisyeoWordParser.Dibo = 502;
HisyeoWordParser.Dizel = 503;
HisyeoWordParser.Detoi = 504;
HisyeoWordParser.Denemek = 505;
HisyeoWordParser.Dinci = 506;
HisyeoWordParser.Didozu = 507;
HisyeoWordParser.Dinzou = 508;
HisyeoWordParser.Diyonde = 509;
HisyeoWordParser.Duuhon = 510;
HisyeoWordParser.Dile = 511;
HisyeoWordParser.Dus = 512;
HisyeoWordParser.Dukwelit = 513;
HisyeoWordParser.Dumoko = 514;
HisyeoWordParser.Duwoni = 515;
HisyeoWordParser.Dui = 516;
HisyeoWordParser.Duuncit = 517;
HisyeoWordParser.Dusul = 518;
HisyeoWordParser.Dubono = 519;
HisyeoWordParser.Dustu = 520;
HisyeoWordParser.Dungo = 521;
HisyeoWordParser.Dundon = 522;
HisyeoWordParser.Zoso = 523;
HisyeoWordParser.Zomo = 524;
HisyeoWordParser.Zoston = 525;
HisyeoWordParser.Zomi = 526;
HisyeoWordParser.Zonubi = 527;
HisyeoWordParser.Zomuni = 528;
HisyeoWordParser.Zonwul = 529;
HisyeoWordParser.Zowo = 530;
HisyeoWordParser.Zohit = 531;
HisyeoWordParser.Zoi = 532;
HisyeoWordParser.Zoloni = 533;
HisyeoWordParser.Zohun = 534;
HisyeoWordParser.Zoli = 535;
HisyeoWordParser.Zogoc = 536;
HisyeoWordParser.Zotesto = 537;
HisyeoWordParser.Ze = 538;
HisyeoWordParser.Zelen = 539;
HisyeoWordParser.Zensi = 540;
HisyeoWordParser.Zesto = 541;
HisyeoWordParser.Zik = 542;
HisyeoWordParser.Zizime = 543;
HisyeoWordParser.Ziyon = 544;
HisyeoWordParser.Zigil = 545;
HisyeoWordParser.Zinkon = 546;
HisyeoWordParser.Zicou = 547;
HisyeoWordParser.Zixitu = 548;
HisyeoWordParser.Zingu = 549;
HisyeoWordParser.Ziziyo = 550;
HisyeoWordParser.Ziwit = 551;
HisyeoWordParser.Zuko = 552;
HisyeoWordParser.Zusbot = 553;
HisyeoWordParser.Zuwobu = 554;
HisyeoWordParser.Zilyois = 555;
HisyeoWordParser.Zungo = 556;
HisyeoWordParser.Zuto = 557;
HisyeoWordParser.Zuntulu = 558;
HisyeoWordParser.Zuhu = 559;
HisyeoWordParser.Zuyi = 560;
HisyeoWordParser.Boifon = 561;
HisyeoWordParser.Zunlo = 562;
HisyeoWordParser.Boit = 563;
HisyeoWordParser.Boholon = 564;
HisyeoWordParser.Bogo = 565;
HisyeoWordParser.Botuk = 566;
HisyeoWordParser.Bodi = 567;
HisyeoWordParser.Bostofis = 568;
HisyeoWordParser.Boxo = 569;
HisyeoWordParser.Boboun = 570;
HisyeoWordParser.Bono = 571;
HisyeoWordParser.Botyoto = 572;
HisyeoWordParser.Bonoxo = 573;
HisyeoWordParser.Bolimot = 574;
HisyeoWordParser.Bongosi = 575;
HisyeoWordParser.Bole = 576;
HisyeoWordParser.Boyok = 577;
HisyeoWordParser.Bomoge = 578;
HisyeoWordParser.Bokofoc = 579;
HisyeoWordParser.Bolce = 580;
HisyeoWordParser.Boklon = 581;
HisyeoWordParser.Bosol = 582;
HisyeoWordParser.Bonti = 583;
HisyeoWordParser.Bokbun = 584;
HisyeoWordParser.Bolute = 585;
HisyeoWordParser.Bolfele = 586;
HisyeoWordParser.Betido = 587;
HisyeoWordParser.Belisis = 588;
HisyeoWordParser.Besol = 589;
HisyeoWordParser.Belexu = 590;
HisyeoWordParser.Beudo = 591;
HisyeoWordParser.Beiku = 592;
HisyeoWordParser.Besu = 593;
HisyeoWordParser.Belete = 594;
HisyeoWordParser.Besnehot = 595;
HisyeoWordParser.Bindu = 596;
HisyeoWordParser.Bi = 597;
HisyeoWordParser.Binleo = 598;
HisyeoWordParser.Bitun = 599;
HisyeoWordParser.Bioli = 600;
HisyeoWordParser.Bilit = 601;
HisyeoWordParser.Bikonte = 602;
HisyeoWordParser.Biomu = 603;
HisyeoWordParser.Bicuon = 604;
HisyeoWordParser.Biek = 605;
HisyeoWordParser.Bit = 606;
HisyeoWordParser.Bisu = 607;
HisyeoWordParser.Bine = 608;
HisyeoWordParser.Bibok = 609;
HisyeoWordParser.Binhun = 610;
HisyeoWordParser.Binton = 611;
HisyeoWordParser.Buku = 612;
HisyeoWordParser.Bucono = 613;
HisyeoWordParser.Buswelin = 614;
HisyeoWordParser.Buswen = 615;
HisyeoWordParser.Bunxin = 616;
HisyeoWordParser.Buyencok = 617;
HisyeoWordParser.Bundu = 618;
HisyeoWordParser.Bugot = 619;
HisyeoWordParser.Buihi = 620;
HisyeoWordParser.Busin = 621;
HisyeoWordParser.Buslu = 622;
HisyeoWordParser.Budogo = 623;
HisyeoWordParser.Budiko = 624;
HisyeoWordParser.Buzok = 625;
HisyeoWordParser.Bumi = 626;
HisyeoWordParser.Buntut = 627;
HisyeoWordParser.Bunduki = 628;
HisyeoWordParser.Fout = 629;
HisyeoWordParser.Bulo = 630;
HisyeoWordParser.Fohoso = 631;
HisyeoWordParser.Bulusi = 632;
HisyeoWordParser.Fos = 633;
HisyeoWordParser.Bemon = 634;
HisyeoWordParser.Bilus = 635;
HisyeoWordParser.But = 636;
HisyeoWordParser.Fonolon = 637;
HisyeoWordParser.Foxo = 638;
HisyeoWordParser.Fonmot = 639;
HisyeoWordParser.Fonxin = 640;
HisyeoWordParser.Folo = 641;
HisyeoWordParser.Foko = 642;
HisyeoWordParser.Fohon = 643;
HisyeoWordParser.Fogicin = 644;
HisyeoWordParser.Fodoloc = 645;
HisyeoWordParser.Folni = 646;
HisyeoWordParser.Fonfuk = 647;
HisyeoWordParser.Folun = 648;
HisyeoWordParser.Fecko = 649;
HisyeoWordParser.Fikwun = 650;
HisyeoWordParser.Felkono = 651;
HisyeoWordParser.Felcin = 652;
HisyeoWordParser.Fenuo = 653;
HisyeoWordParser.Fildonbun = 654;
HisyeoWordParser.Fiectu = 655;
HisyeoWordParser.Fisun = 656;
HisyeoWordParser.Fitikos = 657;
HisyeoWordParser.Fiyuxit = 658;
HisyeoWordParser.Fimosyos = 659;
HisyeoWordParser.Ficwo = 660;
HisyeoWordParser.Filo = 661;
HisyeoWordParser.Fizi = 662;
HisyeoWordParser.Fui = 663;
HisyeoWordParser.Fiyen = 664;
HisyeoWordParser.Fun = 665;
HisyeoWordParser.Funsut = 666;
HisyeoWordParser.Fulkoi = 667;
HisyeoWordParser.Funlit = 668;
HisyeoWordParser.Futsun = 669;
HisyeoWordParser.Fuongok = 670;
HisyeoWordParser.Fukuxi = 671;
HisyeoWordParser.Fuus = 672;
HisyeoWordParser.Fuxubin = 673;
HisyeoWordParser.Funbetsi = 674;
HisyeoWordParser.Funlok = 675;
HisyeoWordParser.Fiki = 676;
HisyeoWordParser.Mokon = 677;
HisyeoWordParser.Funbo = 678;
HisyeoWordParser.Motuo = 679;
HisyeoWordParser.Moskul = 680;
HisyeoWordParser.Mocko = 681;
HisyeoWordParser.Mozulis = 682;
HisyeoWordParser.Moziko = 683;
HisyeoWordParser.Motsi = 684;
HisyeoWordParser.Mozun = 685;
HisyeoWordParser.Monodo = 686;
HisyeoWordParser.Momoki = 687;
HisyeoWordParser.Moxo = 688;
HisyeoWordParser.Montuksol = 689;
HisyeoWordParser.Mongo = 690;
HisyeoWordParser.Moi = 691;
HisyeoWordParser.Mokofo = 692;
HisyeoWordParser.Moto = 693;
HisyeoWordParser.Mokwon = 694;
HisyeoWordParser.Motowo = 695;
HisyeoWordParser.Motifo = 696;
HisyeoWordParser.Mocibo = 697;
HisyeoWordParser.Motsile = 698;
HisyeoWordParser.Mofi = 699;
HisyeoWordParser.Moniso = 700;
HisyeoWordParser.Mefus = 701;
HisyeoWordParser.Metlios = 702;
HisyeoWordParser.Meduson = 703;
HisyeoWordParser.Monbili = 704;
HisyeoWordParser.Menyuu = 705;
HisyeoWordParser.Menus = 706;
HisyeoWordParser.Mixofo = 707;
HisyeoWordParser.Meloc = 708;
HisyeoWordParser.Misli = 709;
HisyeoWordParser.Minyoto = 710;
HisyeoWordParser.Minyo = 711;
HisyeoWordParser.Miou = 712;
HisyeoWordParser.Mikdol = 713;
HisyeoWordParser.Miebil = 714;
HisyeoWordParser.Miteten = 715;
HisyeoWordParser.Mitmo = 716;
HisyeoWordParser.Micin = 717;
HisyeoWordParser.Miencok = 718;
HisyeoWordParser.Mile = 719;
HisyeoWordParser.Mihuon = 720;
HisyeoWordParser.Muilo = 721;
HisyeoWordParser.Mistu = 722;
HisyeoWordParser.Muni = 723;
HisyeoWordParser.Munyufo = 724;
HisyeoWordParser.Mutyu = 725;
HisyeoWordParser.Muun = 726;
HisyeoWordParser.Muesi = 727;
HisyeoWordParser.Mukonun = 728;
HisyeoWordParser.Mut = 729;
HisyeoWordParser.Muhoyon = 730;
HisyeoWordParser.Mukno = 731;
HisyeoWordParser.Mustokin = 732;
HisyeoWordParser.Muxi = 733;
HisyeoWordParser.Mufeu = 734;
HisyeoWordParser.Noi = 735;
HisyeoWordParser.Noo = 736;
HisyeoWordParser.Mulu = 737;
HisyeoWordParser.Nokdo = 738;
HisyeoWordParser.Muncu = 739;
HisyeoWordParser.Muncoti = 740;
HisyeoWordParser.Nouku = 741;
HisyeoWordParser.Nocido = 742;
HisyeoWordParser.Nozi = 743;
HisyeoWordParser.Non = 744;
HisyeoWordParser.Nomu = 745;
HisyeoWordParser.Noso = 746;
HisyeoWordParser.Nonku = 747;
HisyeoWordParser.Nodu = 748;
HisyeoWordParser.Noyo = 749;
HisyeoWordParser.Nonto = 750;
HisyeoWordParser.Neigin = 751;
HisyeoWordParser.No = 752;
HisyeoWordParser.Nokso = 753;
HisyeoWordParser.Noilu = 754;
HisyeoWordParser.Nec = 755;
HisyeoWordParser.Nexe = 756;
HisyeoWordParser.Nebu = 757;
HisyeoWordParser.Nendol = 758;
HisyeoWordParser.Nexodi = 759;
HisyeoWordParser.Neos = 760;
HisyeoWordParser.Nelo = 761;
HisyeoWordParser.Ni = 762;
HisyeoWordParser.Nenko = 763;
HisyeoWordParser.Nicu = 764;
HisyeoWordParser.Nikful = 765;
HisyeoWordParser.Niswi = 766;
HisyeoWordParser.Niwos = 767;
HisyeoWordParser.Nixin = 768;
HisyeoWordParser.Nilol = 769;
HisyeoWordParser.Nio = 770;
HisyeoWordParser.Niok = 771;
HisyeoWordParser.Niecni = 772;
HisyeoWordParser.Nimu = 773;
HisyeoWordParser.Nubuso = 774;
HisyeoWordParser.Nucoto = 775;
HisyeoWordParser.Nukulo = 776;
HisyeoWordParser.Niltugu = 777;
HisyeoWordParser.Nungo = 778;
HisyeoWordParser.Numuno = 779;
HisyeoWordParser.Nulto = 780;
HisyeoWordParser.Nuluhu = 781;
HisyeoWordParser.Wohi = 782;
HisyeoWordParser.Nuyo = 783;
HisyeoWordParser.Wokut = 784;
HisyeoWordParser.Nus = 785;
HisyeoWordParser.Nulun = 786;
HisyeoWordParser.Wodino = 787;
HisyeoWordParser.Wokto = 788;
HisyeoWordParser.Wofok = 789;
HisyeoWordParser.Wonkuk = 790;
HisyeoWordParser.Wobi = 791;
HisyeoWordParser.Woyu = 792;
HisyeoWordParser.Woloko = 793;
HisyeoWordParser.Wedo = 794;
HisyeoWordParser.Wowoe = 795;
HisyeoWordParser.Weilun = 796;
HisyeoWordParser.Welto = 797;
HisyeoWordParser.Wolik = 798;
HisyeoWordParser.Weko = 799;
HisyeoWordParser.Wetodu = 800;
HisyeoWordParser.Wekeso = 801;
HisyeoWordParser.Wexon = 802;
HisyeoWordParser.Wikse = 803;
HisyeoWordParser.Winit = 804;
HisyeoWordParser.Wetu = 805;
HisyeoWordParser.Wixonu = 806;
HisyeoWordParser.Wixes = 807;
HisyeoWordParser.Wibolo = 808;
HisyeoWordParser.Wili = 809;
HisyeoWordParser.Weloi = 810;
HisyeoWordParser.Wuitsi = 811;
HisyeoWordParser.Wuktomu = 812;
HisyeoWordParser.Wuto = 813;
HisyeoWordParser.Wutun = 814;
HisyeoWordParser.Wik = 815;
HisyeoWordParser.Wiluwo = 816;
HisyeoWordParser.Wulus = 817;
HisyeoWordParser.Wuot = 818;
HisyeoWordParser.Losol = 819;
HisyeoWordParser.Lohot = 820;
HisyeoWordParser.Lozido = 821;
HisyeoWordParser.Lobotol = 822;
HisyeoWordParser.Longi = 823;
HisyeoWordParser.Lozo = 824;
HisyeoWordParser.Lon = 825;
HisyeoWordParser.Loicok = 826;
HisyeoWordParser.Lono = 827;
HisyeoWordParser.Lotfen = 828;
HisyeoWordParser.Lolu = 829;
HisyeoWordParser.Londuluk = 830;
HisyeoWordParser.Lozic = 831;
HisyeoWordParser.Loc = 832;
HisyeoWordParser.Lonkin = 833;
HisyeoWordParser.Leknek = 834;
HisyeoWordParser.Lexetko = 835;
HisyeoWordParser.Legefu = 836;
HisyeoWordParser.Lefotol = 837;
HisyeoWordParser.Lionxin = 838;
HisyeoWordParser.Lekin = 839;
HisyeoWordParser.Liun = 840;
HisyeoWordParser.Liubit = 841;
HisyeoWordParser.Li = 842;
HisyeoWordParser.Liule = 843;
HisyeoWordParser.Lis = 844;
HisyeoWordParser.Lito = 845;
HisyeoWordParser.Libu = 846;
HisyeoWordParser.Litiwe = 847;
HisyeoWordParser.Listo = 848;
HisyeoWordParser.Luhu = 849;
HisyeoWordParser.Limien = 850;
HisyeoWordParser.Lufono = 851;
HisyeoWordParser.Lismu = 852;
HisyeoWordParser.Luicu = 853;
HisyeoWordParser.Lunsol = 854;
HisyeoWordParser.Luok = 855;
HisyeoWordParser.Luko = 856;
HisyeoWordParser.Lucik = 857;
HisyeoWordParser.Lucku = 858;
HisyeoWordParser.Youmok = 859;
HisyeoWordParser.Youti = 860;
HisyeoWordParser.Yokuntik = 861;
HisyeoWordParser.Lunti = 862;
HisyeoWordParser.Yoskinyo = 863;
HisyeoWordParser.Yogo = 864;
HisyeoWordParser.Yosten = 865;
HisyeoWordParser.Yobe = 866;
HisyeoWordParser.Yodo = 867;
HisyeoWordParser.Yofuk = 868;
HisyeoWordParser.Youli = 869;
HisyeoWordParser.Yoldun = 870;
HisyeoWordParser.Yonlus = 871;
HisyeoWordParser.Youxin = 872;
HisyeoWordParser.Yok = 873;
HisyeoWordParser.Yocno = 874;
HisyeoWordParser.Yon = 875;
HisyeoWordParser.Ye = 876;
HisyeoWordParser.Yone = 877;
HisyeoWordParser.Yinyunci = 878;
HisyeoWordParser.Yinsuk = 879;
HisyeoWordParser.Yumon = 880;
HisyeoWordParser.Yundou = 881;
HisyeoWordParser.Yukwoi = 882;
HisyeoWordParser.Yunlon = 883;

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
