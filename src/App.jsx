import React, { useState, useMemo, useCallback } from "react";

/* ============================================================
   RAW DATA — verbatim from LibRecs.txt (tab-separated)
   B  ref  shelfId  title  membership  date  author
   P  ref  shelfId  title  membership  date
   ============================================================ */
const RAW_DATA = `B	1001	C544	The Hobbit	35277	2023-07-14	J. R. R. Tolkien
B	1002	D208	Harry Potter and the Philosopher's Stone	72685	2023-07-19	J. K. Rowling
B	1003	N576	The Little Prince	96745	2023-07-19	Antoine de Saint/Exupry
B	1004	R420	Dream of the Red Chamber	87691	2023-07-24	Cao Xueqin
B	1005	R393	And Then There Were None	35526	2023-07-12	Agatha Christie
B	1006	P380	The Lion/ the Witch and the Wardrobe	0	2023-07-18	C. S. Lewis
B	1007	U264	She: A History of Adventure	0	2023-07-11	H. Rider Haggard
B	1008	S945	The Adventures of Pinocchio	0	2023-07-18	Carlo Collodi
B	1009	U818	The Da Vinci Code	0	2023-07-19	Dan Brown
B	1010	F861	Harry Potter and the Chamber of Secrets	0	2023-07-24	J. K. Rowling
B	1011	R856	Harry Potter and the Prisoner of Azkaban	0	2023-07-10	J. K. Rowling
B	1012	C945	Harry Potter and the Goblet of Fire	0	2023-07-14	J. K. Rowling
B	1013	L290	Harry Potter and the Order of the Phoenix	0	2023-07-11	J. K. Rowling
B	1014	C332	Harry Potter and the Half/Blood Prince	85952	2023-07-22	J. K. Rowling
B	1015	C872	Harry Potter and the Deathly Hallows	64984	2023-07-17	J. K. Rowling
B	1016	Y686	The Alchemist	63288	2023-07-10	Paulo Coelho
B	1017	E147	The Catcher in the Rye	90607	2023-07-19	J. D. Salinger
P	1018	P002	The Toronto SUN	85176	2023-07-17
P	1019	P002	The Toronto SUN	28146	2023-07-11
P	1020	P002	The Toronto SUN	0	2023-07-24
P	1021	P002	The Toronto SUN	23427	2023-07-18
P	1022	P002	The Toronto SUN	22084	2023-07-17
P	1023	P002	The Toronto SUN	63895	2023-07-25
P	1024	P002	The Toronto SUN	0	2023-07-18
P	1025	P002	The Toronto SUN	85033	2023-07-22
P	1026	P002	The Toronto SUN	21536	2023-07-15
P	1027	P002	The Toronto SUN	0	2023-07-18
P	1028	P002	The Toronto SUN	39638	2023-07-23
P	1029	P002	The Toronto SUN	63671	2023-07-12
P	1030	P002	The Toronto SUN	0	2023-07-12
P	1031	P002	The Toronto SUN	44716	2023-07-20
P	1032	P002	The Toronto SUN	58452	2023-07-16
P	1033	P002	The Toronto SUN	0	2023-07-17
P	1034	P002	The Toronto SUN	67138	2023-07-17
P	1035	P002	The Toronto SUN	58790	2023-07-11
P	1036	P002	The Toronto SUN	71094	2023-07-24
P	1037	P002	The Toronto SUN	0	2023-07-18
P	1038	P002	The Toronto SUN	91776	2023-07-17
P	1039	P002	The Toronto SUN	60740	2023-07-25
P	1040	P002	The Toronto SUN	33219	2023-07-18
P	1041	P002	The Toronto SUN	0	2023-07-22
P	1042	P002	The Toronto SUN	45379	2023-07-15
P	1043	P002	The Toronto SUN	12208	2023-07-18
P	1044	P002	The Toronto SUN	36345	2023-07-23
P	1045	P002	The Toronto SUN	42016	2023-07-12
P	1046	P002	The Toronto SUN	0	2023-07-12
P	1047	P002	The Toronto SUN	92784	2023-07-20
B	1048	N518	The Bridges of Madison County	15467	2023-07-14	Robert James Waller
B	1049	U215	Ben/Hur: A Tale of the Christ	71498	2023-07-19	Lew Wallace
B	1050	L200	You Can Heal Your Life	33507	2023-07-18	Louise Hay
B	1051	W571	One Hundred Years of Solitude	14022	2023-07-24	Gabriel Garcia Marquez
B	1052	E655	Lolita	96706	2023-07-22	Vladimir Nabokov
B	1053	J846	Heidi	16990	2023-07-23	Johanna Spyri
B	1054	E869	The Common Sense Book of Baby and Child Care	80854	2023-07-24	Benjamin Spock
B	1055	L667	Anne of Green Gables	51189	2023-07-24	Lucy Maud Montgomery
B	1056	Y627	Black Beauty	43657	2023-07-18	Anna Sewell
B	1057	D619	The Name of the Rose	22397	2023-07-10	Umberto Eco
B	1058	N537	The Eagle Has Landed	0	2023-07-16	Jack Higgins
B	1059	H405	Watership Down	0	2023-07-23	Richard Adams
B	1060	H859	The Hite Report	0	2023-07-13	Shere Hite
B	1061	Z192	Charlotte's Web	0	2023-07-17	E. B. White; illustrated by Garth Williams
B	1062	V718	The Tale of Peter Rabbit	0	2023-07-12	Beatrix Potter
B	1063	Z248	Jonathan Livingston Seagull	0	2023-07-21	Richard Bach
B	1064	B236	The Very Hungry Caterpillar	0	2023-07-12	Eric Carle
B	1065	T223	A Message to Garcia	0	2023-07-24	Elbert Hubbard
B	1066	U846	To Kill a Mockingbird	45511	2023-07-21	Harper Lee
B	1067	F676	Flowers in the Attic	85381	2023-07-14	V. C. Andrews
B	1068	Q353	Cosmos	33904	2023-07-19	Carl Sagan
B	1069	U737	Sophie's World	60897	2023-07-12	Jostein Gaarder
B	1070	T273	Angels & Demons	51481	2023-07-22	Dan Brown
B	1071	M309	Kane and Abel	82568	2023-07-19	Jeffrey Archer
B	1072	J579	How the Steel Was Tempered	34668	2023-07-17	Nikolai Ostrovsky
B	1073	I325	War and Peace	0	2023-07-24	Leo Tolstoy
B	1074	B663	The Diary of Anne Frank	0	2023-07-22	Anne Frank
B	1075	M760	Your Erroneous Zones	0	2023-07-13	Wayne Dyer
B	1076	W525	The Thorn Birds	0	2023-07-14	Colleen McCullough
B	1077	Z305	The Purpose Driven Life	0	2023-07-19	Rick Warren
B	1078	F282	The Kite Runner	0	2023-07-11	Khaled Hosseini
B	1079	L141	Valley of the Dolls	0	2023-07-20	Jacqueline Susann
B	1080	V843	The Great Gatsby	0	2023-07-24	F. Scott Fitzgerald
B	1081	Z611	Gone with the Wind	95732	2023-07-25	Margaret Mitchell
B	1082	Q378	Rebecca	66619	2023-07-11	Daphne du Maurier
B	1083	M413	Nineteen Eighty/Four	34208	2023-07-17	George Orwell
B	1084	K496	The Revolt of Mamie Stover	53331	2023-07-25	William Bradford Huie
B	1085	J587	The Girl with the Dragon Tattoo	17660	2023-07-17	Stieg Larsson
B	1086	O930	The Lost Symbol	51773	2023-07-21	Dan Brown
B	1087	D427	The Hunger Games	52280	2023-07-23	Suzanne Collins
B	1088	S924	James and the Giant Peach	0	2023-07-22	Roald Dahl
B	1089	E662	The Young Guard	0	2023-07-17	Alexander Alexandrovich Fadeyev
B	1090	E866	Who Moved My Cheese?	0	2023-07-10	Spencer Johnson
B	1091	Q413	A Brief History of Time	0	2023-07-18	Stephen Hawking
B	1092	N114	Paul et Virginie	0	2023-07-17	Jacques/Henri Bernardin de Saint/Pierre
P	1093	P008	Canadian Running Magazine	77051	2023-07-25
P	1094	P008	Canadian Running Magazine	0	2023-07-18
P	1095	P008	Canadian Running Magazine	86255	2023-07-22
P	1096	P008	Canadian Running Magazine	0	2023-07-15
P	1097	P008	Canadian Running Magazine	46886	2023-07-18
P	1098	P008	Canadian Running Magazine	0	2023-07-23
P	1099	P008	Canadian Cycling Magazine	21655	2023-07-12
P	1100	P008	Canadian Cycling Magazine	64198	2023-07-12
P	1101	P008	Canadian Cycling Magazine	0	2023-07-20
P	1102	P008	Canadian Cycling Magazine	53448	2023-07-16
P	1103	P008	Canadian Cycling Magazine	59523	2023-07-17
P	1104	P008	Canadian Cycling Magazine	0	2023-07-17
P	1105	P008	Canadian Cycling Magazine	40289	2023-07-11
B	1106	O655	Lust for Life	0	2023-07-16	Irving Stone
B	1107	W675	The Wind in the Willows	0	2023-07-20	Kenneth Grahame
B	1108	K349	The 7 Habits of Highly Effective People	0	2023-07-18	Stephen R. Covey
B	1109	Q968	Virgin Soil Upturned	46394	2023-07-18	Mikhail Sholokhov
B	1110	Y690	The Celestine Prophecy	88238	2023-07-16	James Redfield
B	1111	L480	The Fault in Our Stars	31647	2023-07-12	John Green
B	1112	V829	The Girl on the Train	26056	2023-07-14	Paula Hawkins
B	1113	K360	The Shack	20029	2023-07-18	William P. Young
B	1114	O701	Uncle Styopa	73994	2023-07-18	Sergey Mikhalkov
B	1115	Y150	The Godfather	14732	2023-07-11	Mario Puzo
B	1116	I780	Love Story	46975	2023-07-23	Erich Segal
B	1117	J808	Catching Fire	0	2023-07-13	Suzanne Collins
B	1118	X943	Mockingjay	0	2023-07-21	Suzanne Collins
B	1119	Y443	Kitchen	0	2023-07-24	Banana Yoshimoto
B	1120	H141	Andromeda Nebula	0	2023-07-17	Ivan Yefremov
B	1121	E807	Autobiography of a Yogi	0	2023-07-18	Paramahansa Yogananda
B	1122	D556	Gone Girl	0	2023-07-12	Gillian Flynn
B	1123	L261	All Quiet on the Western Front	0	2023-07-23	Erich Maria Remarque
B	1124	Y409	The Bermuda Triangle	0	2023-07-19	Charles Berlitz
B	1125	W818	Things Fall Apart	20217	2023-07-13	Chinua Achebe
B	1126	C787	Animal Farm	11826	2023-07-12	George Orwell
B	1127	S458	Wolf Totem	36783	2023-07-25	Jiang Rong
B	1128	T202	The Happy Hooker: My Own Story	94024	2023-07-14	Xaviera Hollander
B	1129	K964	Jaws	97818	2023-07-23	Peter Benchley
B	1130	D159	Love You Forever	50828	2023-07-19	Robert Munsch
B	1131	L671	The Women's Room	17950	2023-07-17	Marilyn French
B	1132	K161	What to Expect When You're Expecting	0	2023-07-20	Arlene Eisenberg and Heidi Murkoff
B	1133	N299	Adventures of Huckleberry Finn	0	2023-07-16	Mark Twain
B	1134	K215	The Secret Diary of Adrian Mole/ Aged 13 3/4	0	2023-07-22	Sue Townsend
B	1135	Y397	Pride and Prejudice	0	2023-07-21	Jane Austen
B	1136	R741	Kon/Tiki: Across the Pacific in a Raft	0	2023-07-23	Thor Heyerdahl
B	1137	C629	The Good Soldier Svejk	0	2023-07-17	Jaroslav Hasek
B	1138	N157	Where the Wild Things Are	0	2023-07-22	Maurice Sendak
P	1139	P008	MoneySense Magazine	72614	2023-07-16
P	1140	P008	MoneySense Magazine	48096	2023-07-17
P	1141	P008	MoneySense Magazine	89325	2023-07-17
P	1142	P008	MoneySense Magazine	0	2023-07-11
P	1143	P008	MoneySense Magazine	70451	2023-07-24
P	1144	P008	MoneySense Magazine	0	2023-07-18
P	1145	P008	MoneySense Magazine	33074	2023-07-17
B	1146	I973	The Power of Positive Thinking	0	2023-07-16	Norman Vincent Peale
B	1147	L645	The Secret	27720	2023-07-17	Rhonda Byrne
B	1148	B320	Fear of Flying	77938	2023-07-24	Erica Jong
B	1149	K887	Dune	25982	2023-07-11	Frank Herbert
B	1150	H138	Charlie and the Chocolate Factory	39496	2023-07-18	Roald Dahl
B	1151	P508	The Naked Ape	42832	2023-07-22	Desmond Morris
B	1152	W726	Totto/chan/ the Little Girl at the Window	69687	2023-07-19	Tetsuko Kuroyanagi
B	1153	L207	Matilda	0	2023-07-15	Roald Dahl
B	1154	O898	The Book Thief	0	2023-07-23	Markus Zusak
B	1155	S595	The Horse Whisperer	0	2023-07-23	Nicholas Evans
B	1156	O807	Goodnight Moon	0	2023-07-24	Margaret Wise Brown
B	1157	U823	The Neverending Story	0	2023-07-22	Michael Ende
B	1158	S159	Fifty Shades of Grey	0	2023-07-21	E. L. James
B	1159	M201	The Outsiders	0	2023-07-13	S. E. Hinton
B	1160	H423	Guess How Much I Love You	0	2023-07-22	Sam McBratney
B	1161	G743	Shogun	85725	2023-07-18	James Clavell
B	1162	K764	The Poky Little Puppy	71507	2023-07-24	Janette Sebring Lowrey
B	1163	Z222	The Pillars of the Earth	30945	2023-07-17	Ken Follett
B	1164	D650	How to Win Friends and Influence People	35147	2023-07-17	Dale Carnegie
B	1165	Y296	Perfume	83613	2023-07-15	Patrick Suskind
B	1166	O754	The Grapes of Wrath	98504	2023-07-17	John Steinbeck
B	1167	L111	The Shadow of the Wind	46030	2023-07-15	Carlos Ruiz Zafon
B	1168	L954	Interpreter of Maladies	13591	2023-07-14	Jhumpa Lahiri
B	1169	Y471	Becoming	53305	2023-07-20	Michelle Obama
B	1170	U633	The Hitchhiker's Guide to the Galaxy	32505	2023-07-17	Douglas Adams
B	1171	W733	Tuesdays with Morrie	0	2023-07-18	Mitch Albom
B	1172	J278	God's Little Acre	0	2023-07-14	Erskine Caldwell
B	1173	M576	Follow Your Heart	0	2023-07-24	Susanna Tamaro
B	1174	Z409	A Wrinkle in Time	0	2023-07-22	Madeleine L'Engle
B	1175	F213	Long Walk to Freedom	0	2023-07-16	Nelson Mandela
B	1176	Q183	The Old Man and the Sea	0	2023-07-23	Ernest Hemingway
B	1177	V418	Life After Life	0	2023-07-21	Raymond Moody
B	1178	O117	Me Before You	0	2023-07-15	Jojo Moyes
B	1179	M852	Norwegian Wood	44911	2023-07-22	Haruki Murakami
P	1180	P004	Hello! Canada Magazine	89606	2023-07-11
P	1181	P006	Hello! Canada Magazine	34087	2023-07-24
P	1182	P006	Hello! Canada Magazine	91257	2023-07-18
P	1183	P006	Hello! Canada Magazine	0	2023-07-17
P	1184	P006	Hello! Canada Magazine	15853	2023-07-25
P	1185	P006	Hello! Canada Magazine	0	2023-07-18
P	1186	P006	Hello! Canada Magazine	77163	2023-07-22
P	1187	P006	Hello! Canada Magazine	19525	2023-07-15
P	1188	P006	Hello! Canada Magazine	80506	2023-07-18
P	1189	P006	Hello! Canada Magazine	64345	2023-07-23
P	1190	P006	Hello! Canada Magazine	63664	2023-07-12
P	1191	P006	Hello! Canada Magazine	0	2023-07-12
P	1192	P006	Hello! Canada Magazine	83701	2023-07-20
P	1193	P006	Hello! Canada Magazine	67334	2023-07-16
B	1194	U158	Peyton Place	49730	2023-07-19	Grace Metalious
B	1195	Y966	The Plague	28406	2023-07-24	Albert Camus
B	1196	T555	No Longer Human	15056	2023-07-13	Osamu Dazai
B	1197	P459	Man's Search for Meaning	87325	2023-07-20	Viktor Frankl
B	1198	S478	The Divine Comedy	37489	2023-07-15	Dante Alighieri
B	1199	O151	The Prophet	66378	2023-07-16	Kahlil Gibran
B	1200	G990	The Exorcist	91012	2023-07-23	William Peter Blatty
B	1201	X564	The Gruffalo	76377	2023-07-19	Julia Donaldson
B	1202	R558	Fifty Shades Darker	22675	2023-07-18	E. L. James
B	1203	O741	Ronia/ the Robber's Daughter	0	2023-07-21	Astrid Lindgren
B	1204	I551	The Cat in the Hat	0	2023-07-22	Dr. Seuss
B	1205	V392	Diana: Her True Story	0	2023-07-23	Andrew Morton
B	1206	L677	The Help	0	2023-07-12	Kathryn Stockett
B	1207	U200	Catch/22	0	2023-07-15	Joseph Heller
B	1208	V547	The Stranger	0	2023-07-16	Albert Camus
B	1209	T740	Eye of the Needle	0	2023-07-10	Ken Follett
B	1210	G142	The Lovely Bones	0	2023-07-22	Alice Sebold
B	1211	I769	Wild Swans	32345	2023-07-23	Jung Chang
B	1212	F333	Santa Evita	54099	2023-07-23	Tomas Eloy Martinez
B	1213	X737	Night	88228	2023-07-22	Elie Wiesel
B	1214	Y316	Confucius from the Heart	24780	2023-07-18	Yu Dan
B	1215	T262	The Total Woman	68109	2023-07-14	Marabel Morgan
B	1216	W401	Knowledge/value Revolution	69282	2023-07-16	Taichi Sakaiya
B	1217	V594	Problems in China's Socialist Economy	97800	2023-07-25	Xue Muqiao
B	1218	E106	What Color Is Your Parachute?	33009	2023-07-20	Richard Nelson Bolles
B	1219	J633	The Dukan Diet	29260	2023-07-20	Pierre Dukan
B	1220	C194	The Joy of Sex	0	2023-07-21	Alex Comfort
B	1221	M791	The Gospel According to Peanuts	0	2023-07-18	Robert L. Short
B	1222	V105	Life of Pi	0	2023-07-15	Yann Martel
B	1223	W580	The Giver	0	2023-07-14	Lois Lowry
B	1224	N950	The Front Runner	0	2023-07-17	Patricia Nell Warren
B	1225	D951	The Goal	0	2023-07-18	Eliyahu M. Goldratt
B	1226	P605	Fahrenheit 451	0	2023-07-12	Ray Bradbury
B	1227	N368	Angela's Ashes	0	2023-07-11	Frank McCourt
B	1228	T113	The Story of My Experiments with Truth	59505	2023-07-10	Mohandas Karamchand Gandhi
B	1229	T506	Bridget Jones's Diary	69410	2023-07-17	Helen Fielding
B	1230	T343	Harry Potter	65205	2023-07-19	J. K. Rowling
B	1231	F311	Goosebumps	17539	2023-07-10	R. L. Stine
B	1232	Y690	Perry Mason	28218	2023-07-15	Erle Stanley Gardner
B	1233	K460	Berenstain Bears	78200	2023-07-12	Stan and Jan Berenstain
B	1234	M671	Choose Your Own Adventure	27792	2023-07-25	Various authors
B	1235	P727	Diary of a Wimpy Kid	91885	2023-07-22	Jeff Kinney
B	1236	X982	Sweet Valley High	74095	2023-07-25	Francine Pascal and ghostwriters
B	1237	S868	Noddy	19857	2023-07-24	Enid Blyton
B	1238	D155	Nancy Drew	28526	2023-07-15	Various authors as Carolyn Keene
B	1239	K424	The Railway Series	75067	2023-07-13	Rev. W. Awdry/Christopher Awdry
B	1240	Y569	San/Antonio	21794	2023-07-13	Frederic Dard
B	1241	M813	Robert Langdon	0	2023-07-10	Dan Brown
B	1242	Q779	The Baby/sitters Club	0	2023-07-21	Ann Martin
B	1243	Y951	Twilight	0	2023-07-25	Stephenie Meyer
B	1244	B974	Star Wars	0	2023-07-18	Various authors
B	1245	C663	Little Critter	0	2023-07-11	Mercer Mayer
B	1246	B953	Peter Rabbit	0	2023-07-17	Beatrix Potter
B	1247	I318	Fifty Shades	0	2023-07-12	E. L. James
B	1248	V353	American Girl	0	2023-07-20	Various authors
B	1249	O485	Geronimo Stilton	62861	2023-07-24	Elisabetta Dami and ghostwriters
B	1250	M996	Chicken Soup for the Soul	37949	2023-07-21	Jack Canfield/Mark Victor Hansen
B	1251	K954	Clifford the Big Red Dog	73358	2023-07-21	Norman Bridwell
B	1252	I715	Frank Merriwell	78859	2023-07-11	Gilbert Patten
B	1253	D848	Dirk Pitt	13282	2023-07-23	Clive Cussler
B	1254	L724	Musashi	74367	2023-07-25	Eiji Yoshikawa
B	1255	P734	The Chronicles of Narnia	16623	2023-07-20	C. S. Lewis
B	1256	D855	Mr. Men	39972	2023-07-10	Roger Hargreaves/Adam Hargreaves
B	1257	H554	The Hunger Games trilogy	30930	2023-07-13	Suzanne Collins
B	1258	U134	James Bond	12755	2023-07-23	Ian Fleming
P	1259	P001	The Toronto Star	34037	2023-07-17
P	1260	P001	The Toronto Star	39710	2023-07-11
P	1261	P001	The Toronto Star	0	2023-07-24
P	1262	P001	The Toronto Star	13059	2023-07-18
P	1263	P001	The Toronto Star	61842	2023-07-17
P	1264	P001	The Toronto Star	0	2023-07-25
P	1265	P001	The Toronto Star	26742	2023-07-18
P	1266	P001	The Toronto Star	82938	2023-07-22
P	1267	P001	The Toronto Star	68014	2023-07-15
P	1268	P001	The Toronto Star	0	2023-07-18
P	1269	P001	The Toronto Star	42166	2023-07-23
P	1270	P001	The Toronto Star	98201	2023-07-12
P	1271	P001	The Toronto Star	34078	2023-07-12
P	1272	P001	The Toronto Star	0	2023-07-20
P	1273	P001	The Toronto Star	86711	2023-07-16
P	1274	P001	The Toronto Star	52095	2023-07-17
P	1275	P001	The Toronto Star	0	2023-07-17
P	1276	P001	The Toronto Star	72323	2023-07-11
P	1277	P001	The Toronto Star	81467	2023-07-24
P	1278	P001	The Toronto Star	44322	2023-07-18
P	1279	P001	The Toronto Star	0	2023-07-17
P	1280	P001	The Toronto Star	84453	2023-07-25
P	1281	P001	The Toronto Star	0	2023-07-18
P	1282	P001	The Toronto Star	57952	2023-07-22
P	1283	P001	The Toronto Star	65352	2023-07-15
P	1284	P001	The Toronto Star	59731	2023-07-18
P	1285	P001	The Toronto Star	0	2023-07-23
P	1286	P001	The Toronto Star	87403	2023-07-12
P	1287	P001	The Toronto Star	63899	2023-07-12
P	1288	P001	The Toronto Star	0	2023-07-20
P	1289	P001	The Toronto Star	34584	2023-07-16
P	1290	P001	The Toronto Star	0	2023-07-17
P	1291	P001	The Toronto Star	23119	2023-07-17
P	1292	P001	The Toronto Star	38659	2023-07-11
P	1293	P001	The Toronto Star	0	2023-07-24
P	1294	P001	The Toronto Star	35869	2023-07-18
P	1295	P001	The Toronto Star	0	2023-07-17
P	1296	P001	The Toronto Star	39753	2023-07-25
P	1297	P001	The Toronto Star	26886	2023-07-18
P	1298	P001	The Toronto Star	72671	2023-07-22
P	1299	P001	The Toronto Star	0	2023-07-15
P	1300	P001	The Toronto Star	48156	2023-07-18
P	1301	P001	The Toronto Star	92226	2023-07-23
P	1302	P001	The Toronto Star	72803	2023-07-12
P	1303	P001	The Toronto Star	47217	2023-07-12
P	1304	P001	The Toronto Star	0	2023-07-20
P	1305	P001	The Toronto Star	0	2023-07-16
P	1306	P001	The Toronto Star	98926	2023-07-17
P	1307	P001	The Toronto Star	0	2023-07-17
B	1308	V363	Martine	95794	2023-07-19	Gilbert Delahaye/Marcel Marlier
B	1309	T956	Millennium	32418	2023-07-17	Stieg Larsson/David Lagercrantz
B	1310	C902	A Song of Ice and Fire	13881	2023-07-17	George R. R. Martin
B	1311	U820	Discworld	0	2023-07-16	Terry Pratchett
B	1312	R242	Nijntje	0	2023-07-11	Dick Bruna
B	1313	W452	Alex Cross	0	2023-07-25	James Patterson
B	1314	R141	Anpanman	0	2023-07-15	Takashi Yanase
B	1315	E505	Captain Underpants	0	2023-07-22	Dav Pilkey
B	1316	D307	Fear Street	0	2023-07-24	R. L. Stine
B	1317	P601	Pippi Longstocking	0	2023-07-17	Astrid Lindgren
B	1318	Z256	The Vampire Chronicles	0	2023-07-11	Anne Rice
B	1319	P888	The Wheel of Time	47315	2023-07-24	Robert Jordan/Brandon Sanderson
B	1320	O220	OSS 117	74391	2023-07-18	Jean Bruce
B	1321	O514	Winnie/the/Pooh	86764	2023-07-17	A. A. Milne; illustrated by E. H. Shepard
B	1322	W758	Magic Tree House series	38222	2023-07-25	Mary Pope Osborne
B	1323	W722	Left Behind	18232	2023-07-18	Tim LaHaye/Jerry B. Jenkins
B	1324	U147	A Series of Unfortunate Events	47436	2023-07-22	Lemony Snicket aka Daniel Handler
B	1325	L222	Little House on the Prairie	98737	2023-07-15	Laura Ingalls Wilder
B	1326	P604	Jack Reacher	30467	2023-07-18	Lee Child
B	1327	F365	The Magic School Bus	34077	2023-07-23	Joanna Cole/ illustrated by Bruce Degen
B	1328	P307	Where's Wally?	11089	2023-07-12	Martin Handford
B	1329	Y853	Men Are from Mars/ Women Are from Venus	98905	2023-07-12	John Gray
B	1330	C631	The Hardy Boys	42472	2023-07-20	Various authors as Franklin W. Dixon
B	1331	M406	The Bobbsey Twins	37365	2023-07-16	Various authors as Laura Lee Hope
B	1332	V259	Tarzan	76029	2023-07-17	Edgar Rice Burroughs`;

/* ============================================================
   Parsing + date helpers (mirrors Publication::read / Date logic)
   ============================================================ */
function parseCatalog(raw) {
  return raw
    .split("\n")
    .map((line) => line.split("\t"))
    .filter((f) => f.length >= 6)
    .map((f) => {
      const [type, ref, shelfId, title, membership, date, author] = f;
      return {
        ref: parseInt(ref, 10),
        type,
        shelfId,
        title,
        membership: parseInt(membership, 10),
        date,
        author: author || "",
      };
    });
}

function daysBetween(isoA, isoB) {
  const [ay, am, ad] = isoA.split("-").map(Number);
  const [by, bm, bd] = isoB.split("-").map(Number);
  const a = Date.UTC(ay, am - 1, ad);
  const b = Date.UTC(by, bm - 1, bd);
  return Math.round((b - a) / 86400000);
}

function formatDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${y}/${m}/${d}`;
}

const MAX_LOAN_DAYS = 15;
const PENALTY_PER_DAY = 0.5;

function computeLoan(pub, today) {
  if (pub.membership === 0) return null;
  const days = daysBetween(pub.date, today);
  const overdue = Math.max(0, days - MAX_LOAN_DAYS);
  return {
    days,
    overdue,
    penalty: overdue > 0 ? +(overdue * PENALTY_PER_DAY).toFixed(2) : 0,
  };
}

/* ============================================================
   Small presentational bits
   ============================================================ */
const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
`;

function Stamp({ status }) {
  const isOnLoan = status === "onloan";
  return (
    <div
      className="stamp"
      style={{
        color: isOnLoan ? "var(--stamp-red)" : "var(--stamp-green)",
        borderColor: isOnLoan ? "var(--stamp-red)" : "var(--stamp-green)",
      }}
    >
      {isOnLoan ? "ON LOAN" : "AVAILABLE"}
    </div>
  );
}

function TypeGlyph({ type }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      {type === "B" ? (
        <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z M4 19a2.5 2.5 0 0 1 2.5-2.5H20" />
      ) : (
        <>
          <rect x="3" y="4" width="14" height="16" rx="0.5" />
          <path d="M17 8h4v10.5a1.5 1.5 0 0 1-1.5 1.5H17" />
          <path d="M6 8h8M6 11h8M6 14h5" />
        </>
      )}
    </svg>
  );
}

/* ============================================================
   Publication Card
   ============================================================ */
function PublicationCard({ pub, onOpen }) {
  const status = pub.membership !== 0 ? "onloan" : "available";
  return (
    <button className="card" onClick={() => onOpen(pub)}>
      <div className="card-hole" />
      <div className="card-top">
        <span className="shelf-id">{pub.shelfId}</span>
        <span className="ref-no">#{pub.ref}</span>
      </div>
      <div className="card-type">
        <TypeGlyph type={pub.type} />
        <span>{pub.type === "B" ? "Book" : "Publication"}</span>
      </div>
      <h3 className="card-title">{pub.title}</h3>
      {pub.author && <p className="card-author">{pub.author}</p>}
      <div className="card-bottom">
        <Stamp status={status} />
      </div>
    </button>
  );
}

/* ============================================================
   Detail Drawer (the "Due Date Slip")
   ============================================================ */
function DetailDrawer({ pub, today, onClose, onCheckout, onReturn, onRemove }) {
  const [membershipInput, setMembershipInput] = useState("");
  const [membershipErr, setMembershipErr] = useState("");
  const [confirmRemove, setConfirmRemove] = useState(false);

  if (!pub) return null;
  const onLoan = pub.membership !== 0;
  const loan = computeLoan(pub, today);

  function submitCheckout() {
    const n = parseInt(membershipInput, 10);
    if (!membershipInput || isNaN(n) || n < 10000 || n > 99999) {
      setMembershipErr("Enter a 5-digit membership number (10000–99999).");
      return;
    }
    onCheckout(pub.ref, n);
    setMembershipInput("");
    setMembershipErr("");
  }

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <button className="drawer-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <p className="slip-eyebrow">Due Date Slip</p>
        <h2 className="slip-title">{pub.title}</h2>
        {pub.author && <p className="slip-author">{pub.author}</p>}

        <div className="slip-table">
          <div>
            <span>Library Ref</span>
            <strong>#{pub.ref}</strong>
          </div>
          <div>
            <span>Shelf</span>
            <strong>{pub.shelfId}</strong>
          </div>
          <div>
            <span>Type</span>
            <strong>{pub.type === "B" ? "Book" : "Publication"}</strong>
          </div>
          <div>
            <span>Status</span>
            <strong style={{ color: onLoan ? "var(--stamp-red)" : "var(--stamp-green)" }}>
              {onLoan ? "On loan" : "Available"}
            </strong>
          </div>
          {onLoan && (
            <>
              <div>
                <span>Member #</span>
                <strong>{pub.membership}</strong>
              </div>
              <div>
                <span>Checked out</span>
                <strong>{formatDate(pub.date)}</strong>
              </div>
              <div>
                <span>Days on loan</span>
                <strong>{loan.days}</strong>
              </div>
              {loan.overdue > 0 && (
                <div>
                  <span>Penalty</span>
                  <strong className="penalty">
                    ${loan.penalty.toFixed(2)} ({loan.overdue}d late)
                  </strong>
                </div>
              )}
            </>
          )}
        </div>

        <div className="slip-actions">
          {!onLoan && (
            <div className="checkout-form">
              <label>
                Membership number
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g. 45230"
                  value={membershipInput}
                  onChange={(e) => {
                    setMembershipInput(e.target.value.replace(/\D/g, "").slice(0, 5));
                    setMembershipErr("");
                  }}
                />
              </label>
              {membershipErr && <p className="field-error">{membershipErr}</p>}
              <button className="btn btn-stamp-green" onClick={submitCheckout}>
                Stamp — Check Out
              </button>
            </div>
          )}
          {onLoan && (
            <button
              className="btn btn-stamp-red"
              onClick={() => {
                onReturn(pub.ref);
              }}
            >
              Stamp — Return{loan.overdue > 0 ? ` (pay $${loan.penalty.toFixed(2)})` : ""}
            </button>
          )}

          {!confirmRemove ? (
            <button className="btn btn-ghost" onClick={() => setConfirmRemove(true)}>
              Remove from catalog
            </button>
          ) : (
            <div className="confirm-row">
              <span>Remove permanently?</span>
              <button
                className="btn btn-ghost-danger"
                onClick={() => {
                  onRemove(pub.ref);
                }}
              >
                Yes, remove
              </button>
              <button className="btn btn-ghost" onClick={() => setConfirmRemove(false)}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Add New Publication — blank index card form
   ============================================================ */
function AddForm({ onAdd, onCancel }) {
  const [type, setType] = useState("B");
  const [shelfId, setShelfId] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState("");

  function submit() {
    const shelf = shelfId.trim().toUpperCase();
    if (shelf.length !== 4) {
      setError("Shelf ID must be exactly 4 characters (e.g. C544).");
      return;
    }
    if (!title.trim()) {
      setError("Title can't be empty.");
      return;
    }
    if (type === "B" && !author.trim()) {
      setError("Author can't be empty for a book.");
      return;
    }
    onAdd({ type, shelfId: shelf, title: title.trim(), author: author.trim() });
  }

  return (
    <div className="drawer-overlay" onClick={onCancel}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <button className="drawer-close" onClick={onCancel} aria-label="Close">
          ×
        </button>
        <p className="slip-eyebrow">New Accession Card</p>
        <h2 className="slip-title">Add to the catalog</h2>

        <div className="form-grid">
          <label className="type-toggle">
            <span>Type</span>
            <div className="toggle-row">
              <button
                type="button"
                className={type === "B" ? "toggle-btn active" : "toggle-btn"}
                onClick={() => setType("B")}
              >
                Book
              </button>
              <button
                type="button"
                className={type === "P" ? "toggle-btn active" : "toggle-btn"}
                onClick={() => setType("P")}
              >
                Publication
              </button>
            </div>
          </label>

          <label>
            Shelf ID (4 characters)
            <input
              value={shelfId}
              maxLength={4}
              placeholder="C544"
              onChange={(e) => setShelfId(e.target.value.toUpperCase())}
            />
          </label>

          <label>
            Title
            <input value={title} placeholder="Publication title" onChange={(e) => setTitle(e.target.value)} />
          </label>

          {type === "B" && (
            <label>
              Author
              <input value={author} placeholder="Author name" onChange={(e) => setAuthor(e.target.value)} />
            </label>
          )}
        </div>

        {error && <p className="field-error">{error}</p>}

        <div className="slip-actions">
          <button className="btn btn-stamp-green" onClick={submit}>
            Stamp — Add to Catalog
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Toast
   ============================================================ */
function Toast({ message }) {
  if (!message) return null;
  return <div className="toast">{message}</div>;
}

/* ============================================================
   Main App
   ============================================================ */
export default function SenecaLibrary() {
  const [catalog, setCatalog] = useState(() => parseCatalog(RAW_DATA));
  const [today, setToday] = useState("2023-08-10");
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog
      .filter((p) => p.ref !== 0)
      .filter((p) => (typeFilter === "all" ? true : p.type === typeFilter))
      .filter((p) => {
        if (statusFilter === "all") return true;
        const onLoan = p.membership !== 0;
        return statusFilter === "onloan" ? onLoan : !onLoan;
      })
      .filter((p) => (q ? p.title.toLowerCase().includes(q) : true));
  }, [catalog, query, typeFilter, statusFilter]);

  const stats = useMemo(() => {
    const active = catalog.filter((p) => p.ref !== 0);
    const onLoan = active.filter((p) => p.membership !== 0).length;
    return { total: active.length, onLoan, available: active.length - onLoan };
  }, [catalog]);

  const nextRef = useMemo(() => Math.max(0, ...catalog.map((p) => p.ref)) + 1, [catalog]);

  function handleCheckout(ref, membership) {
    setCatalog((cur) => cur.map((p) => (p.ref === ref ? { ...p, membership, date: today } : p)));
    setSelected((s) => (s ? { ...s, membership, date: today } : s));
    showToast(`Checked out — member #${membership}`);
    setTimeout(() => setSelected(null), 550);
  }

  function handleReturn(ref) {
    const pub = catalog.find((p) => p.ref === ref);
    const loan = pub ? computeLoan(pub, today) : null;
    setCatalog((cur) => cur.map((p) => (p.ref === ref ? { ...p, membership: 0, date: today } : p)));
    showToast(
      loan && loan.penalty > 0
        ? `Returned — $${loan.penalty.toFixed(2)} penalty (${loan.overdue}d late)`
        : "Returned — thank you!"
    );
    setTimeout(() => setSelected(null), 550);
  }

  function handleRemove(ref) {
    setCatalog((cur) => cur.map((p) => (p.ref === ref ? { ...p, ref: 0 } : p)));
    showToast("Removed from catalog");
    setSelected(null);
  }

  function handleAdd({ type, shelfId, title, author }) {
    const pub = { ref: nextRef, type, shelfId, title, membership: 0, date: today, author: author || "" };
    setCatalog((cur) => [pub, ...cur]);
    showToast(`Added — Ref #${nextRef}`);
    setShowAdd(false);
  }

  return (
    <div className="app-root">
      <style>{`
        ${FONT_IMPORT}
        :root {
          --forest: #1f3d30;
          --forest-deep: #16291f;
          --parchment: #f1e8cf;
          --parchment-dim: #e7dcbc;
          --ink: #23241f;
          --brass: #b08d4f;
          --brass-light: #d8bd85;
          --stamp-red: #9c3d33;
          --stamp-green: #2f6f4e;
          --paper-bg: #e9e2cd;
        }
        .app-root {
          font-family: 'IBM Plex Sans', sans-serif;
          background: var(--paper-bg);
          background-image:
            radial-gradient(rgba(31,61,48,0.04) 1px, transparent 1px);
          background-size: 14px 14px;
          color: var(--ink);
          min-height: 100vh;
          padding: 0 0 64px 0;
        }
        .header {
          background: var(--forest);
          background-image: linear-gradient(180deg, var(--forest) 0%, var(--forest-deep) 100%);
          color: var(--parchment);
          padding: 28px 32px 22px;
          border-bottom: 6px solid var(--brass);
          position: relative;
        }
        .header-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          max-width: 1100px;
          margin: 0 auto;
        }
        .wordmark {
          font-family: 'Fraunces', serif;
          font-weight: 700;
          font-size: 30px;
          letter-spacing: 0.01em;
        }
        .wordmark span { color: var(--brass-light); font-style: italic; font-weight: 400; }
        .tagline {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--brass-light);
          margin-top: 4px;
        }
        .clock {
          font-family: 'IBM Plex Mono', monospace;
          background: var(--parchment);
          color: var(--ink);
          border: 2px solid var(--brass);
          border-radius: 3px;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          gap: 10px;
          transform: rotate(-1.2deg);
          box-shadow: 2px 3px 0 rgba(0,0,0,0.25);
        }
        .clock span.lbl {
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--stamp-red);
          font-weight: 600;
        }
        .clock input {
          font-family: 'IBM Plex Mono', monospace;
          border: none;
          background: transparent;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
          width: 122px;
        }
        .stats-row {
          max-width: 1100px;
          margin: 18px auto 0;
          display: flex;
          gap: 22px;
          flex-wrap: wrap;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: var(--parchment-dim);
        }
        .stats-row strong { color: var(--brass-light); font-size: 14px; }

        .toolbar {
          max-width: 1100px;
          margin: 26px auto 18px;
          padding: 0 32px;
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          align-items: center;
        }
        .search-input {
          flex: 1 1 240px;
          font-family: 'IBM Plex Sans', sans-serif;
          padding: 10px 14px;
          border: 1.5px solid var(--ink);
          border-radius: 2px;
          background: var(--parchment);
          font-size: 14px;
        }
        .search-input:focus { outline: 2px solid var(--forest); outline-offset: 1px; }
        select.filter {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 9px 10px;
          border: 1.5px solid var(--ink);
          border-radius: 2px;
          background: var(--parchment);
        }
        .btn-add {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-weight: 600;
          background: var(--forest);
          color: var(--parchment);
          border: none;
          border-radius: 2px;
          padding: 11px 18px;
          cursor: pointer;
          transition: transform 0.12s ease;
        }
        .btn-add:hover { transform: translateY(-1px); background: var(--forest-deep); }

        .grid {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 32px;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
          gap: 18px;
        }
        .empty-state {
          max-width: 1100px;
          margin: 40px auto;
          padding: 0 32px;
          font-family: 'IBM Plex Mono', monospace;
          color: #7a7362;
          text-align: center;
        }

        .card {
          position: relative;
          text-align: left;
          background: var(--parchment);
          border: 1px solid #c9bd97;
          border-radius: 2px;
          padding: 18px 16px 16px;
          cursor: pointer;
          font-family: inherit;
          box-shadow: 1px 2px 0 rgba(35,36,31,0.06);
          transition: transform 0.12s ease, box-shadow 0.12s ease;
          display: flex;
          flex-direction: column;
          min-height: 168px;
        }
        .card:hover {
          transform: translateY(-3px);
          box-shadow: 3px 6px 0 rgba(35,36,31,0.14);
        }
        .card-hole {
          position: absolute;
          top: 8px;
          left: 50%;
          transform: translateX(-50%);
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--paper-bg);
          border: 1px solid #b7ab84;
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          color: #7a7362;
          margin-top: 6px;
        }
        .shelf-id {
          font-weight: 600;
          color: var(--forest);
          background: rgba(31,61,48,0.08);
          padding: 1px 6px;
          border-radius: 2px;
        }
        .card-type {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-top: 10px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--brass);
        }
        .card-title {
          font-family: 'Fraunces', serif;
          font-weight: 600;
          font-size: 17px;
          line-height: 1.28;
          margin: 8px 0 4px;
          color: var(--ink);
        }
        .card-author {
          font-family: 'IBM Plex Mono', monospace;
          font-style: italic;
          font-size: 12px;
          color: #5c5646;
          margin: 0;
        }
        .card-bottom { margin-top: auto; padding-top: 12px; }
        .stamp {
          display: inline-block;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          border: 2px solid;
          border-radius: 2px;
          padding: 3px 8px;
          transform: rotate(-3deg);
          opacity: 0.88;
        }

        .drawer-overlay {
          position: fixed;
          inset: 0;
          background: rgba(22, 25, 20, 0.55);
          display: flex;
          justify-content: flex-end;
          z-index: 50;
        }
        .drawer {
          width: min(420px, 100%);
          height: 100%;
          background: var(--parchment);
          padding: 34px 30px;
          overflow-y: auto;
          position: relative;
          border-left: 5px solid var(--brass);
        }
        .drawer-close {
          position: absolute;
          top: 18px;
          right: 20px;
          background: none;
          border: none;
          font-size: 26px;
          line-height: 1;
          cursor: pointer;
          color: var(--ink);
        }
        .slip-eyebrow {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: var(--stamp-red);
          font-weight: 600;
          margin: 0 0 6px;
        }
        .slip-title {
          font-family: 'Fraunces', serif;
          font-size: 26px;
          font-weight: 700;
          margin: 0 0 2px;
          line-height: 1.15;
        }
        .slip-author {
          font-family: 'IBM Plex Mono', monospace;
          font-style: italic;
          color: #5c5646;
          margin: 0 0 20px;
        }
        .slip-table {
          border-top: 1.5px dashed #b7ab84;
          margin-top: 18px;
        }
        .slip-table > div {
          display: flex;
          justify-content: space-between;
          padding: 9px 0;
          border-bottom: 1.5px dashed #b7ab84;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
        }
        .slip-table span { color: #7a7362; }
        .penalty { color: var(--stamp-red); }
        .slip-actions { margin-top: 26px; display: flex; flex-direction: column; gap: 12px; }
        .checkout-form { display: flex; flex-direction: column; gap: 8px; }
        .checkout-form label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #5c5646;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .checkout-form input {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 15px;
          padding: 10px 12px;
          border: 1.5px solid var(--ink);
          border-radius: 2px;
          background: #fff;
        }
        .field-error {
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: 12px;
          color: var(--stamp-red);
          margin: 2px 0 0;
        }
        .btn {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 12px 16px;
          border-radius: 2px;
          cursor: pointer;
          border: 2px solid;
          background: transparent;
        }
        .btn-stamp-green { color: var(--stamp-green); border-color: var(--stamp-green); }
        .btn-stamp-green:hover { background: var(--stamp-green); color: var(--parchment); }
        .btn-stamp-red { color: var(--stamp-red); border-color: var(--stamp-red); }
        .btn-stamp-red:hover { background: var(--stamp-red); color: var(--parchment); }
        .btn-ghost { color: #7a7362; border-color: #c9bd97; }
        .btn-ghost:hover { border-color: var(--ink); color: var(--ink); }
        .btn-ghost-danger { color: var(--stamp-red); border-color: var(--stamp-red); }
        .confirm-row {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
        }

        .form-grid { display: flex; flex-direction: column; gap: 16px; margin-top: 20px; }
        .form-grid label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #5c5646;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .form-grid input {
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: 15px;
          padding: 10px 12px;
          border: 1.5px solid var(--ink);
          border-radius: 2px;
          background: #fff;
        }
        .toggle-row { display: flex; gap: 8px; }
        .toggle-btn {
          flex: 1;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 9px 0;
          border: 1.5px solid var(--ink);
          background: #fff;
          border-radius: 2px;
          cursor: pointer;
        }
        .toggle-btn.active { background: var(--forest); color: var(--parchment); border-color: var(--forest); }

        .toast {
          position: fixed;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%) rotate(-1deg);
          background: var(--forest);
          color: var(--parchment);
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
          font-weight: 600;
          padding: 12px 20px;
          border-radius: 2px;
          border: 2px solid var(--brass);
          box-shadow: 2px 3px 0 rgba(0,0,0,0.3);
          z-index: 60;
        }

        @media (max-width: 520px) {
          .header { padding: 22px 18px 18px; }
          .toolbar, .grid, .empty-state { padding-left: 18px; padding-right: 18px; }
          .drawer { width: 100%; padding: 26px 20px; }
        }
      `}</style>

      <header className="header">
        <div className="header-row">
          <div>
            <div className="wordmark">
              Seneca <span>Library</span>
            </div>
            <p className="tagline">Catalog · Loans · Returns</p>
          </div>
          <div className="clock">
            <span className="lbl">Today</span>
            <input type="date" value={today} onChange={(e) => setToday(e.target.value)} />
          </div>
        </div>
        <div className="stats-row">
          <div><strong>{stats.total}</strong> in catalog</div>
          <div><strong>{stats.available}</strong> available</div>
          <div><strong>{stats.onLoan}</strong> on loan</div>
        </div>
      </header>

      <div className="toolbar">
        <input
          className="search-input"
          placeholder="Search by title…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className="filter" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="all">All types</option>
          <option value="B">Books</option>
          <option value="P">Publications</option>
        </select>
        <select className="filter" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">Any status</option>
          <option value="available">Available</option>
          <option value="onloan">On loan</option>
        </select>
        <button className="btn-add" onClick={() => setShowAdd(true)}>
          + Add Publication
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="empty-state">No matches — try a different search or filter.</p>
      ) : (
        <div className="grid">
          {filtered.slice(0, 90).map((pub) => (
            <PublicationCard key={pub.ref} pub={pub} onOpen={setSelected} />
          ))}
        </div>
      )}
      {filtered.length > 90 && (
        <p className="empty-state">Showing first 90 of {filtered.length} matches — refine your search to see more.</p>
      )}

      {selected && (
        <DetailDrawer
          pub={catalog.find((p) => p.ref === selected.ref) || selected}
          today={today}
          onClose={() => setSelected(null)}
          onCheckout={handleCheckout}
          onReturn={handleReturn}
          onRemove={handleRemove}
        />
      )}
      {showAdd && <AddForm onAdd={handleAdd} onCancel={() => setShowAdd(false)} />}

      <Toast message={toast} />
    </div>
  );
}
