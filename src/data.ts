import { TimelineEvent, MapMarker, QuizQuestion, ReferenceItem } from './types';

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 't1',
    year: 1948,
    title: 'The Election of Apartheid',
    shortDesc: 'The National Party wins and officially turns racism into national laws.',
    fullDesc: 'The all-white National Party wins South Africa\'s parliamentary election under Dr. D.F. Malan. They campaigned on the platform of "Apartheid" (which means "apartness" in the Afrikaans language). They began passing strict laws to separate people by racial groups, guaranteeing that the white minority would keep control over South Africa\'s wealth, fertile lands, and mines.',
    category: 'policy',
    location: 'Pretoria'
  },
  {
    id: 't2',
    year: 1950,
    title: 'Grouping and Segregation Acts',
    shortDesc: 'Rules are passed to split South Africans into four official racial groups.',
    fullDesc: 'The Population Registration Act classified every citizen as either Black (African), White, Coloured (mixed heritage), or Asian/Indian. Soon after, the Group Areas Act forced different races to live in strictly separated communities. Over 3.5 million non-white citizens were forced out of their homes and relocated into poor, crowded lands called "Bantustans" or townships like Soweto.',
    category: 'policy',
    location: 'District Six, Cape Town'
  },
  {
    id: 't3',
    year: 1960,
    title: 'The Sharpeville Massacre',
    shortDesc: 'Police open fire on peaceful protesters protesting against the "Pass Laws."',
    fullDesc: 'In Sharpeville, thousands of black South Africans gathered peacefully to surrender their "Pass Books" (identity documents they had to carry at all times to travel into white areas). Police opened fire, killing 69 people and injuring 180, many of whom were shot in the back while fleeing. This shocked the world and led the government to outlaw major liberation movements like the ANC.',
    category: 'clash',
    location: 'Sharpeville'
  },
  {
    id: 't4',
    year: 1964,
    title: 'Nelson Mandela Imprisoned',
    shortDesc: 'Anti-apartheid leader Nelson Mandela is sentenced to life on Robben Island.',
    fullDesc: 'Following the Rivonia Trial, ANC leader Nelson Mandela and other anti-apartheid activists are convicted of sabotage (fighting back against the cruel laws). Mandela declares that an equal, democratic society is an ideal "for which I am prepared to die." He was sent to Robben Island, a lonely island prison near Cape Town, where he would spend 18 of his 27 total years in prison.',
    category: 'resistance',
    location: 'Robben Island'
  },
  {
    id: 't5',
    year: 1976,
    title: 'Soweto Schoolchildren Uprising',
    shortDesc: 'School pupils protest against forced Afrikaans language instruction in schools.',
    fullDesc: 'Over 10,000 black schoolchildren in the Soweto township marched peacefully to protest a law forcing their schools to teach in Afrikaans (the language of the white ruling class, associated with oppression). Police fired teargas and live bullets, killing student Hector Pieterson and hundreds of others. This sparked huge nationwide student resistance and massive international fury.',
    category: 'clash',
    location: 'Soweto'
  },
  {
    id: 't6',
    year: 1980,
    title: 'International Boycotts Intensify',
    shortDesc: 'The world steps up pressure to force South Africa to end Apartheid.',
    fullDesc: 'During the 1980s, the international community banded together to support the liberation struggle. South Africa was banned from the Olympic Games, FIFA World Cups, and international rugby. Musicians created protest songs, students protested at top universities, and global governments banned trade and investments, crippling South Africa\'s economy.',
    category: 'resistance'
  },
  {
    id: 't7',
    year: 1990,
    title: 'Mandela Released from Prison',
    shortDesc: 'President F.W. de Klerk unbans the ANC and frees Nelson Mandela.',
    fullDesc: 'In the face of huge civil protests and economic trouble from world trade bans, conservative President F.W. de Klerk realizes Apartheid cannot survive. He unbans the African National Congress (ANC) and orders the release of Nelson Mandela on February 11, 1990. They began writing a brand new, equal constitution together.',
    category: 'change',
    location: 'Victor Verster Prison'
  },
  {
    id: 't8',
    year: 1994,
    title: 'Freedom and Democracy!',
    shortDesc: 'First fully democratic election; Nelson Mandela becomes President.',
    fullDesc: 'South Africans of all races vote together for the first time in history. Nelson Mandela is elected the first Black president of a new, free democratic South Africa! He forms the "Rainbow Nation" to heal racial wounds, declaring: "Never, never and never again shall it be that this beautiful land will again experience the oppression of one by another."',
    category: 'change',
    location: 'Union Buildings, Pretoria'
  }
];

export const MAP_MARKERS: MapMarker[] = [
  {
    id: 'm1',
    name: 'Pretoria',
    x: 65,
    y: 25,
    fact: 'The administrative capital where the white National Party passed apartheid laws, and where Mandela was sworn in as president in 1994.',
    details: 'The iconic Union Buildings sit high on a hill in Pretoria. From 1948, laws like the Group Areas Act were drafted here. But in May 1994, it became a symbol of victory when Nelson Mandela was inaugurated right here, in front of a packed square of excited South Africans and world leaders, declaring a free nation.'
  },
  {
    id: 'm2',
    name: 'Soweto (Johannesburg)',
    x: 62,
    y: 28,
    fact: 'The largest township in South Africa, built to segregate black workers, and the epicenter of the 1976 school student uprising.',
    details: 'Soweto (short for South Western Townships) grew massively as a result of the Group Areas Act. In 1976, children took to the streets to protest poor resources and being forced to learn in Afrikaans. Today, you can visit Vilakazi Street, the only street in the world where two Nobel Peace Prize winners (Nelson Mandela and Archbishop Desmond Tutu) both lived!'
  },
  {
    id: 'm3',
    name: 'Sharpeville',
    x: 63,
    y: 31,
    fact: 'Site of the historic 1960 police massacre of 69 peaceful anti-pass book protesters.',
    details: 'In March 1960, a huge crowd of local residents marched peacefully to the local police station without their required "dompas" (pass books) to demand to be arrested, which was a non-violent protest method. Police fired on the crowd, shocking the international world and causing a state of emergency.'
  },
  {
    id: 'm4',
    name: 'Robben Island',
    x: 18,
    y: 88,
    fact: 'The maximum-security prison in Cape Town where Nelson Mandela was kept for 18 years.',
    details: 'A flat, windswept island in Table Bay, Robben Island has been used as a prison, hospital, and military base. Nelson Mandela was kept in a tiny 7ft by 8ft concrete cell (Number 5), forced to work in a lime quarry. Activists converted the prison into a "university of the struggle" where leadership skills were passed down to younger cells.'
  },
  {
    id: 'm5',
    name: 'District Six (Cape Town)',
    x: 21,
    y: 89,
    fact: 'A famous inner-city mixed neighborhood destroyed by the apartheid government in 1966.',
    details: 'District Six was a lively community of 60,000 musicians, merchants, and families of various races. In 1966, the government declared it a "Whites Only" zone. Over the next decade, bulldosers crushed their homes, businesses, and schools, and families were dumped in the sandy, barren Cape Flats outer suburbs.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'What does the word "Apartheid" mean in the Afrikaans language?',
    options: [
      'Freedom and Brotherhood',
      'Apart-ness or Separation',
      'Working Together',
      'The Golden Era'
    ],
    correctAnswer: 'Apart-ness or Separation',
    explanation: 'Apartheid translates literally to "apart-ness". It was a system meant to keep racial groups legalistically and physically apart from one another.'
  },
  {
    id: 2,
    question: 'In which year was the white-minority National Party elected, marking the official start of Apartheid?',
    options: [
      '1918',
      '1948',
      '1964',
      '1994'
    ],
    correctAnswer: '1948',
    explanation: 'The National Party was voted into power in 1948 by an all-white electorate and immediately started formalizing racial segregation laws.'
  },
  {
    id: 3,
    question: 'What crucial document did black South Africans protest against in Sharpeville in 1960?',
    options: [
      'The Tax Book',
      'The School Exam',
      'The "Pass Book" (Dompas)',
      'The Voting Ballot'
    ],
    correctAnswer: 'The "Pass Book" (Dompas)',
    explanation: 'Black South Africans were legally forced to carry "Pass Books" (identity documents) to enter cities or white neighbourhoods. Protesting these humiliating pass laws led directly to the Sharpeville Massacre.'
  },
  {
    id: 4,
    question: 'How long did Nelson Mandela spend in prison before his release in 1990?',
    options: [
      '10 years',
      '18 years',
      '27 years',
      '5 years'
    ],
    correctAnswer: '27 years',
    explanation: 'Nelson Mandela was imprisoned from 1962 to 1990 (a total of 27 years) for fighting against Apartheid, spending 18 of those years on Robben Island.'
  },
  {
    id: 5,
    question: 'Which of the following was a way international countries boycotted South Africa to protest Apartheid?',
    options: [
      'Banning them from the Olympics and sporting events',
      'Passing trade bans (economic sanctions)',
      'Holding gigantic concerts and student protests globally',
      'All of the above'
    ],
    correctAnswer: 'All of the above',
    explanation: 'Global solidarity was huge! Governments applied economic sanctions, sporting associations banned them from the Olympics, rugby, and football, and musicians/students held rallies globally.'
  }
];

export const REFERENCES_LIST: ReferenceItem[] = [
  {
    id: 'ref1',
    title: 'BBC Bitesize: Apartheid in South Africa',
    sourceType: 'website',
    url: 'https://www.bbc.co.uk/bitesize/guides/z366m39/revision/1',
    authorOrPublisher: 'BBC Education',
    usefulness: 'Amazing for Year 8 school revisions! Explains the key policies, the resistance movements (like ANC and Mandela), and the short-term and long-term impacts in highly readable language.'
  },
  {
    id: 'ref2',
    title: 'Nelson Mandela Foundation Archives',
    sourceType: 'website',
    url: 'https://www.nelsonmandela.org',
    authorOrPublisher: 'The Nelson Mandela Foundation',
    usefulness: 'Includes excellent direct quotes, photos, and digital diary transcripts from Mandela himself describing his years on Robben Island and the transition to a democratic country.'
  },
  {
    id: 'ref3',
    title: 'South African History Online (SAHO)',
    sourceType: 'website',
    url: 'https://www.sahistory.org.za',
    authorOrPublisher: 'SAHO Non-Profit Research Organization',
    usefulness: 'The largest history archive on South Africa. Extremely reliable timelines, photographs of the Sharpeville uprising, and biographies of anti-apartheid freedom fighters.'
  },
  {
    id: 'ref4',
    title: 'Britannica Kids: Apartheid',
    sourceType: 'website',
    url: 'https://kids.britannica.com/kids/article/apartheid/352763',
    authorOrPublisher: 'Encyclopaedia Britannica Kids',
    usefulness: 'Splendid introduction to the definition, origins, global boycotts, and ultimate dismantling of South Africa’s segregation laws, written at an accessible junior secondary level.'
  }
];
