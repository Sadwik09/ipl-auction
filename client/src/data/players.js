const STAR_PHOTOS = {
  'Virat Kohli': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Rohit Sharma': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'MS Dhoni': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Jasprit Bumrah': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Rishabh Pant': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Hardik Pandya': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'KL Rahul': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Ravindra Jadeja': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Shubman Gill': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Yashasvi Jaiswal': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Pat Cummins': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Mitchell Starc': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Jos Buttler': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Rashid Khan': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Kagiso Rabada': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Travis Head': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Suryakumar Yadav': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Arshdeep Singh': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Bhuvneshwar Kumar': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Axar Patel': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Sanju Samson': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Shivam Dube': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Ishan Kishan': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Abhishek Sharma': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Nitish Kumar Reddy': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Heinrich Klaasen': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Ajinkya Rahane': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Shreyas Iyer': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Rinku Singh': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Prithvi Shaw': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'David Miller': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Nicholas Pooran': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Shimron Hetmyer': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Riyan Parag': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Tilak Varma': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Manish Pandey': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Trent Boult': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Josh Hazlewood': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Jofra Archer': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Sam Curran': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Marcus Stoinis': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Mitchell Marsh': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Jason Holder': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Sunil Narine': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Yuzvendra Chahal': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Kuldeep Yadav': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Glenn Phillips': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Mohammed Siraj': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Prasidh Krishna': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Phil Salt': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Devdutt Padikkal': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Tim David': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Aiden Markram': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
  'Arjun Tendulkar': 'https://images.unsplash.com/photo-1535968433491-efbbca0338d7?w=200&h=200&fit=crop',
};

export function getPhoto(name, team = null) {
  // Try local image first (if team is provided)
  if (team) {
    const localPath = `/players/${team.toLowerCase()}/${name.toLowerCase().replace(/\s+/g, '-')}.jpg`;
    return localPath; // Return this path, browser will fall back if it doesn't exist (onError in PlayerPhoto)
  }
  
  // Fall back to online STAR_PHOTOS
  if (STAR_PHOTOS[name]) return STAR_PHOTOS[name];
  
  // Final fallback: DiceBear avatar
  return `https://api.dicebear.com/8.x/avataaars/svg?seed=${encodeURIComponent(name)}&backgroundColor=111827&radius=50`;
}

const RAW = [
  // CSK
  ['Ruturaj Gaikwad','CSK','Batter','Indian'],['MS Dhoni','CSK','Wicketkeeper','Indian'],['Sanju Samson','CSK','Wicketkeeper','Indian'],['Dewald Brevis','CSK','Batter','Overseas'],['Ayush Mhatre','CSK','Batter','Indian'],['Kartik Sharma','CSK','Wicketkeeper','Indian'],['Sarfaraz Khan','CSK','Batter','Indian'],['Urvil Patel','CSK','Wicketkeeper','Indian'],['Anshul Kamboj','CSK','All-Rounder','Indian'],['Jamie Overton','CSK','All-Rounder','Overseas'],['Ramakrishna Ghosh','CSK','All-Rounder','Indian'],['Prashant Veer','CSK','All-Rounder','Indian'],['Matthew Short','CSK','All-Rounder','Overseas'],['Aman Khan','CSK','All-Rounder','Indian'],['Zak Foulkes','CSK','All-Rounder','Overseas'],['Shivam Dube','CSK','All-Rounder','Indian'],['Khaleel Ahmed','CSK','Bowler','Indian'],['Noor Ahmad','CSK','Bowler','Overseas'],['Mukesh Choudhary','CSK','Bowler','Indian'],['Nathan Ellis','CSK','Bowler','Overseas'],['Shreyas Gopal','CSK','Bowler','Indian'],['Gurjapneet Singh','CSK','Bowler','Indian'],['Akeal Hosein','CSK','Bowler','Overseas'],['Matt Henry','CSK','Bowler','Overseas'],['Rahul Chahar','CSK','Bowler','Indian'],
  // MI
  ['Rohit Sharma','MI','Batter','Indian'],['Suryakumar Yadav','MI','Batter','Indian'],['Robin Minz','MI','Wicketkeeper','Indian'],['Sherfane Rutherford','MI','Batter','Overseas'],['Ryan Rickelton','MI','Wicketkeeper','Overseas'],['Quinton de Kock','MI','Wicketkeeper','Overseas'],['Danish Malewar','MI','Batter','Indian'],['Tilak Varma','MI','Batter','Indian'],['Hardik Pandya','MI','All-Rounder','Indian'],['Naman Dhir','MI','All-Rounder','Indian'],['Mitchell Santner','MI','All-Rounder','Overseas'],['Raj Angad Bawa','MI','All-Rounder','Indian'],['Atharva Ankolekar','MI','All-Rounder','Indian'],['Mayank Rawat','MI','All-Rounder','Indian'],['Corbin Bosch','MI','All-Rounder','Overseas'],['Will Jacks','MI','All-Rounder','Overseas'],['Shardul Thakur','MI','All-Rounder','Indian'],['Jasprit Bumrah','MI','Bowler','Indian'],['Trent Boult','MI','Bowler','Overseas'],['Deepak Chahar','MI','Bowler','Indian'],['Mayank Markande','MI','Bowler','Indian'],['Ashwani Kumar','MI','Bowler','Indian'],['Mohammad Izhar','MI','Bowler','Indian'],['Raghu Sharma','MI','Bowler','Indian'],
  // RCB
  ['Virat Kohli','RCB','Batter','Indian'],['Phil Salt','RCB','Wicketkeeper','Overseas'],['Devdutt Padikkal','RCB','Batter','Indian'],['Rajat Patidar','RCB','Batter','Indian'],['Jitesh Sharma','RCB','Wicketkeeper','Indian'],['Jordan Cox','RCB','Wicketkeeper','Overseas'],['Krunal Pandya','RCB','All-Rounder','Indian'],['Tim David','RCB','All-Rounder','Overseas'],['Romario Shepherd','RCB','All-Rounder','Overseas'],['Jacob Bethell','RCB','All-Rounder','Overseas'],['Venkatesh Iyer','RCB','All-Rounder','Indian'],['Satvik Deswal','RCB','All-Rounder','Indian'],['Mangesh Yadav','RCB','All-Rounder','Indian'],['Vicky Ostwal','RCB','All-Rounder','Indian'],['Vihaan Malhotra','RCB','All-Rounder','Indian'],['Kanishk Chouhan','RCB','All-Rounder','Indian'],['Bhuvneshwar Kumar','RCB','Bowler','Indian'],['Josh Hazlewood','RCB','Bowler','Overseas'],['Yash Dayal','RCB','Bowler','Indian'],['Nuwan Thushara','RCB','Bowler','Overseas'],['Suyash Sharma','RCB','Bowler','Indian'],['Rasikh Dar','RCB','Bowler','Indian'],['Jacob Duffy','RCB','Bowler','Overseas'],['Abhinandan Singh','RCB','Bowler','Indian'],
  // KKR
  ['Ajinkya Rahane','KKR','Batter','Indian'],['Angkrish Raghuvanshi','KKR','Batter','Indian'],['Manish Pandey','KKR','Batter','Indian'],['Rinku Singh','KKR','Batter','Indian'],['Rovman Powell','KKR','Batter','Overseas'],['Finn Allen','KKR','Wicketkeeper','Overseas'],['Tim Seifert','KKR','Wicketkeeper','Overseas'],['Tejasvi Singh','KKR','Wicketkeeper','Indian'],['Rahul Tripathi','KKR','Batter','Indian'],['Cameron Green','KKR','Batter','Overseas'],['Anukul Roy','KKR','All-Rounder','Indian'],['Sarthak Ranjan','KKR','All-Rounder','Indian'],['Daksh Kamra','KKR','All-Rounder','Indian'],['Rachin Ravindra','KKR','All-Rounder','Overseas'],['Ramandeep Singh','KKR','All-Rounder','Indian'],['Vaibhav Arora','KKR','Bowler','Indian'],['Matheesha Pathirana','KKR','Bowler','Overseas'],['Kartik Tyagi','KKR','Bowler','Indian'],['Prashant Solanki','KKR','Bowler','Indian'],['Akash Deep','KKR','Bowler','Indian'],['Harshit Rana','KKR','Bowler','Indian'],['Umran Malik','KKR','Bowler','Indian'],['Sunil Narine','KKR','Bowler','Overseas'],['Varun Chakravarthy','KKR','Bowler','Indian'],
  // SRH
  ['Ishan Kishan','SRH','Wicketkeeper','Indian'],['Aniket Verma','SRH','Batter','Indian'],['Smaran Ravichandran','SRH','Batter','Indian'],['Salil Arora','SRH','Wicketkeeper','Indian'],['Heinrich Klaasen','SRH','Wicketkeeper','Overseas'],['Travis Head','SRH','Batter','Overseas'],['Harshal Patel','SRH','All-Rounder','Indian'],['Kamindu Mendis','SRH','All-Rounder','Overseas'],['Harsh Dubey','SRH','All-Rounder','Indian'],['Brydon Carse','SRH','All-Rounder','Overseas'],['Shivang Kumar','SRH','All-Rounder','Indian'],['Liam Livingstone','SRH','All-Rounder','Overseas'],['Jack Edwards','SRH','All-Rounder','Overseas'],['Abhishek Sharma','SRH','All-Rounder','Indian'],['Nitish Kumar Reddy','SRH','All-Rounder','Indian'],['Pat Cummins','SRH','Bowler','Overseas'],['Zeeshan Ansari','SRH','Bowler','Indian'],['Jaydev Unadkat','SRH','Bowler','Indian'],['Eshan Malinga','SRH','Bowler','Overseas'],['Sakib Hussain','SRH','Bowler','Indian'],['Onkar Tarmale','SRH','Bowler','Indian'],['Amit Kumar','SRH','Bowler','Indian'],['Praful Hinge','SRH','Bowler','Indian'],['Shivam Mavi','SRH','Bowler','Indian'],
  // DC
  ['KL Rahul','DC','Wicketkeeper','Indian'],['Karun Nair','DC','Batter','Indian'],['David Miller','DC','Batter','Overseas'],['Ben Duckett','DC','Wicketkeeper','Overseas'],['Pathum Nissanka','DC','Batter','Overseas'],['Sahil Parakh','DC','Batter','Indian'],['Prithvi Shaw','DC','Batter','Indian'],['Abishek Porel','DC','Wicketkeeper','Indian'],['Tristan Stubbs','DC','Wicketkeeper','Overseas'],['Axar Patel','DC','All-Rounder','Indian'],['Sameer Rizvi','DC','All-Rounder','Indian'],['Ashutosh Sharma','DC','All-Rounder','Indian'],['Vipraj Nigam','DC','All-Rounder','Indian'],['Ajay Mandal','DC','All-Rounder','Indian'],['Tripurana Vijay','DC','All-Rounder','Indian'],['Madhav Tiwari','DC','All-Rounder','Indian'],['Auqib Dar','DC','All-Rounder','Indian'],['Nitish Rana','DC','All-Rounder','Indian'],['Mitchell Starc','DC','Bowler','Overseas'],['T. Natarajan','DC','Bowler','Indian'],['Mukesh Kumar','DC','Bowler','Indian'],['Dushmantha Chameera','DC','Bowler','Overseas'],['Lungi Ngidi','DC','Bowler','Overseas'],['Kyle Jamieson','DC','Bowler','Overseas'],['Kuldeep Yadav','DC','Bowler','Indian'],
  // LSG
  ['Rishabh Pant','LSG','Wicketkeeper','Indian'],['Aiden Markram','LSG','Batter','Overseas'],['Himmat Singh','LSG','Batter','Indian'],['Matthew Breetzke','LSG','Batter','Overseas'],['Mukul Choudhary','LSG','Wicketkeeper','Indian'],['Akshat Raghuwanshi','LSG','Batter','Indian'],['Josh Inglis','LSG','Wicketkeeper','Overseas'],['Nicholas Pooran','LSG','Wicketkeeper','Overseas'],['Mitchell Marsh','LSG','All-Rounder','Overseas'],['Abdul Samad','LSG','All-Rounder','Indian'],['Shahbaz Ahmed','LSG','All-Rounder','Indian'],['Arshin Kulkarni','LSG','All-Rounder','Indian'],['Wanindu Hasaranga','LSG','All-Rounder','Overseas'],['Ayush Badoni','LSG','All-Rounder','Indian'],['Mohammad Shami','LSG','Bowler','Indian'],['Avesh Khan','LSG','Bowler','Indian'],['M. Siddharth','LSG','Bowler','Indian'],['Digvesh Singh','LSG','Bowler','Indian'],['Akash Singh','LSG','Bowler','Indian'],['Prince Yadav','LSG','Bowler','Indian'],['Arjun Tendulkar','LSG','Bowler','Indian'],['Anrich Nortje','LSG','Bowler','Overseas'],['Naman Tiwari','LSG','Bowler','Indian'],['Mayank Yadav','LSG','Bowler','Indian'],['Mohsin Khan','LSG','Bowler','Indian'],
  // RR
  ['Riyan Parag','RR','Batter','Indian'],['Shubham Dubey','RR','Batter','Indian'],['Vaibhav Suryavanshi','RR','Batter','Indian'],['Donovan Ferreira','RR','Wicketkeeper','Overseas'],['Lhuan-dre Pretorius','RR','Wicketkeeper','Overseas'],['Ravi Singh','RR','Batter','Indian'],['Aman Rao Perala','RR','Batter','Indian'],['Shimron Hetmyer','RR','Batter','Overseas'],['Yashasvi Jaiswal','RR','Batter','Indian'],['Dhruv Jurel','RR','Wicketkeeper','Indian'],['Yudhvir Singh Charak','RR','All-Rounder','Indian'],['Ravindra Jadeja','RR','All-Rounder','Indian'],['Sam Curran','RR','All-Rounder','Overseas'],['Jofra Archer','RR','Bowler','Overseas'],['Tushar Deshpande','RR','Bowler','Indian'],['Kwena Maphaka','RR','Bowler','Overseas'],['Ravi Bishnoi','RR','Bowler','Indian'],['Sushant Mishra','RR','Bowler','Indian'],['Yash Raj Punia','RR','Bowler','Indian'],['Vignesh Puthur','RR','Bowler','Indian'],['Brijesh Sharma','RR','Bowler','Indian'],['Adam Milne','RR','Bowler','Overseas'],['Kuldeep Sen','RR','Bowler','Indian'],['Sandeep Sharma','RR','Bowler','Indian'],['Nandre Burger','RR','Bowler','Overseas'],
  // GT
  ['Shubman Gill','GT','Batter','Indian'],['Jos Buttler','GT','Wicketkeeper','Overseas'],['Kumar Kushagra','GT','Wicketkeeper','Indian'],['Anuj Rawat','GT','Wicketkeeper','Indian'],['Tom Banton','GT','Wicketkeeper','Overseas'],['Glenn Phillips','GT','Batter','Overseas'],['Nishant Sindhu','GT','All-Rounder','Indian'],['Washington Sundar','GT','All-Rounder','Indian'],['Mohd. Arshad Khan','GT','All-Rounder','Indian'],['Sai Kishore','GT','All-Rounder','Indian'],['Jayant Yadav','GT','All-Rounder','Indian'],['Jason Holder','GT','All-Rounder','Overseas'],['Sai Sudharsan','GT','All-Rounder','Indian'],['Shahrukh Khan','GT','All-Rounder','Indian'],['Kagiso Rabada','GT','Bowler','Overseas'],['Mohammed Siraj','GT','Bowler','Indian'],['Prasidh Krishna','GT','Bowler','Indian'],['Manav Suthar','GT','Bowler','Indian'],['Gurnoor Singh Brar','GT','Bowler','Indian'],['Ishant Sharma','GT','Bowler','Indian'],['Ashok Sharma','GT','Bowler','Indian'],['Prithvi Raj Yarra','GT','Bowler','Indian'],['Luke Wood','GT','Bowler','Overseas'],['Rahul Tewatia','GT','All-Rounder','Indian'],['Rashid Khan','GT','Bowler','Overseas'],
  // PBKS
  ['Shreyas Iyer','PBKS','Batter','Indian'],['Nehal Wadhera','PBKS','Batter','Indian'],['Vishnu Vinod','PBKS','Wicketkeeper','Indian'],['Harnoor Pannu','PBKS','Batter','Indian'],['Pyla Avinash','PBKS','Batter','Indian'],['Prabhsimran Singh','PBKS','Wicketkeeper','Indian'],['Shashank Singh','PBKS','Batter','Indian'],['Marcus Stoinis','PBKS','All-Rounder','Overseas'],['Harpreet Brar','PBKS','All-Rounder','Indian'],['Marco Jansen','PBKS','All-Rounder','Overseas'],['Azmatullah Omarzai','PBKS','All-Rounder','Overseas'],['Priyansh Arya','PBKS','All-Rounder','Indian'],['Musheer Khan','PBKS','All-Rounder','Indian'],['Suryansh Shedge','PBKS','All-Rounder','Indian'],['Mitch Owen','PBKS','All-Rounder','Overseas'],['Cooper Connolly','PBKS','All-Rounder','Overseas'],['Ben Dwarshuis','PBKS','All-Rounder','Overseas'],['Arshdeep Singh','PBKS','Bowler','Indian'],['Yuzvendra Chahal','PBKS','Bowler','Indian'],['Vyshak Vijaykumar','PBKS','Bowler','Indian'],['Yash Thakur','PBKS','Bowler','Indian'],['Xavier Bartlett','PBKS','Bowler','Overseas'],['Pravin Dubey','PBKS','Bowler','Indian'],['Vishal Nishad','PBKS','Bowler','Indian'],['Lockie Ferguson','PBKS','Bowler','Overseas'],
];

export const PLAYERS = RAW.map((p, i) => ({
  id: i,
  name: p[0],
  team: p[1],
  role: p[2],
  nationality: p[3],
  basePrice: 2000000,
  photoUrl: getPhoto(p[0], p[1]), // Pass team to getPhoto
}));

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function fmtMoney(n) {
  if (n >= 10000000) return '₹' + (n / 10000000).toFixed(1) + ' Cr';
  if (n >= 100000) return '₹' + (n / 100000).toFixed(0) + 'L';
  return '₹' + n;
}

export const ROLE_COLORS = {
  Batter: '#f4a400',
  Bowler: '#378ADD',
  'All-Rounder': '#639922',
  Wicketkeeper: '#7F77DD',
};

export const TEAM_COLORS = {
  CSK: '#FFDE00',
  RCB: '#EC1C24',
  MI: '#00447C',
  KKR: '#6B3FA0',
  SRH: '#FF7A00',
  DC: '#004B8D',
  LSG: '#1FA866',
  RR: '#EE99DD',
  GT: '#00A3E0',
  PBKS: '#C81C2E',
};

export const ROOM_FORMATS = [
  { key: 'classic', label: '100Cr, 11 Players, 4 Overseas', budget: 1000000000, maxSquad: 11, maxOverseas: 4 },
  { key: 'mega', label: '200Cr, 20 Players, 7 Overseas', budget: 2000000000, maxSquad: 20, maxOverseas: 7 },
];
export const DEFAULT_ROOM_FORMAT_KEY = 'mega';
const DEFAULT_ROOM_FORMAT = ROOM_FORMATS.find(f => f.key === DEFAULT_ROOM_FORMAT_KEY) || ROOM_FORMATS[0];

export const BUDGET = DEFAULT_ROOM_FORMAT.budget;
export const MAX_SQUAD = DEFAULT_ROOM_FORMAT.maxSquad;
export const MAX_OVERSEAS = DEFAULT_ROOM_FORMAT.maxOverseas;
export const BASE_PRICE = 2000000;
export const TIMER_MAX = 15;
