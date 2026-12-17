// Bengeo Climate Action: all lesson content in one place.
// Edit a title, question or "buildsOn" here and every page updates.
// "subject" is the subject the lesson is taught in (a suggested home for new lessons).
// "term" is when the unit it builds on is taught (2025-26 maps). "links" are small tweaks in other subjects that support it.
window.CLIMATE_DATA = {
  "strands": [
    {
      "id": "energy",
      "name": "Energy",
      "desc": "Where our power comes from and how we use less.",
      "icon": "bolt",
      "color": "#F59A63",
      "dfe": "Decarbonisation",
      "question": "Where does the energy we use come from, and how can we use less?",
      "anchor": "Energy",
      "units": {
        "y1": {
          "title": "What makes things light up, warm up and move?",
          "question": "What makes things work in our classroom, and how can we save energy?",
          "status": "new",
          "buildsOn": null,
          "recall": "Reception: seasons, warm and cold",
          "subject": "Science"
        },
        "y2": {
          "title": "Things that need power",
          "question": "Which things need plugging in, which use batteries, and which use our muscles?",
          "status": "new",
          "buildsOn": null,
          "recall": "Year 1: what makes things light up, warm up and move?",
          "subject": "Science",
          "links": [
            {
              "subject": "D&T",
              "unit": "Wheels and axles (fire engine)",
              "tweak": "Ask what makes real vehicles move"
            },
            {
              "subject": "History",
              "unit": "How has the local area changed in 100 years? (Sp2)",
              "tweak": "Compare homes then and now: what needed power 100 years ago?"
            }
          ]
        },
        "y3": {
          "title": "Where does it come from? Fuels from the Earth",
          "question": "What are coal, oil and gas, and how did they form?",
          "status": "existing",
          "buildsOn": "Year 3 science: rocks, soil and fossils",
          "recall": "Year 2: things that need power; Year 3 science: fossils",
          "subject": "Science",
          "term": "Su1",
          "links": [
            {
              "subject": "History",
              "unit": "Stone Age to Iron Age (Su1)",
              "tweak": "How did people heat and cook? From wood fires to charcoal for making iron."
            }
          ]
        },
        "y4": {
          "title": "Electricity and how we use it",
          "question": "How much electricity do we use, and how could we use less?",
          "status": "existing",
          "buildsOn": "Year 4 science: electricity",
          "recall": "Year 3: fuels from the Earth",
          "subject": "Science",
          "term": "Sp2",
          "links": [
            {
              "subject": "D&T",
              "unit": "Simple circuits (electrical game)",
              "tweak": "Add a design rule: the game must switch off when not in use"
            }
          ]
        },
        "y5": {
          "title": "How Earth stays warm, and what we've changed",
          "question": "How does the air keep Earth warm enough for life, and what happens when we burn fuels?",
          "status": "new",
          "buildsOn": null,
          "careers": "Energy engineer, wind turbine technician",
          "recall": "Year 3: fuels from the Earth; Year 4: electricity; Year 3: plants",
          "subject": "Science",
          "links": [
            {
              "subject": "Art",
              "unit": "Pastel space artwork",
              "tweak": "Show Earth's thin blanket of air from space"
            },
            {
              "subject": "PSHE",
              "unit": "Dreams and goals: jobs and careers (Sp1)",
              "tweak": "Include green jobs in the careers research"
            }
          ],
          "proposed": "Year 6 chemistry: burning fuels releases extra carbon dioxide; some gases affect Earth's ability to cool; more carbon dioxide from human activity contributes to climate change. We introduce it here and return to it in Year 6."
        },
        "y6": {
          "title": "Burning fuels, cleaner energy and fairness",
          "question": "What does burning fuels add to the air, how can we make cleaner energy, and who pays?",
          "status": "existing",
          "buildsOn": "Year 6 science: electrical components",
          "careers": "Energy analyst, solar installer",
          "recall": "Year 5: how Earth stays warm; Year 4: electricity",
          "subject": "Science",
          "term": "A1",
          "links": [
            {
              "subject": "D&T",
              "unit": "Powered fairground ride (pulleys)",
              "tweak": "Power it with a small solar panel or wind turbine model"
            },
            {
              "subject": "Computing",
              "unit": "Sensing; data and information",
              "tweak": "Log classroom temperature and light to find energy hotspots"
            }
          ],
          "proposed": "Year 6 chemistry: how burning fuels releases extra carbon dioxide, and how this contributes to climate change. This lesson revisits Year 5 and covers it."
        }
      }
    },
    {
      "id": "waste",
      "name": "Waste and buying",
      "desc": "What we throw away, what we buy, and what happens next.",
      "icon": "recycle",
      "color": "#7CC7E8",
      "dfe": "Decarbonisation",
      "question": "What do we throw away and buy, and what happens next?",
      "anchor": "Waste",
      "units": {
        "y1": {
          "title": "What happens to things we've finished with?",
          "question": "Where do the things we finish with go?",
          "status": "existing",
          "buildsOn": "Year 1 outdoor play: making \"non-plastic\" toys",
          "recall": "Reception: \"Clean Up\" and art with recycled materials",
          "subject": "D&T",
          "term": "Sp1",
          "links": [
            {
              "subject": "Computing",
              "unit": "Grouping data",
              "tweak": "Sort objects by material: reuse, recycle or rubbish"
            },
            {
              "subject": "History",
              "unit": "Toys (Sp1)",
              "tweak": "Older toys were made of wood and metal and mended, not thrown away. Compare with ours."
            }
          ]
        },
        "y2": {
          "title": "Reuse, repair, recycle",
          "question": "How can we give things a second life?",
          "status": "existing",
          "buildsOn": "Year 2 science: materials",
          "recall": "Year 1: things we've finished with",
          "subject": "Science",
          "term": "A2",
          "links": [
            {
              "subject": "Art",
              "unit": "Collage (Matisse)",
              "tweak": "Choose papers for colour and texture. Compare new and reclaimed paper: which works best for the job, and why?"
            },
            {
              "subject": "D&T",
              "unit": "Puppets (textiles); art: sewing",
              "tweak": "Choose fabric for the job: compare offcuts with new fabric. Finish by mending a puppet"
            }
          ],
          "proposed": "KS1 D&T: the origins of materials, and that resources are finite."
        },
        "y3": {
          "title": "How nature recycles",
          "question": "What happens to fallen leaves, and who turns them into soil?",
          "status": "existing",
          "buildsOn": "Year 3 science: plants, rocks and soil",
          "recall": "Year 2: caring for a microhabitat (who lives under a log)",
          "subject": "Science",
          "term": "Su1",
          "links": [
            {
              "subject": "Art",
              "unit": "Printing on polystyrene (Hokusai)",
              "tweak": "Compare cleaned food trays with new printing tiles: does the reused tray do the job as well?"
            }
          ]
        },
        "y4": {
          "title": "Where does our rubbish go?",
          "question": "What happens after the bin lorry leaves, and how is that different from nature?",
          "status": "new",
          "buildsOn": null,
          "recall": "Year 3: how nature recycles; Year 2: reuse, repair, recycle",
          "subject": "Geography",
          "links": [
            {
              "subject": "D&T",
              "unit": "Food: bread",
              "tweak": "Plan to use leftovers (breadcrumbs, croutons), not throw them away"
            }
          ]
        },
        "y5": {
          "title": "The life of a product",
          "question": "Where does a product come from, and where does it end up?",
          "status": "new",
          "buildsOn": null,
          "recall": "Year 4: where does our rubbish go?; Year 3: how nature recycles",
          "subject": "D&T",
          "proposed": "KS2 D&T: how materials are reused, recycled or disposed of, and designing so parts can be repaired."
        },
        "y6": {
          "title": "Where our food and clothes come from",
          "question": "What does it cost people and the planet to bring food and clothes to us?",
          "status": "existing",
          "buildsOn": "Year 6 geography: global trade, where our food and clothes come from",
          "recall": "Year 5: the life of a product; Year 3: how far has our apple travelled?",
          "subject": "Geography",
          "term": "Su2",
          "links": [
            {
              "subject": "D&T",
              "unit": "Food: spring rolls (seasonality)",
              "tweak": "Add food miles and packaging to the design criteria"
            },
            {
              "subject": "History",
              "unit": "World War 2",
              "tweak": "Rationing, Make Do and Mend, Dig for Victory: how people wasted less."
            }
          ],
          "proposed": "food curriculum: seasonality, food packaging and reducing food waste."
        }
      }
    },
    {
      "id": "travel",
      "name": "Travel",
      "desc": "How we move around and what it costs the planet.",
      "icon": "route",
      "color": "#F7D84A",
      "dfe": "Decarbonisation",
      "question": "How do we move around, and what does it cost the planet?",
      "anchor": "Travel",
      "units": {
        "y1": {
          "title": "How do we get to school?",
          "question": "How do we travel, and which ways keep us active and the air around school clean?",
          "status": "existing",
          "buildsOn": "Year 1 geography: local area, fieldwork and mapping",
          "recall": "Reception: local map",
          "subject": "Geography",
          "term": "A2"
        },
        "y2": {
          "title": "Journeys in Hertford and Kenya",
          "question": "How do people get around in Hertford and in Kenya?",
          "status": "existing",
          "buildsOn": "Year 2 geography: comparing Hertford and Kenya",
          "recall": "Year 1: how do we get to school?",
          "subject": "Geography",
          "term": "Sp1",
          "links": [
            {
              "subject": "Music",
              "unit": "Trains",
              "tweak": "Compare the sound of journeys: train, car, bike"
            },
            {
              "subject": "History",
              "unit": "How has the local area changed in 100 years? (Sp2)",
              "tweak": "How did people get around Hertford 100 years ago?"
            }
          ]
        },
        "y3": {
          "title": "How far has our apple travelled?",
          "question": "How does food reach our lunch boxes, and how far does it come?",
          "status": "existing",
          "buildsOn": "Year 3 geography: local mapping, settlement and land use",
          "recall": "Year 2: journeys in Hertford and Kenya",
          "subject": "Geography",
          "term": "Sp2",
          "links": [
            {
              "subject": "D&T",
              "unit": "Food: Stone Age stew",
              "tweak": "Compare where the ingredients came from then and now: how far has each travelled?"
            }
          ],
          "proposed": "food curriculum: food origins, provenance and seasonality."
        },
        "y4": {
          "title": "Mapping journeys to school",
          "question": "What do our journeys to school add up to?",
          "status": "existing",
          "buildsOn": "Year 4 geography: local fieldwork, maps, Digimaps",
          "recall": "Year 3: how far has our apple travelled?",
          "subject": "Geography",
          "term": "Sp2"
        },
        "y5": {
          "title": "Choosing how to travel: what do journeys put into the air?",
          "question": "What do different journeys put into the air, and which choices help?",
          "status": "new",
          "buildsOn": null,
          "recall": "Year 5: how Earth stays warm; Year 4: mapping journeys",
          "subject": "Geography"
        },
        "y6": {
          "title": "Global journeys: who travels most?",
          "question": "Who travels most around the world, and who feels the effects?",
          "status": "existing",
          "buildsOn": "Year 6 geography: global trade, time zones, Google Earth",
          "recall": "Year 5: choosing how to travel",
          "subject": "Geography",
          "term": "Su1"
        }
      }
    },
    {
      "id": "nature",
      "name": "Nature",
      "desc": "What lives around us and how we help it.",
      "icon": "leaf",
      "color": "#79D6A3",
      "dfe": "Biodiversity",
      "question": "What lives here, and how do we help it thrive?",
      "anchor": "Nature",
      "units": {
        "y1": {
          "title": "Who lives in our grounds?",
          "question": "Which animals and plants share our school grounds?",
          "status": "existing",
          "buildsOn": "Year 1 science: plants, animals, making habitats",
          "recall": "Reception: school grounds walk",
          "subject": "Science",
          "term": "Sp2",
          "links": [
            {
              "subject": "Art",
              "unit": "Printing with found objects; rubbings",
              "tweak": "Choose natural finds from the grounds for their texture, and say why each works"
            }
          ]
        },
        "y2": {
          "title": "Caring for a microhabitat",
          "question": "Who lives under a log, and how do we look after them?",
          "status": "existing",
          "buildsOn": "Year 2 science: living things, habitats and microhabitats",
          "recall": "Year 1: who lives in our grounds?",
          "subject": "Science",
          "term": "A1",
          "links": [
            {
              "subject": "D&T",
              "unit": "A stable chair for Bog Baby",
              "tweak": "Use natural and reclaimed materials; talk about what Bog Baby needs to live"
            },
            {
              "subject": "Computing",
              "unit": "Digital photography",
              "tweak": "Photograph the class microhabitat across the year"
            }
          ]
        },
        "y3": {
          "title": "Soil, plants and living things",
          "question": "How does healthy soil help life grow?",
          "status": "existing",
          "buildsOn": "Year 3 science: plants, rocks and soil",
          "recall": "Year 2: caring for a microhabitat",
          "subject": "Science",
          "term": "Su2",
          "links": [
            {
              "subject": "Art",
              "unit": "Computer art (William Morris)",
              "tweak": "Morris drew from nature: base the pattern on leaves from our grounds"
            }
          ]
        },
        "y4": {
          "title": "Life in a river",
          "question": "What lives in and around a river, and what harms it?",
          "status": "existing",
          "buildsOn": "Year 4 geography: rivers and river walk; science: habitats",
          "recall": "Year 3: soil, plants and living things",
          "subject": "Geography",
          "term": "Su2",
          "links": [
            {
              "subject": "Art",
              "unit": "Weaving with natural materials",
              "tweak": "Choose natural materials from the grounds for colour and texture, and explain the choice"
            }
          ]
        },
        "y5": {
          "title": "Endangered animals: speaking up",
          "question": "Why are some animals disappearing, and who can help?",
          "status": "existing",
          "buildsOn": "Year 5 English: Last by Nicola Davies, advocacy writing",
          "careers": "Ecologist, wildlife ranger",
          "recall": "Year 4: life in a river (how people help or harm it)",
          "subject": "English",
          "term": "Su1"
        },
        "y6": {
          "title": "Why the rainforest matters",
          "question": "What do rainforests do for the whole world, and what happens when they go?",
          "status": "existing",
          "buildsOn": "Year 6 geography: rainforests, deforestation",
          "careers": "Conservation officer, forester",
          "recall": "Year 5: endangered animals; Year 5: plants take in carbon dioxide",
          "subject": "Geography",
          "term": "A2"
        }
      }
    },
    {
      "id": "climate",
      "name": "Climate-ready",
      "desc": "How the climate is changing and how we get ready.",
      "icon": "cloud",
      "color": "#F58AB8",
      "dfe": "Adaptation and resilience",
      "question": "How is the climate changing, and how do we get ready?",
      "anchor": "Climate",
      "units": {
        "y1": {
          "title": "Weather and seasons",
          "question": "How does the weather change through the year?",
          "status": "existing",
          "buildsOn": "Year 1 geography: weather and climate",
          "recall": "Nursery and Reception: seasons and weather",
          "subject": "Geography",
          "term": "Su2",
          "links": [
            {
              "subject": "History",
              "unit": "Arctic explorers: Scott, Henson, Aston (A1)",
              "tweak": "Link explorers to the coldest places on Earth and how people dress for weather."
            }
          ]
        },
        "y2": {
          "title": "What do plants need to stay healthy?",
          "question": "What happens to plants when it is too hot or too dry?",
          "status": "existing",
          "buildsOn": "Year 2 science: plants need water, light and the right temperature",
          "recall": "Year 1: weather and seasons",
          "subject": "Science",
          "term": "Su1"
        },
        "y3": {
          "title": "Weather or climate? Climate zones",
          "question": "What's the difference between weather and climate, and why do people live where they do?",
          "status": "existing",
          "buildsOn": "Year 3 geography: Equator, tropics, settlement and land use",
          "recall": "Year 1: weather; Year 2: plants in heat and drought",
          "subject": "Geography",
          "term": "A1"
        },
        "y4": {
          "title": "Water, floods and how places prepare",
          "question": "Why do floods happen, and how do places like Hertford get ready for them?",
          "status": "existing",
          "buildsOn": "Year 4 science: water cycle; geography: rivers",
          "recall": "Year 3: weather or climate?; Year 4 science: water cycle",
          "subject": "Science",
          "term": "Su2",
          "links": [
            {
              "subject": "Art",
              "unit": "Watercolour (Turner, O'Keeffe)",
              "tweak": "Paint the weather: storms, rain and rivers"
            },
            {
              "subject": "History",
              "unit": "Ancient Egypt",
              "tweak": "Egypt depended on the Nile flooding every year: how did people plan for it?"
            }
          ],
          "proposed": "KS2 geography: how people adapt to the UK's weather and climate. Here we teach floods as a natural system first."
        },
        "y5": {
          "title": "Biomes and our changing UK climate",
          "question": "How is the UK's climate changing, and how are people adapting?",
          "status": "existing",
          "buildsOn": "Year 5 geography: deserts, climate zones, biomes, vegetation belts",
          "recall": "Year 3: climate zones; Year 5: how Earth stays warm; Year 4: floods",
          "subject": "Geography",
          "term": "Su1",
          "links": [
            {
              "subject": "D&T",
              "unit": "Bridges (frame structures)",
              "tweak": "Design a bridge that still works when the river floods"
            },
            {
              "subject": "Art",
              "unit": "Colour mixing (Rousseau)",
              "tweak": "Paint a biome: jungle or desert"
            }
          ],
          "proposed": "KS2 geography: the UK's temperate climate and how it is changing (warmer, wetter winters; hotter, drier summers), and how people in the UK adapt and mitigate."
        },
        "y6": {
          "title": "Climate fairness",
          "question": "Who is most affected by climate change, and is that fair?",
          "status": "existing",
          "buildsOn": "Year 6 geography: deforestation and its impact, local and global",
          "recall": "Year 5: biomes and a changing climate; Year 5: how Earth stays warm",
          "subject": "Geography",
          "term": "A2",
          "links": [
            {
              "subject": "Music",
              "unit": "Stronger Together",
              "tweak": "Pair with the climate fairness lesson"
            },
            {
              "subject": "PSHE",
              "unit": "Being me in my world: global citizenship (Au1)",
              "tweak": "Use the fairness lesson as a global citizenship example"
            },
            {
              "subject": "History",
              "unit": "The Maya",
              "tweak": "Historians link Maya decline partly to drought and forest clearing. Compare with deforestation today."
            }
          ],
          "proposed": "KS2 geography: climate change and the use of natural resources as people-environment interactions."
        }
      }
    },
    {
      "id": "action",
      "name": "Action",
      "desc": "A class project each year that makes a real difference.",
      "icon": "hand",
      "color": "#111111",
      "dfe": "Climate education and green careers",
      "question": "What can we do together that makes a real difference?",
      "anchor": "Action",
      "capstone": true,
      "units": {
        "y1": {
          "title": "Make a home for a minibeast",
          "question": "How can we help a small animal live here?",
          "status": "existing",
          "buildsOn": "Year 1 science: making habitats",
          "recall": "Reception: caring for our outdoor area",
          "subject": "Science",
          "term": "Su1",
          "links": [
            {
              "subject": "RE",
              "unit": "How should we care for the world and for others? (Su2)",
              "tweak": "Pupils say how their minibeast home cares for the world"
            }
          ]
        },
        "y2": {
          "title": "Grow something for the school",
          "question": "What can we grow, and how will we look after it?",
          "status": "existing",
          "buildsOn": "Year 2 science: plants",
          "recall": "Year 1: make a home for a minibeast",
          "subject": "Science",
          "term": "Su1",
          "links": [
            {
              "subject": "PSHE",
              "unit": "Changing me: life cycles in nature (Su2)",
              "tweak": "Follow what the class grew through its life cycle"
            }
          ]
        },
        "y3": {
          "title": "Improve a place in our local area",
          "question": "What would make our local area better for people and nature?",
          "status": "existing",
          "buildsOn": "Year 3 geography: local area fieldwork",
          "recall": "Year 2: grow something for the school",
          "subject": "Geography",
          "term": "Sp2",
          "links": [
            {
              "subject": "RE",
              "unit": "How and why do people try to make the world a better place? (Su2)",
              "tweak": "Use the class project as a real example of making the world better"
            }
          ]
        },
        "y4": {
          "title": "Save water at school",
          "question": "How much water do we use, and how can we use less?",
          "status": "existing",
          "buildsOn": "Year 4 geography: natural resources, water",
          "recall": "Year 3: improve a place in our local area",
          "subject": "Geography",
          "term": "Su2",
          "links": [
            {
              "subject": "PSHE",
              "unit": "Being me in my world: being a school citizen (Au1)",
              "tweak": "Frame saving water as something school citizens do"
            },
            {
              "subject": "History",
              "unit": "The Roman Empire",
              "tweak": "How did the Romans bring water to towns? Aqueducts and baths."
            }
          ]
        },
        "y5": {
          "title": "Advocacy campaign",
          "question": "What do we want the school or community to change, and how will we persuade them?",
          "status": "existing",
          "buildsOn": "Year 5 English: advocacy writing",
          "recall": "Year 4: save water at school",
          "subject": "English",
          "term": "Su1",
          "links": [
            {
              "subject": "Music",
              "unit": "Songwriting",
              "tweak": "Write a song for the class advocacy campaign"
            },
            {
              "subject": "Computing",
              "unit": "Video production",
              "tweak": "Film the campaign song or message"
            },
            {
              "subject": "PSHE",
              "unit": "Being me in my world: being a citizen of my country (Au1)",
              "tweak": "Link the campaign to what citizens can do"
            }
          ]
        },
        "y6": {
          "title": "Present our findings",
          "question": "What have we found out, and what do we recommend the school does next? (Shared with SLT and in assembly.)",
          "status": "new",
          "buildsOn": null,
          "careers": "Sustainability manager",
          "recall": "Year 5: advocacy campaign",
          "subject": "Citizenship",
          "proposed": "citizenship strand: citizenship and the environment."
        }
      }
    }
  ],
  "years": {
    "y1": {
      "theme": "Our school grounds",
      "question": "Who shares our school with us?",
      "from": [
        "nature",
        "action"
      ]
    },
    "y2": {
      "theme": "Care and repair",
      "question": "How do we look after living things and the things we use?",
      "from": [
        "nature",
        "waste"
      ]
    },
    "y3": {
      "theme": "Food miles",
      "question": "How far has our lunch travelled?",
      "from": [
        "waste",
        "travel"
      ]
    },
    "y4": {
      "theme": "Water and power",
      "question": "Where do our water and electricity come from, and how do we use less?",
      "from": [
        "energy",
        "action"
      ]
    },
    "y5": {
      "theme": "The life of a product",
      "question": "What happens to the things we buy and wear?",
      "from": [
        "waste",
        "nature"
      ]
    },
    "y6": {
      "theme": "Climate fairness",
      "question": "Who causes climate change, and who feels it most?",
      "from": [
        "climate",
        "energy"
      ]
    }
  },
  "grounds": "One permanent project on our own site, such as a composting area or growing beds, chosen and budgeted by the business manager.",
  "updated": "December 2026",
  "note": "Sample content, to be checked against the Bengeo curriculum maps before use.",
  "stages": {
    "y1": {
      "name": "How our world works",
      "desc": "Concrete and local: notice, sort, care."
    },
    "y2": {
      "name": "How our world works",
      "desc": "Concrete and local: notice, sort, care."
    },
    "y3": {
      "name": "How bigger systems work",
      "desc": "Soil and decomposition, fuels, climate zones, food journeys."
    },
    "y4": {
      "name": "How bigger systems work",
      "desc": "Electricity, the water cycle, rivers, our rubbish."
    },
    "y5": {
      "name": "What is changing, and why",
      "desc": "The natural greenhouse effect first, then what we've added."
    },
    "y6": {
      "name": "Who it affects, and what we can do",
      "desc": "Fairness, cleaner choices, and recommending change."
    }
  },
  "bigIdeas": [
    [
      "Living things depend on their habitat",
      "Year 1",
      "Years 2, 4 and 6"
    ],
    [
      "Things come from the Earth and can run out",
      "Year 2",
      "Years 3 and 5"
    ],
    [
      "Nature recycles: decomposers turn waste into soil",
      "Year 3",
      "Years 4 and 5"
    ],
    [
      "Weather is not climate",
      "Year 3",
      "Year 5"
    ],
    [
      "Energy and electricity",
      "Year 4",
      "Years 5 and 6"
    ],
    [
      "Earth's natural greenhouse effect, and what burning fuels adds",
      "Year 5 (keystone)",
      "Year 5 travel and biomes, Year 6"
    ],
    [
      "The effects are unequal (fairness)",
      "Year 6",
      ""
    ],
    [
      "We can make a difference",
      "Every year, through Action",
      ""
    ]
  ],
  "subjects": {
    "Science": "🔬",
    "Geography": "🌍",
    "D&T": "🛠️",
    "English": "📖",
    "Citizenship": "🤝",
    "Art": "🎨",
    "Music": "🎵",
    "RE": "🕯️",
    "PSHE": "💬",
    "Computing": "💻",
    "History": "🏛️"
  },
  "terms": {
    "A1": "Autumn 1",
    "A2": "Autumn 2",
    "Sp1": "Spring 1",
    "Sp2": "Spring 2",
    "Su1": "Summer 1",
    "Su2": "Summer 2"
  },
  "eyfs": {
    "stage": {
      "name": "Notice and care",
      "desc": "Notice weather, living things and change through repeated observation. Living things have needs; places can be cared for."
    },
    "units": {
      "energy": {
        "title": "Light and dark",
        "what": "Reception, Autumn 2: light and dark, bonfire night. Notice what gives light and warmth."
      },
      "waste": {
        "title": "Clean Up: choosing materials",
        "what": "Reception: class text Clean Up (litter); making with natural and reclaimed materials. Choose materials for a reason and say why."
      },
      "travel": {
        "title": "Journeys",
        "what": "Reception, Summer 2: The Journey; a journey to school; local map. Talk about how we get to school."
      },
      "nature": {
        "title": "Caring for plants and animals",
        "what": "Nursery and Reception: minibeast hunts, planting, farm animals, a grounds walk. Living things have needs."
      },
      "climate": {
        "title": "Seasons and weather",
        "what": "Nursery and Reception: autumn, winter, spring and summer walks. Notice weather every day and dress for it."
      },
      "action": {
        "title": "Care for our outdoor area",
        "what": "Nursery and Reception: plant seeds and care for them; look after our outdoor area. Places can be cared for."
      }
    }
  },
  "proposedLabel": "Proposed national curriculum (consultation, not yet statutory)",
  "consultation": "The government published proposed programmes of study for consultation on 30 November 2026 (closes 7 February 2027). None of it is statutory yet. These lessons already meet the draft. Each lesson page shows the matching draft content."
};
