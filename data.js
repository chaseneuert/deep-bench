// Deep Bench — prompt data.
// Facts are locked through the end of the 2025-26 NBA season (June 2026),
// including the 2026 draft. Each answer line is:  Name|pct|alias;alias
// pct = estimated % of players who would give that answer (drives rarity scoring).
window.DEEP_BENCH = {
  lockedThrough: "2025-26 season",
  prompts: [
{
  id: "teams", kind: "team",
  q: "Name a current NBA team.",
  answers: `
Lakers|18
Celtics|12
Warriors|12
Bulls|9
Knicks|8
Heat|6
Spurs|4
Mavericks|3
Thunder|3
Nets|2.5
76ers|2.5
Cavaliers|2
Rockets|2
Bucks|2
Suns|2
Nuggets|2
Clippers|1.5
Raptors|1.2
Timberwolves|1
Trail Blazers|1
Pistons|1
Pacers|0.8
Hawks|0.8
Magic|0.8
Jazz|0.8
Kings|0.6
Grizzlies|0.5
Pelicans|0.5
Hornets|0.5
Wizards|0.4`
},
{
  id: "mvp", kind: "player",
  q: "Name a player who has won regular-season MVP.",
  answers: `
LeBron James|22|LeBron;King James
Michael Jordan|20|MJ;Jordan
Stephen Curry|8|Steph Curry;Steph
Nikola Jokic|7|Jokic;Joker
Kobe Bryant|6|Kobe
Shai Gilgeous-Alexander|5|SGA;Shai;Gilgeous Alexander
Giannis Antetokounmpo|5|Giannis;Greek Freak
Magic Johnson|3|Magic;Earvin Johnson
Larry Bird|3|Bird
Shaquille O'Neal|3|Shaq;Shaquille Oneal
Kevin Durant|2.5|KD
Kareem Abdul-Jabbar|2|Kareem;Lew Alcindor;Abdul Jabbar
Tim Duncan|1.5
Russell Westbrook|1.5|Russ
James Harden|1.5
Joel Embiid|1.2
Derrick Rose|1.2|D Rose
Allen Iverson|1|AI;Iverson
Dirk Nowitzki|1|Dirk
Steve Nash|0.8
Wilt Chamberlain|0.8|Wilt
Hakeem Olajuwon|0.6|Hakeem;Akeem Olajuwon
Kevin Garnett|0.5|KG
Charles Barkley|0.5|Barkley
Bill Russell|0.5
Karl Malone|0.4
David Robinson|0.3
Moses Malone|0.2
Oscar Robertson|0.2|The Big O
Bill Walton|0.15
Bob McAdoo|0.1
Dave Cowens|0.1
Willis Reed|0.1
Wes Unseld|0.1
Bob Cousy|0.1
Bob Pettit|0.1`
},
{
  id: "fmvp", kind: "player",
  q: "Name a player who has won NBA Finals MVP.",
  answers: `
LeBron James|20|LeBron;King James
Michael Jordan|18|MJ;Jordan
Kobe Bryant|7|Kobe
Stephen Curry|6|Steph Curry;Steph
Shaquille O'Neal|5|Shaq;Shaquille Oneal
Tim Duncan|4
Kevin Durant|4|KD
Magic Johnson|3|Magic;Earvin Johnson
Larry Bird|3|Bird
Kawhi Leonard|3|Kawhi
Giannis Antetokounmpo|3|Giannis;Greek Freak
Nikola Jokic|3|Jokic;Joker
Shai Gilgeous-Alexander|3|SGA;Shai;Gilgeous Alexander
Jalen Brunson|3|Brunson
Jaylen Brown|2
Dirk Nowitzki|2|Dirk
Hakeem Olajuwon|1.2|Hakeem;Akeem Olajuwon
Andre Iguodala|1|Iguodala;Iggy
Tony Parker|1
Paul Pierce|1
Chauncey Billups|0.8|Billups
Isiah Thomas|0.8
Kareem Abdul-Jabbar|0.8|Kareem;Lew Alcindor;Abdul Jabbar
James Worthy|0.5
Joe Dumars|0.4
Wilt Chamberlain|0.4|Wilt
Jerry West|0.4
Willis Reed|0.3
Moses Malone|0.3
Bill Walton|0.2
John Havlicek|0.2
Rick Barry|0.2
Dennis Johnson|0.2|DJ
Cedric Maxwell|0.1
Wes Unseld|0.1
Jo Jo White|0.1|JoJo White`
},
{
  id: "champs", kind: "team",
  q: "Name a franchise that has won an NBA championship.",
  note: "Franchises count under their current name (the 1979 Seattle SuperSonics count as the Thunder).",
  answers: `
Lakers|22
Celtics|18
Warriors|14
Bulls|12
Heat|6
Spurs|6
Knicks|4
Thunder|3
Nuggets|3
Cavaliers|3
Bucks|2.5
Pistons|2.5
Rockets|2
Mavericks|2
Raptors|2
76ers|1.5|Syracuse Nationals;Nationals
Trail Blazers|0.8
Hawks|0.4|St Louis Hawks
Wizards|0.4|Baltimore Bullets
Kings|0.3|Rochester Royals;Royals`
},
{
  id: "never", kind: "team",
  q: "Name a current franchise that has never won an NBA title.",
  note: "ABA titles don't count, so the Nets and Pacers are valid.",
  answers: `
Clippers|15
Suns|12
Jazz|10
Nets|9
Pacers|8
Magic|8
Timberwolves|7
Hornets|6
Grizzlies|6
Pelicans|6`
},
{
  id: "first", kind: "player",
  q: "Name a #1 overall draft pick from 2000 to 2026.",
  answers: `
LeBron James|15|LeBron
Victor Wembanyama|12|Wemby;Wembanyama
Zion Williamson|8|Zion
Cooper Flagg|8|Flagg
Anthony Davis|6|AD
Kyrie Irving|5|Kyrie
Anthony Edwards|5|Ant Edwards;Ant
Derrick Rose|4|D Rose
Yao Ming|4|Yao
Dwight Howard|3
Blake Griffin|3
Cade Cunningham|3|Cade
Paolo Banchero|3|Paolo
Karl-Anthony Towns|3|KAT;Karl Anthony Towns
Ben Simmons|3
Andrew Wiggins|2|Wiggins
John Wall|2
AJ Dybantsa|2|Dybantsa
Markelle Fultz|2|Fultz
Deandre Ayton|1.5|Ayton
Greg Oden|1.5|Oden
Anthony Bennett|1
Zaccharie Risacher|0.8|Risacher;Zach Risacher
Kwame Brown|0.6
Andrea Bargnani|0.5|Bargnani
Andrew Bogut|0.5|Bogut
Kenyon Martin|0.4`
},
{
  id: "roy", kind: "player",
  q: "Name a Rookie of the Year winner from 2000 to 2026.",
  answers: `
LeBron James|12|LeBron
Victor Wembanyama|10|Wemby;Wembanyama
Luka Doncic|9|Luka
Kevin Durant|7|KD
Cooper Flagg|6|Flagg
Derrick Rose|5|D Rose
Ja Morant|5|Ja
LaMelo Ball|5|Melo Ball;LaMelo
Blake Griffin|4
Kyrie Irving|4|Kyrie
Paolo Banchero|3|Paolo
Damian Lillard|3|Dame;Lillard
Chris Paul|3|CP3
Ben Simmons|3
Karl-Anthony Towns|2.5|KAT;Karl Anthony Towns
Andrew Wiggins|2|Wiggins
Scottie Barnes|2
Pau Gasol|1.5|Pau
Stephon Castle|1.5
Amar'e Stoudemire|1|Amare Stoudemire;Stoudemire;Amare
Tyreke Evans|0.8
Brandon Roy|0.8
Malcolm Brogdon|0.6|Brogdon
Michael Carter-Williams|0.5|MCW;Michael Carter Williams
Emeka Okafor|0.4|Okafor
Elton Brand|0.4
Steve Francis|0.4
Mike Miller|0.3`
},
{
  id: "dpoy", kind: "player",
  q: "Name a player who has won Defensive Player of the Year.",
  answers: `
Victor Wembanyama|10|Wemby;Wembanyama
Rudy Gobert|10|Gobert
Giannis Antetokounmpo|6|Giannis;Greek Freak
Michael Jordan|6|MJ
Kawhi Leonard|6|Kawhi
Dwight Howard|6
Draymond Green|6|Draymond
Dennis Rodman|5|Rodman
Dikembe Mutombo|4|Mutombo;Deke
Hakeem Olajuwon|4|Hakeem;Akeem Olajuwon
Ben Wallace|4|Big Ben
Kevin Garnett|3|KG
Marcus Smart|3
Evan Mobley|2.5|Mobley
Jaren Jackson Jr.|2|JJJ;Triple J;Jaren Jackson
Gary Payton|2|The Glove
Alonzo Mourning|2|Zo;Mourning
Ron Artest|1.5|Metta World Peace;Metta Sandiford-Artest;Artest
David Robinson|1.5
Joakim Noah|1|Noah
Tyson Chandler|1
Marc Gasol|1
Marcus Camby|0.6|Camby
Michael Cooper|0.4
Mark Eaton|0.3
Sidney Moncrief|0.2|Moncrief
Alvin Robertson|0.2`
},
{
  id: "30k", kind: "player",
  q: "Name a player with 30,000+ career regular-season points.",
  note: "Through the 2025-26 season. James Harden was still short of 30,000 at that point.",
  answers: `
LeBron James|35|LeBron
Michael Jordan|20|MJ;Jordan
Kobe Bryant|18|Kobe
Kareem Abdul-Jabbar|10|Kareem;Lew Alcindor;Abdul Jabbar
Kevin Durant|7|KD
Karl Malone|4|The Mailman
Dirk Nowitzki|3|Dirk
Wilt Chamberlain|3|Wilt`
},
{
  id: "70pts", kind: "player",
  q: "Name a player who has scored 70+ points in an NBA game.",
  answers: `
Kobe Bryant|30|Kobe
Wilt Chamberlain|25|Wilt
Luka Doncic|10|Luka
Bam Adebayo|9|Bam
Devin Booker|7|Booker
Joel Embiid|5|Embiid
Damian Lillard|4|Dame;Lillard
Donovan Mitchell|3|Spida
David Robinson|1.5
David Thompson|1|Skywalker
Elgin Baylor|1|Baylor`
},
{
  id: "coach", kind: "player",
  q: "Name a head coach who has won an NBA title since 1980.",
  answers: `
Phil Jackson|25
Gregg Popovich|18|Pop;Popovich
Steve Kerr|12|Kerr
Pat Riley|9|Riley
Erik Spoelstra|6|Spo;Spoelstra
Joe Mazzulla|3|Mazzulla
Tyronn Lue|3|Ty Lue
Doc Rivers|3
Michael Malone|2.5|Mike Malone
Chuck Daly|2
Mike Budenholzer|2|Bud;Budenholzer
Nick Nurse|2
Mike Brown|2
Rick Carlisle|1.5|Carlisle
Frank Vogel|1.5|Vogel
Mark Daigneault|1.5|Daigneault
Rudy Tomjanovich|1|Rudy T;Tomjanovich
Larry Brown|1
K.C. Jones|0.6|KC Jones
Billy Cunningham|0.4
Paul Westhead|0.3|Westhead
Bill Fitch|0.3`
},
{
  id: "dunk", kind: "player",
  q: "Name a Slam Dunk Contest champion.",
  note: "Aaron Gordon never won it.",
  answers: `
Michael Jordan|18|MJ
Vince Carter|14|Vinsanity
Zach LaVine|8|LaVine
Dwight Howard|6
Nate Robinson|6
Blake Griffin|6
Kobe Bryant|6|Kobe
Dominique Wilkins|5|Nique;Dominique
Mac McClung|5|McClung
Spud Webb|3
Donovan Mitchell|3|Spida
John Wall|2
Gerald Green|2
Jason Richardson|1.5|J-Rich;J Rich
Obi Toppin|1|Toppin
Derrick Jones Jr.|1|Derrick Jones;Airplane Mode
Isaiah Rider|1|J.R. Rider;JR Rider
Josh Smith|0.8
Dee Brown|0.8
Larry Nance|0.6|Larry Nance Sr
Harold Miner|0.5|Baby Jordan
Brent Barry|0.5
Keshad Johnson|0.5
Cedric Ceballos|0.4|Ceballos
Desmond Mason|0.4
Terrence Ross|0.4
Anfernee Simons|0.4|Ant Simons
Fred Jones|0.3
Kenny Walker|0.3|Sky Walker
Jeremy Evans|0.3
Glenn Robinson III|0.3
Hamidou Diallo|0.3|Diallo`
},
{
  id: "asmvp", kind: "player",
  q: "Name an All-Star Game MVP from 2000 to 2026.",
  answers: `
Kobe Bryant|14|Kobe
LeBron James|12|LeBron
Stephen Curry|7|Steph Curry;Steph
Kevin Durant|7|KD
Shaquille O'Neal|6|Shaq;Shaquille Oneal
Russell Westbrook|4|Russ
Allen Iverson|4|AI;Iverson
Giannis Antetokounmpo|4|Giannis;Greek Freak
Anthony Edwards|4|Ant Edwards;Ant
Kawhi Leonard|3|Kawhi
Kyrie Irving|3|Kyrie
Jayson Tatum|3|Tatum
Damian Lillard|2.5|Dame;Lillard
Anthony Davis|2.5|AD
Dwyane Wade|2|D Wade;Wade
Chris Paul|2|CP3
Tim Duncan|1.5
Kevin Garnett|1|KG`
},
{
  id: "6moy", kind: "player",
  q: "Name a Sixth Man of the Year winner from 2010 to 2026.",
  answers: `
Lou Williams|12|Lou Will;Sweet Lou
Jamal Crawford|12|Crawford
James Harden|12|Harden
Tyler Herro|8|Herro
Payton Pritchard|6|Pritchard
J.R. Smith|5|JR Smith
Lamar Odom|5|Odom
Jordan Clarkson|4|Clarkson
Naz Reid|4
Eric Gordon|3
Montrezl Harrell|3|Trez;Harrell
Malcolm Brogdon|3|Brogdon
Keldon Johnson|3`
},
{
  id: "3pt", kind: "player",
  q: "Name a 3-Point Contest champion from 2010 to 2026.",
  answers: `
Stephen Curry|25|Steph Curry;Steph
Damian Lillard|10|Dame;Lillard
Klay Thompson|8|Klay
Devin Booker|7|Booker
Kyrie Irving|5|Kyrie
Tyler Herro|4|Herro
Karl-Anthony Towns|4|KAT;Karl Anthony Towns
Buddy Hield|3|Hield
Kevin Love|2
Paul Pierce|2
Joe Harris|2
Eric Gordon|1.5
Marco Belinelli|1|Belinelli
James Jones|0.8`
}
  ]
};
