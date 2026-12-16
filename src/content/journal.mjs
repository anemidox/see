// Editorial summaries of the supplied LinkedIn writing. Keep coursework and sample projects distinct.
export const articles = [
  {
    slug: 'reading-pcr', topic:'Molecular biology', image:'dna',
    title:'A student’s guide to the language of PCR',
    intro:'What’s the difference between reverse transcription and real-time PCR? Here’s how I keep the terms straight in my 22-part series.',
    body:[
      ['A question behind every name','PCR stands for polymerase chain reaction. In my biosystems studies, I first encountered it as a way to study a chosen stretch of DNA. Reading about different kinds of PCR, I found that the names describe different aspects of the science.'],
      ['Two similar names','Reverse transcription refers to the relationship between RNA and DNA. Real-time refers to when a measurement is made. It is easy to see why the two phrases get confused when they are shortened. In parts 7 and 8 of my series I put the full terms side by side.'],
      ['An image needs a caption','By part 22 the question had moved from names to pictures. A gel image can look convincing at first glance, yet it is hard to discuss without knowing what the labels mean. I wanted readers to see why recording the context of a figure matters as much as presenting a clear picture.']
    ],
    related:['writing.html#archive','Browse all 22 post titles']
  },
  {
    slug:'light',topic:'Analytical chemistry',image:'spectrum',
    title:'What can light tell us about a sample?',
    intro:'Two notes from analytical chemistry, one on UV-visible spectroscopy and one on FTIR, look at the information hidden in a spectrum.',
    body:[
      ['Following the light','A sample can look completely different under two light sources. In UV-visible spectroscopy, a more precise question is how much light a sample absorbs at a particular wavelength. A spectrum shows how that answer changes across a range of wavelengths.'],
      ['A lesson from seaweed','My seaweed practical brought this idea into focus. The extract had a colour of its own. That meant the reading could reflect more than the effect I wanted to observe. It is a useful reminder to ask what contributes to a number before drawing a conclusion.'],
      ['Different clues in infrared','My FTIR notes take a different perspective. Infrared absorption reveals patterns associated with molecular vibrations. Several features can overlap, which makes identifying an unfamiliar material from a single feature uncertain. A spectrum is evidence to interpret, and sometimes it leaves several possibilities open.']
    ],
    related:['reports/seaweed.html','Read the seaweed practical']
  },
  {
    slug:'energy',topic:'Renewable energy',image:'biodiesel',
    title:'From two liquid layers to a bigger energy question',
    intro:'A biodiesel practical made me curious about what happens to cooking oil after it leaves the kitchen.',
    body:[
      ['A visible result','The detail I remember most clearly was the boundary between two liquids. Watching biodiesel and glycerol separate made the chemistry of a renewable fuel feel tangible. The visible separation was an observation I could describe directly.'],
      ['The next question','My post explored waste cooking oil as a potential resource. It raised questions that go beyond a laboratory exercise. Where would the oil come from? How far would it travel? How consistent would it be from one collection to the next?'],
      ['What the practical leaves open','The two layers alone cannot tell us how a fuel performs or how much energy the whole process consumes. Those questions require other measurements. For me, drawing that distinction is one of the most useful parts of writing about a practical.']
    ],
    related:['reports/biodiesel.html','Read the biodiesel practical']
  },
  {
    slug:'colours',topic:'Data interpretation',image:'chromatography',
    title:'Three candy colours and one useful ratio',
    intro:'The blue spot travelled furthest. A ratio made it possible to explain by how much.',
    body:[
      ['A familiar starting point','Red, blue and pink candy coatings were the starting point for a paper chromatography practical. After the colours moved across the paper, I compared their movement with the distance travelled by the solvent front.'],
      ['A comparison without units','Our reported retention factors were 0.262 for blue, 0.092 for red and 0.046 for pink. Red had exactly twice the reported value of pink. Blue had about 5.7 times the value of pink. That comparison is easier to remember than three separate decimals.'],
      ['Where the example ends','The interactive chart lets you change the example distance while keeping those ratios fixed. The resulting millimetre values illustrate the arithmetic. The original post reported the ratios, so the slider does not reconstruct an additional set of measurements.']
    ],
    related:['research.html#projects','Explore the interactive chart']
  }
]

export const training=[
  ['13 Dec 2026','Agarose gel electrophoresis','SciPraX EdTech','Bio-Career Catalyst virtual workshop. I completed an online laboratory session as part of my molecular biology studies.','SPX/BCC_MBF_AGE/12-2026/184'],
  ['Jul 2026','General lab safety, chemical safety and biosafety','Department of Biosystems Technology, University of Sri Jayewardenepura','I completed the Faculty of Technology training on laboratory responsibilities and awareness of chemical and biological risks.','2026/BST/24/110'],
  ['26 Nov 2025','Managing Intellectual Property and Commercialization for a Smarter, Sustainable Future','ICIET · University of Sri Jayewardenepura','This pre-conference workshop introduced intellectual property protection, commercialization and the link between innovation and sustainable development.'],
  ['26 Nov 2025','Energy Conversions in Solid Oxide Fuel Cells','ICIET · University of Sri Jayewardenepura','This pre-conference workshop introduced emerging energy conversion technologies and expanded my interest in renewable energy.']
]

export const gallery=[
  ['dna','A double helix','Molecular biology','An illustration for the 22-part PCR Learning Series.','reading-pcr.html'],
  ['chromatography','Colour in motion','Chemistry','A visual companion to the comparison of three candy pigments.','reports/chromatography.html'],
  ['solar','Sunlight on the roof','Energy','A rooftop setting for the simulated energy explorer.','explorer/index.html'],
  ['seaweed','Seaweed and extract','Chemistry','A reminder that natural colour can affect a measurement.','reports/seaweed.html'],
  ['microscope','A closer look','Molecular biology','An illustration of the laboratory setting behind my science interests.','research.html'],
  ['biodiesel','A golden liquid','Energy','An illustration for the biodiesel practical.','reports/biodiesel.html'],
  ['spectrum','Light and colour','Chemistry','A prism introduces a note on spectroscopy.','light.html'],
  ['fern','New growth','Nature','A botanical study inspired by the natural forms in this portfolio.','about.html']
]
