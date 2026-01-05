export const artists = [
  // OLD SCHOOL ERA
  {
    id: 'grandmaster-flash',
    slug: 'grandmaster-flash',
    name: 'Grandmaster Flash',
    aka: ['The Grandmaster'],
    born: '1958-01-01',
    died: null,
    birthplace: 'Bridgetown, Barbados',
    era: 'old-school',
    image: '/images/artists/grandmaster-flash.jpg',
    bio: 'Grandmaster Flash is a pioneer of hip-hop DJing, cutting, and mixing. He is considered one of the founding fathers of hip-hop, developing techniques like "punch phrasing" and perfecting the art of scratching.',
    stats: {
      albumsSold: '1 million',
      studioAlbums: 6,
      influence: 'Invented modern DJing techniques'
    },
    discography: [
      { title: 'The Message', year: 1982, type: 'studio' },
      { title: 'They Said It Couldn\'t Be Done', year: 1985, type: 'studio' }
    ],
    quote: 'Hip-hop is the voice of this generation.',
    tags: ['pioneer', 'dj', 'bronx']
  },
  {
    id: 'afrika-bambaataa',
    slug: 'afrika-bambaataa',
    name: 'Afrika Bambaataa',
    aka: ['The Godfather of Hip-Hop'],
    born: '1957-04-17',
    died: null,
    birthplace: 'The Bronx, New York',
    era: 'old-school',
    image: '/images/artists/afrika-bambaataa.jpg',
    bio: 'Afrika Bambaataa is a DJ and community leader who helped establish hip-hop culture. He founded the Universal Zulu Nation and introduced electronic and world music influences to hip-hop.',
    stats: {
      albumsSold: '500,000',
      studioAlbums: 4,
      influence: 'Founded Universal Zulu Nation'
    },
    discography: [
      { title: 'Planet Rock: The Album', year: 1986, type: 'studio' }
    ],
    quote: 'Peace, love, unity, and having fun.',
    tags: ['pioneer', 'zulu-nation', 'electro']
  },

  // GOLDEN AGE
  {
    id: 'tupac-shakur',
    slug: 'tupac-shakur',
    name: 'Tupac Shakur',
    aka: ['2Pac', 'Makaveli'],
    born: '1971-06-16',
    died: '1996-09-13',
    birthplace: 'East Harlem, New York',
    era: 'golden-age',
    image: '/images/artists/tupac.jpg',
    bio: 'Tupac Amaru Shakur was a rapper, actor, and activist who became one of the most influential hip-hop artists of all time. His music addressed social issues, systemic racism, and the struggles of inner-city life.',
    stats: {
      albumsSold: '75 million',
      studioAlbums: 5,
      number1Hits: 4,
      grammyNominations: 6
    },
    discography: [
      { title: '2Pacalypse Now', year: 1991, type: 'studio' },
      { title: 'Strictly 4 My N.I.G.G.A.Z...', year: 1993, type: 'studio' },
      { title: 'Me Against the World', year: 1995, type: 'studio' },
      { title: 'All Eyez on Me', year: 1996, type: 'studio' }
    ],
    quote: 'I\'m not saying I\'m gonna change the world, but I guarantee that I will spark the brain that will change the world.',
    tags: ['west-coast', 'conscious', 'gangsta', 'legend']
  },
  {
    id: 'notorious-big',
    slug: 'notorious-big',
    name: 'The Notorious B.I.G.',
    aka: ['Biggie Smalls', 'Biggie', 'Frank White'],
    born: '1972-05-21',
    died: '1997-03-09',
    birthplace: 'Brooklyn, New York',
    era: 'golden-age',
    image: '/images/artists/biggie.jpg',
    bio: 'Christopher George Latore Wallace, known professionally as The Notorious B.I.G., is considered one of the greatest rappers of all time. His flow, storytelling, and wordplay set new standards for hip-hop lyricism.',
    stats: {
      albumsSold: '28 million',
      studioAlbums: 2,
      number1Hits: 4
    },
    discography: [
      { title: 'Ready to Die', year: 1994, type: 'studio' },
      { title: 'Life After Death', year: 1997, type: 'studio' }
    ],
    quote: 'Stay far from timid, only make moves when your heart\'s in it.',
    tags: ['east-coast', 'brooklyn', 'legend', 'storytelling']
  },
  {
    id: 'nas',
    slug: 'nas',
    name: 'Nas',
    aka: ['Nasty Nas', 'Esco', 'God\'s Son'],
    born: '1973-09-14',
    died: null,
    birthplace: 'Queens, New York',
    era: 'golden-age',
    image: '/images/artists/nas.jpg',
    bio: 'Nasir bin Olu Dara Jones, known professionally as Nas, is widely regarded as one of the greatest lyricists in hip-hop history. His debut album "Illmatic" is considered one of the best hip-hop albums ever made.',
    stats: {
      albumsSold: '30 million',
      studioAlbums: 14,
      grammyWins: 1
    },
    discography: [
      { title: 'Illmatic', year: 1994, type: 'studio' },
      { title: 'It Was Written', year: 1996, type: 'studio' },
      { title: 'Stillmatic', year: 2001, type: 'studio' }
    ],
    quote: 'I know I can be what I wanna be.',
    tags: ['east-coast', 'queens', 'lyricist', 'conscious']
  },
  {
    id: 'rakim',
    slug: 'rakim',
    name: 'Rakim',
    aka: ['The God MC', 'Ra'],
    born: '1968-01-28',
    died: null,
    birthplace: 'Wyandanch, New York',
    era: 'golden-age',
    image: '/images/artists/rakim.jpg',
    bio: 'William Michael Griffin Jr., known professionally as Rakim, is one of the most influential and skilled MCs in hip-hop history. His complex rhyme schemes and calm delivery changed the art of MCing forever.',
    stats: {
      albumsSold: '3 million',
      studioAlbums: 6,
      influence: 'Revolutionized rhyme schemes'
    },
    discography: [
      { title: 'Paid in Full (with Eric B.)', year: 1987, type: 'studio' },
      { title: 'Follow the Leader (with Eric B.)', year: 1988, type: 'studio' }
    ],
    quote: 'I take seven MCs, put \'em in a line, and add seven more brothers who think they can rhyme.',
    tags: ['east-coast', 'lyricist', 'pioneer', 'technique']
  },

  // BLING ERA
  {
    id: 'jay-z',
    slug: 'jay-z',
    name: 'Jay-Z',
    aka: ['Hov', 'Jigga', 'S. Carter'],
    born: '1969-12-04',
    died: null,
    birthplace: 'Brooklyn, New York',
    era: 'bling-era',
    image: '/images/artists/jay-z.jpg',
    bio: 'Shawn Corey Carter, known professionally as Jay-Z, is a rapper, businessman, and one of the most influential figures in hip-hop. He has sold over 140 million records and is the first hip-hop billionaire.',
    stats: {
      albumsSold: '140 million',
      studioAlbums: 14,
      grammyWins: 24,
      number1Albums: 14
    },
    discography: [
      { title: 'Reasonable Doubt', year: 1996, type: 'studio' },
      { title: 'The Blueprint', year: 2001, type: 'studio' },
      { title: 'The Black Album', year: 2003, type: 'studio' },
      { title: '4:44', year: 2017, type: 'studio' }
    ],
    quote: 'I\'m not a businessman, I\'m a business, man.',
    tags: ['east-coast', 'brooklyn', 'mogul', 'legend']
  },
  {
    id: 'eminem',
    slug: 'eminem',
    name: 'Eminem',
    aka: ['Slim Shady', 'Marshall Mathers', 'B-Rabbit'],
    born: '1972-10-17',
    died: null,
    birthplace: 'St. Joseph, Missouri',
    era: 'bling-era',
    image: '/images/artists/eminem.jpg',
    bio: 'Marshall Bruce Mathers III, known professionally as Eminem, is a rapper, songwriter, and record producer. He is one of the best-selling music artists of all time and is credited with popularizing hip-hop in middle America.',
    stats: {
      albumsSold: '220 million',
      studioAlbums: 11,
      grammyWins: 15,
      oscarWins: 1
    },
    discography: [
      { title: 'The Slim Shady LP', year: 1999, type: 'studio' },
      { title: 'The Marshall Mathers LP', year: 2000, type: 'studio' },
      { title: 'The Eminem Show', year: 2002, type: 'studio' }
    ],
    quote: 'Look, if you had one shot or one opportunity to seize everything you ever wanted, would you capture it or just let it slip?',
    tags: ['detroit', 'lyricist', 'best-selling', 'legend']
  },
  {
    id: '50-cent',
    slug: '50-cent',
    name: '50 Cent',
    aka: ['Fiddy', 'Boo Boo'],
    born: '1975-07-06',
    died: null,
    birthplace: 'Queens, New York',
    era: 'bling-era',
    image: '/images/artists/50-cent.jpg',
    bio: 'Curtis James Jackson III, known professionally as 50 Cent, rose to fame with his debut album "Get Rich or Die Tryin\'". His story of survival after being shot nine times became legendary in hip-hop.',
    stats: {
      albumsSold: '30 million',
      studioAlbums: 5,
      grammyNominations: 13
    },
    discography: [
      { title: 'Get Rich or Die Tryin\'', year: 2003, type: 'studio' },
      { title: 'The Massacre', year: 2005, type: 'studio' }
    ],
    quote: 'Get rich or die tryin\'.',
    tags: ['east-coast', 'queens', 'g-unit', 'entrepreneur']
  },

  // BLOG ERA
  {
    id: 'kanye-west',
    slug: 'kanye-west',
    name: 'Kanye West',
    aka: ['Ye', 'Yeezy', 'The Louis Vuitton Don'],
    born: '1977-06-08',
    died: null,
    birthplace: 'Atlanta, Georgia',
    era: 'blog-era',
    image: '/images/artists/kanye.jpg',
    bio: 'Kanye Omari West is a rapper, producer, and fashion designer who transformed hip-hop production and pushed creative boundaries. Known for his innovative sampling and genre-blending approach.',
    stats: {
      albumsSold: '160 million',
      studioAlbums: 11,
      grammyWins: 24,
      produced: '400+ songs'
    },
    discography: [
      { title: 'The College Dropout', year: 2004, type: 'studio' },
      { title: 'Late Registration', year: 2005, type: 'studio' },
      { title: 'Graduation', year: 2007, type: 'studio' },
      { title: 'My Beautiful Dark Twisted Fantasy', year: 2010, type: 'studio' }
    ],
    quote: 'I\'m living in the future so the present is my past.',
    tags: ['chicago', 'producer', 'innovator', 'fashion']
  },
  {
    id: 'drake',
    slug: 'drake',
    name: 'Drake',
    aka: ['Drizzy', 'Champagne Papi', 'The Boy'],
    born: '1986-10-24',
    died: null,
    birthplace: 'Toronto, Canada',
    era: 'blog-era',
    image: '/images/artists/drake.jpg',
    bio: 'Aubrey Drake Graham is a rapper, singer, and actor who became one of the most commercially successful artists of all time. He popularized singing in hip-hop and dominates streaming platforms.',
    stats: {
      albumsSold: '170 million',
      studioAlbums: 7,
      grammyWins: 5,
      billboardRecords: 'Most charted songs ever'
    },
    discography: [
      { title: 'Thank Me Later', year: 2010, type: 'studio' },
      { title: 'Take Care', year: 2011, type: 'studio' },
      { title: 'Nothing Was the Same', year: 2013, type: 'studio' },
      { title: 'Views', year: 2016, type: 'studio' }
    ],
    quote: 'Started from the bottom, now we here.',
    tags: ['toronto', 'singer-rapper', 'streaming-king', 'ovo']
  },

  // STREAMING ERA
  {
    id: 'kendrick-lamar',
    slug: 'kendrick-lamar',
    name: 'Kendrick Lamar',
    aka: ['K.Dot', 'Kung Fu Kenny', 'Cornrow Kenny'],
    born: '1987-06-17',
    died: null,
    birthplace: 'Compton, California',
    era: 'streaming-era',
    image: '/images/artists/kendrick.jpg',
    bio: 'Kendrick Lamar Duckworth is a rapper and songwriter widely regarded as one of the most influential artists of his generation. He won the Pulitzer Prize for Music in 2018 for his album "DAMN."',
    stats: {
      albumsSold: '70 million',
      studioAlbums: 5,
      grammyWins: 17,
      pulitzerPrize: 2018
    },
    discography: [
      { title: 'Section.80', year: 2011, type: 'studio' },
      { title: 'good kid, m.A.A.d city', year: 2012, type: 'studio' },
      { title: 'To Pimp a Butterfly', year: 2015, type: 'studio' },
      { title: 'DAMN.', year: 2017, type: 'studio' },
      { title: 'Mr. Morale & The Big Steppers', year: 2022, type: 'studio' }
    ],
    quote: 'If I\'m gonna talk, I\'m gonna talk with a purpose.',
    tags: ['west-coast', 'compton', 'conscious', 'pulitzer', 'tde']
  },
  {
    id: 'j-cole',
    slug: 'j-cole',
    name: 'J. Cole',
    aka: ['Cole World', 'The Warm Up'],
    born: '1985-01-28',
    died: null,
    birthplace: 'Frankfurt, Germany',
    era: 'streaming-era',
    image: '/images/artists/j-cole.jpg',
    bio: 'Jermaine Lamarr Cole is a rapper, singer, and producer known for his introspective lyrics and socially conscious themes. He was the first artist signed to Jay-Z\'s Roc Nation label.',
    stats: {
      albumsSold: '60 million',
      studioAlbums: 6,
      grammyWins: 1,
      platinumWithNoFeatures: '2014 Forest Hills Drive'
    },
    discography: [
      { title: 'Cole World: The Sideline Story', year: 2011, type: 'studio' },
      { title: '2014 Forest Hills Drive', year: 2014, type: 'studio' },
      { title: '4 Your Eyez Only', year: 2016, type: 'studio' },
      { title: 'The Off-Season', year: 2021, type: 'studio' }
    ],
    quote: 'There\'s beauty in the struggle.',
    tags: ['north-carolina', 'conscious', 'dreamville', 'producer']
  },
  {
    id: 'travis-scott',
    slug: 'travis-scott',
    name: 'Travis Scott',
    aka: ['La Flame', 'Cactus Jack'],
    born: '1991-04-30',
    died: null,
    birthplace: 'Houston, Texas',
    era: 'streaming-era',
    image: '/images/artists/travis-scott.jpg',
    bio: 'Jacques Berman Webster II, known professionally as Travis Scott, is a rapper, producer, and creative visionary known for his atmospheric production and immersive live performances.',
    stats: {
      albumsSold: '45 million',
      studioAlbums: 4,
      grammyNominations: 10,
      livestreamConcert: 'Fortnite (27.7 million attendees)'
    },
    discography: [
      { title: 'Rodeo', year: 2015, type: 'studio' },
      { title: 'Birds in the Trap Sing McKnight', year: 2016, type: 'studio' },
      { title: 'Astroworld', year: 2018, type: 'studio' },
      { title: 'Utopia', year: 2023, type: 'studio' }
    ],
    quote: 'It\'s lit!',
    tags: ['houston', 'producer', 'cactus-jack', 'psychedelic']
  },
  {
    id: 'megan-thee-stallion',
    slug: 'megan-thee-stallion',
    name: 'Megan Thee Stallion',
    aka: ['Hot Girl Meg', 'Tina Snow'],
    born: '1995-02-15',
    died: null,
    birthplace: 'Houston, Texas',
    era: 'streaming-era',
    image: '/images/artists/megan.jpg',
    bio: 'Megan Jovon Ruth Pete, known professionally as Megan Thee Stallion, is a rapper and songwriter who became one of the leading female voices in hip-hop. Known for her confident delivery and Hot Girl Summer movement.',
    stats: {
      albumsSold: '10 million',
      studioAlbums: 2,
      grammyWins: 6,
      degreee: 'Health Administration (Texas Southern)'
    },
    discography: [
      { title: 'Good News', year: 2020, type: 'studio' },
      { title: 'Traumazine', year: 2022, type: 'studio' }
    ],
    quote: 'Real hot girl s**t.',
    tags: ['houston', 'female-rapper', 'hot-girl', 'educated']
  }
]

export const getArtistBySlug = (slug) => artists.find(a => a.slug === slug)

export const getArtistsByEra = (eraId) => artists.filter(a => a.era === eraId)

export const getFeaturedArtists = (count = 6) => {
  const featured = ['tupac-shakur', 'notorious-big', 'jay-z', 'kendrick-lamar', 'drake', 'nas']
  return featured.slice(0, count).map(slug => getArtistBySlug(slug)).filter(Boolean)
}
